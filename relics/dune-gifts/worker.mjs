const HOLD_MS = 15 * 60 * 1000;
const response = (body, status, origin) => Response.json(body, { status, headers: {
  'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type'
}});
const digest = async (id) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(id))), x=>x.toString(16).padStart(2,'0')).join('');
const allowed = (env) => {
  const books = JSON.parse(env.BOOKS_JSON);
  return new Set(books.map(b=>b.asin));
};
export function createHandler(now = Date.now) {
  return async (request, env) => {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || url.origin;
    if (![url.origin, env.ALLOWED_ORIGIN].includes(origin)) return new Response('Forbidden',{status:403});
    if (request.method === 'OPTIONS') return response({},200,origin);
    try {
      const asins = allowed(env);
      const time = now();
      if (request.method === 'GET' && url.pathname === '/status') {
        const holds = (await env.DB.prepare('SELECT asin, expires_at AS expiresAt FROM holds WHERE expires_at > ? AND asin NOT IN (SELECT asin FROM confirmed)').bind(time).all()).results.filter(row=>asins.has(row.asin));
        const gifts = (await env.DB.prepare('SELECT asin,status FROM confirmed').all()).results.filter(row=>asins.has(row.asin));
        return response({serverTime:time,holds,gifts},200,origin);
      }
      if (request.method === 'POST' && url.pathname === '/holds') {
        if (!request.headers.get('Origin')) return response({error:'origin required'},403,origin);
        if (env.HOLD_RATE_LIMIT) {
          const {success} = await env.HOLD_RATE_LIMIT.limit({key:request.headers.get('CF-Connecting-IP') || 'unknown'});
          if (!success) return response({error:'too many requests'},429,origin);
        }
        if (Number(request.headers.get('Content-Length')) > 1024) return response({error:'too large'},413,origin);
        let body;
        try {
          const reader = request.body?.getReader();
          if (!reader) return response({error:'invalid request'},400,origin);
          let bytes=0, chunks=[];
          for (;;) { const {done,value}=await reader.read(); if(done)break; bytes+=value.length;if(bytes>1024){await reader.cancel();return response({error:'too large'},413,origin);}chunks.push(value); }
          const all=new Uint8Array(bytes);let at=0;for(const chunk of chunks){all.set(chunk,at);at+=chunk.length;}
          body=JSON.parse(new TextDecoder().decode(all));
        } catch { return response({error:'invalid JSON'},400,origin); }
        const {asin,id}=body || {};
        if (!asins.has(asin) || typeof id!=='string' || !/^[a-f0-9-]{36}$/i.test(id)) return response({error:'invalid book or id'},400,origin);
        const hash=await digest(id);
        // Book ID is unique. Atomic SQL rejects a second holder and never extends a live lock.
        // Confirmed status is writable only through authenticated administrative access.
        const lock=await env.DB.prepare(`INSERT INTO holds(asin,id_hash,expires_at)
          SELECT ?,?,? WHERE NOT EXISTS (SELECT 1 FROM confirmed WHERE asin=?)
          ON CONFLICT(asin) DO UPDATE SET id_hash=excluded.id_hash,expires_at=excluded.expires_at
          WHERE holds.expires_at <= ? AND holds.id_hash <> excluded.id_hash
            AND NOT EXISTS (SELECT 1 FROM confirmed WHERE asin=excluded.asin)
          RETURNING expires_at AS expiresAt`).bind(asin,hash,time+HOLD_MS,asin,time).first();
        if (lock) return response({held:true,expiresAt:lock.expiresAt,serverTime:time},201,origin);
        const gift=await env.DB.prepare('SELECT status FROM confirmed WHERE asin=?').bind(asin).first();
        const hold=await env.DB.prepare('SELECT expires_at AS expiresAt FROM holds WHERE asin=? AND expires_at > ?').bind(asin,time).first();
        return response({held:false,status:gift?.status || (hold?'held':'unavailable'),expiresAt:hold?.expiresAt,serverTime:time},409,origin);
      }
      return response({error:'not found'},404,origin);
    } catch { return response({error:'temporarily unavailable'},503,origin); }
  };
}

const api=createHandler();
export default {fetch:api};
