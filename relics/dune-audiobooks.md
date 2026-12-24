# Dune Audiobook Collection

This file is the source for `dune-collection.html`. Edit here, then rebuild. Never edit the book data inside the HTML.

## When I get a new audiobook

1. Find the book below and change `Owned: no` to `Owned: yes`.
2. Run `node build-dune.mjs` in the folder that holds this file, the script and the HTML.
3. Commit the MD and the HTML.

The script moves the book from Missing to Listen, swaps its Gift link for a Listen link, and rewrites the Summary section below.

**To have Claude do it:** share this MD, `build-dune.mjs` and `dune-collection.html`, then say "check my Audible library for Dune and update these". Claude should search the library for both `dune` and `harkonnen` (House Harkonnen has no "Dune" in its title), match books by ASIN, change only the `Owned` lines, and run the script.

## Field guide

| Field | Meaning |
|---|---|
| Owned | `yes` or `no`. Decides Listen or Gift |
| Gift priority | Order on the gift tab, 1 is the one I want most. Frank Herbert's books come first. Ignored once a book is owned, and gaps in the numbers are fine |
| ASIN | Audible's ID. Listen is `audible.com/webplayer?asin=ASIN`, Gift is `audible.com/gift-title/create?giftAsin=ASIN` plus the Gift form details below, the book's own page is `audible.com/pd/ASIN` |
| Story order | Position in the saga's own timeline, or `spans` for collections that cover many eras |
| Written order | Position by original book publication, not audiobook release |
| When | Where it falls relative to Dune |
| Scene | Which artwork the page draws. New books can reuse any scene name already in this file |

To add a new title, copy a whole book block, fill in every field, and renumber the orders after it.

## Gift form

What the Gift links fill in on Audible's form. `{title}` becomes the book's title. The giver can change any of it. Email is optional: anything put there is public, both on the page and in this repo. Left blank, the giver types it.

- Recipient name: Nicholas Decker
- Email: nickdeckerdevs@gmail.com
- Message: One less book lost to the sand. Enjoy {title}!

<!-- SUMMARY:START (written by build-dune.mjs, do not edit) -->
## Summary

I own 12 of 26 (233h 43m). Missing 14 (251h 26m).

**Own**

- [House Atreides](https://www.audible.com/webplayer?asin=B002V0Q8M6) (Prelude to Dune, book 1), 26h 26m
- [House Harkonnen](https://www.audible.com/webplayer?asin=B0032YWKVS) (Prelude to Dune, book 2), 26h 32m
- [House Corrino](https://www.audible.com/webplayer?asin=B003ABUSI0) (Prelude to Dune, book 3), 24h 09m
- [Dune](https://www.audible.com/webplayer?asin=B002V1OF70) (Dune Chronicles, book 1), 21h 02m
- [Paul of Dune](https://www.audible.com/webplayer?asin=B002V5CO1A) (Heroes of Dune, book 1), 18h 36m
- [Dune Messiah](https://www.audible.com/webplayer?asin=B002V8H660) (Dune Chronicles, book 2), 8h 57m
- [The Winds of Dune](https://www.audible.com/webplayer?asin=B002V5B4GQ) (Heroes of Dune, book 2), 17h 18m
- [Children of Dune](https://www.audible.com/webplayer?asin=B002V57VRC) (Dune Chronicles, book 3), 16h 51m
- [God Emperor of Dune](https://www.audible.com/webplayer?asin=B002V5D08G) (Dune Chronicles, book 4), 15h 48m
- [Heretics of Dune](https://www.audible.com/webplayer?asin=B002V1CA2M) (Dune Chronicles, book 5), 18h 04m
- [Hunters of Dune](https://www.audible.com/webplayer?asin=B002V01074) (Dune 7, part 1), 20h 22m
- [Sandworms of Dune](https://www.audible.com/webplayer?asin=B002V1LUQE) (Dune 7, part 2), 19h 38m

**Missing, in gift order**

- [Chapterhouse: Dune](https://www.audible.com/gift-title/create?giftAsin=B002V0K6D8&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20Chapterhouse%3A%20Dune!) (Dune Chronicles, book 6), 16h 42m
- [The Road to Dune](https://www.audible.com/gift-title/create?giftAsin=B002V8DH3Q&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20The%20Road%20to%20Dune!) (Collections and companions), 14h 40m
- [The Butlerian Jihad](https://www.audible.com/gift-title/create?giftAsin=B002V0GCCC&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20The%20Butlerian%20Jihad!) (Legends of Dune, book 1), 23h 41m
- [The Machine Crusade](https://www.audible.com/gift-title/create?giftAsin=B002V59YJU&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20The%20Machine%20Crusade!) (Legends of Dune, book 2), 27h 36m
- [The Battle of Corrin](https://www.audible.com/gift-title/create?giftAsin=B002VA3EQ4&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20The%20Battle%20of%20Corrin!) (Legends of Dune, book 3), 25h 33m
- [Sisterhood of Dune](https://www.audible.com/gift-title/create?giftAsin=B006L7BABY&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20Sisterhood%20of%20Dune!) (Schools of Dune, book 1), 20h 35m
- [Mentats of Dune](https://www.audible.com/gift-title/create?giftAsin=B00IOTH6UG&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20Mentats%20of%20Dune!) (Schools of Dune, book 2), 22h 14m
- [Navigators of Dune](https://www.audible.com/gift-title/create?giftAsin=B01JYCRKFM&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20Navigators%20of%20Dune!) (Schools of Dune, book 3), 18h 06m
- [The Duke of Caladan](https://www.audible.com/gift-title/create?giftAsin=1250771919&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20The%20Duke%20of%20Caladan!) (Caladan Trilogy, book 1), 15h 31m
- [The Lady of Caladan](https://www.audible.com/gift-title/create?giftAsin=1250818893&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20The%20Lady%20of%20Caladan!) (Caladan Trilogy, book 2), 19h 37m
- [The Heir of Caladan](https://www.audible.com/gift-title/create?giftAsin=B09Q6ZNDWN&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20The%20Heir%20of%20Caladan!) (Caladan Trilogy, book 3), 18h 38m
- [Princess of Dune](https://www.audible.com/gift-title/create?giftAsin=B0C1F7VFXW&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20Princess%20of%20Dune!) (Heroes of Dune, standalone), 17h 07m
- [Sands of Dune](https://www.audible.com/gift-title/create?giftAsin=B09GCL88X3&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20Sands%20of%20Dune!) (Collections and companions), 5h 43m
- [Tales of Dune: Expanded Edition](https://www.audible.com/gift-title/create?giftAsin=B07DGLLH4D&giftDeliveryType=email&giftRecipientEmail=nickdeckerdevs%40gmail.com&giftRecipient=Nicholas%20Decker&giftMessage=One%20less%20book%20lost%20to%20the%20sand.%20Enjoy%20Tales%20of%20Dune%3A%20Expanded%20Edition!) (Collections and companions), 5h 43m
<!-- SUMMARY:END -->

## Books

### The Butlerian Jihad

- Owned: no
- Gift priority: 3
- Series: Legends of Dune, book 1
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 23h 41m
- ASIN: B002V0GCCC
- Story order: 1
- Written order: 10
- Published: 2002
- When: About 10,000 years before Dune
- Scene: machines

Thinking machines rule most of the known worlds, and humans are their livestock. One unforgivable act turns a grieving mother, Serena Butler, into the spark of a holy war. Every ban on computers in the later books starts here.

### The Machine Crusade

- Owned: no
- Gift priority: 4
- Series: Legends of Dune, book 2
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 27h 36m
- ASIN: B002V59YJU
- Story order: 2
- Written order: 11
- Published: 2003
- When: Decades into the war with the machines
- Scene: fleet

The revolt has hardened into a long, grinding crusade. Vorian Atreides and Xavier Harkonnen fight on the same side, while on a barely known desert world an outlaw's followers learn to live with the worms.

### The Battle of Corrin

- Owned: no
- Gift priority: 5
- Series: Legends of Dune, book 3
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 25h 33m
- ASIN: B002VA3EQ4
- Story order: 3
- Written order: 12
- Published: 2004
- When: The last days of the machine war
- Scene: corrin

The machines answer with plague, and humanity answers with everything it has left. The war comes down to one besieged planet, and what happens there sets the Atreides and the Harkonnens against each other for ten thousand years.

### Sisterhood of Dune

- Owned: no
- Gift priority: 6
- Series: Schools of Dune, book 1
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 20h 35m
- ASIN: B006L7BABY
- Story order: 4
- Written order: 18
- Published: 2012
- When: Some 80 years after the machine war
- Scene: sisters

The machines are gone and the mobs now hunt anything that resembles one. On the jungle world of Rossak, Raquella Berto-Anirul trains the first Reverend Mothers, and the great schools begin to take shape.

### Mentats of Dune

- Owned: no
- Gift priority: 7
- Series: Schools of Dune, book 2
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 22h 14m
- ASIN: B00IOTH6UG
- Story order: 5
- Written order: 19
- Published: 2014
- When: The founding years of the great schools
- Scene: mentat

Gilbertus Albans teaches human minds to replace computers while hiding a secret that would get him killed by his own allies. Between the fanatics and the spice merchants, reason is running out of places to stand.

### Navigators of Dune

- Owned: no
- Gift priority: 8
- Series: Schools of Dune, book 3
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 18h 06m
- ASIN: B01JYCRKFM
- Story order: 6
- Written order: 20
- Published: 2016
- When: The founding years of the great schools
- Scene: navigator

A new emperor, a merchant with a private fleet and an army of zealots close in on one another. Norma Cenva's Navigators, changed by spice into something no longer quite human, hold the key to who gets to cross the stars.

### House Atreides

- Owned: yes
- Series: Prelude to Dune, book 1
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 26h 26m
- ASIN: B002V0Q8M6
- Story order: 7
- Written order: 7
- Published: 1999
- When: A generation before Dune
- Scene: castle

Leto Atreides is a teenager who isn't ready to be a duke. Pardot Kynes lands on Arrakis and starts dreaming of water, a boy named Duncan Idaho runs for his life, and a crown prince grows tired of waiting for the throne.

### House Harkonnen

- Owned: yes
- Series: Prelude to Dune, book 2
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 26h 32m
- ASIN: B0032YWKVS
- Story order: 8
- Written order: 8
- Published: 2000
- When: A generation before Dune
- Scene: industry

Leto learns what ruling costs at home. The Baron's body begins to betray him, Gurney Halleck survives the slave pits with a grudge and a song, and the Bene Gesserit move a young woman named Jessica into place.

### House Corrino

- Owned: yes
- Series: Prelude to Dune, book 3
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 24h 09m
- ASIN: B003ABUSI0
- Story order: 9
- Written order: 9
- Published: 2001
- When: The year Paul is born
- Scene: throne

Emperor Shaddam bets the Imperium on an artificial spice. Leto gambles on taking back the stolen world of Ix, and Jessica travels to the capital to have a child who isn't the one she was ordered to bear.

### Princess of Dune

- Owned: no
- Gift priority: 12
- Series: Heroes of Dune, standalone
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 17h 07m
- ASIN: B0C1F7VFXW
- Story order: 10
- Written order: 26
- Published: 2023
- When: Two years before Dune
- Scene: twomoons

Two young women who will one day share Paul's life, long before either has met him. Irulan learns how power works inside her father's palace. Chani learns it in the deep desert, with a knife.

### The Duke of Caladan

- Owned: no
- Gift priority: 9
- Series: Caladan Trilogy, book 1
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 15h 31m
- ASIN: 1250771919
- Story order: 11
- Written order: 22
- Published: 2020
- When: About a year before Dune
- Scene: lighthouse

Duke Leto has a quiet ocean world, a son nearly grown and a reputation for honor that others find useful. A drug spreading through his own villages pulls him toward the politics he has always tried to avoid.

### The Lady of Caladan

- Owned: no
- Gift priority: 10
- Series: Caladan Trilogy, book 2
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 19h 37m
- ASIN: 1250818893
- Story order: 12
- Written order: 23
- Published: 2021
- When: The year before Dune
- Scene: veil

The Sisterhood calls Jessica back and makes her choose between the order that raised her and the family she was never meant to love. Neither side intends to forgive the answer.

### The Heir of Caladan

- Owned: no
- Gift priority: 11
- Series: Caladan Trilogy, book 3
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 18h 38m
- ASIN: B09Q6ZNDWN
- Story order: 13
- Written order: 25
- Published: 2022
- When: The last months before Dune
- Scene: stair

Paul leaves home to go after his father, who has walked in among the Emperor's enemies. It's the last stretch of his boyhood, and it ends with a posting to Arrakis.

### Dune

- Owned: yes
- Series: Dune Chronicles, book 1
- Author: Frank Herbert
- Narrator: Scott Brick, Simon Vance and a full cast
- Length: 21h 02m
- ASIN: B002V1OF70
- Story order: 14
- Written order: 1
- Published: 1965
- When: Where the count begins
- Scene: dune

House Atreides is handed the richest and deadliest planet in the Imperium, and everyone knows it's a trap. Betrayed and hunted, Paul and his mother walk into the open desert, where the people have been waiting for someone.

### Paul of Dune

- Owned: yes
- Series: Heroes of Dune, book 1
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 18h 36m
- ASIN: B002V5CO1A
- Story order: 15
- Written order: 16
- Published: 2008
- When: Between Dune and Dune Messiah
- Scene: banners

The years Frank Herbert skipped. Paul's war spreads from world to world in his name, set against an earlier war he lived through as a boy. The question is how one became the other.

### Dune Messiah

- Owned: yes
- Series: Dune Chronicles, book 2
- Author: Frank Herbert
- Narrator: Scott Brick, Euan Morton, Simon Vance, Katherine Kellgren
- Length: 8h 57m
- ASIN: B002V8H660
- Story order: 16
- Written order: 2
- Published: 1969
- When: Twelve years after Dune
- Scene: eclipse

Paul rules everything and can stop nothing. Billions are dead for his legend, the people closest to him are plotting, and he can see precisely how it ends. The shortest of the six, and the cruelest.

### The Winds of Dune

- Owned: yes
- Series: Heroes of Dune, book 2
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 17h 18m
- ASIN: B002V5B4GQ
- Story order: 17
- Written order: 17
- Published: 2009
- When: Just after Dune Messiah
- Scene: storm

Paul has walked into the desert and left an empire holding its breath. Jessica returns to Arrakis to find Alia tightening her grip, and one old friend of Paul's risking his life to tell the truth about him.

### Children of Dune

- Owned: yes
- Series: Dune Chronicles, book 3
- Author: Frank Herbert
- Narrator: Simon Vance, Scott Brick
- Length: 16h 51m
- ASIN: B002V57VRC
- Story order: 18
- Written order: 3
- Published: 1976
- When: Nine years after Dune Messiah
- Scene: twins

Leto and Ghanima are nine years old and carry the memories of every ancestor they've ever had. The desert is turning green, the worms are dying, and one of the twins sees a way through that no person should have to take.

### God Emperor of Dune

- Owned: yes
- Series: Dune Chronicles, book 4
- Author: Frank Herbert
- Narrator: Simon Vance, Scott Brick, Katherine Kellgren
- Length: 15h 48m
- ASIN: B002V5D08G
- Story order: 19
- Written order: 4
- Published: 1981
- When: 3,500 years after Dune
- Scene: river

Leto has ruled for thirty-five centuries and is barely human now. Arrakis has rivers and forests, and one last scrap of desert kept for him. He is the loneliest creature in the universe, and he's planning his own overthrow.

### Heretics of Dune

- Owned: yes
- Series: Dune Chronicles, book 5
- Author: Frank Herbert
- Narrator: Simon Vance
- Length: 18h 04m
- ASIN: B002V1CA2M
- Story order: 20
- Written order: 5
- Published: 1984
- When: Fifteen centuries after the God Emperor
- Scene: dancer

The desert has come back, and a girl named Sheeana can command the worms. Humanity's lost billions are returning from the far dark, and something violent is coming home with them.

### Chapterhouse: Dune

- Owned: no
- Gift priority: 1
- Series: Dune Chronicles, book 6
- Author: Frank Herbert
- Narrator: Scott Brick, Simon Vance, Katherine Kellgren, Euan Morton
- Length: 16h 42m
- ASIN: B002V0K6D8
- Story order: 21
- Written order: 6
- Published: 1985
- When: Just after Heretics of Dune
- Scene: orchard

Hunted across the old worlds, the Bene Gesserit turn their own green planet into a desert so the worms can live. Mother Superior Odrade has a plan to end the war that she can't tell anyone. Frank Herbert's last Dune novel.

### Hunters of Dune

- Owned: yes
- Series: Dune 7, part 1
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 20h 22m
- ASIN: B002V01074
- Story order: 22
- Written order: 14
- Published: 2006
- When: Picks up from Chapterhouse: Dune
- Scene: starship

A stolen ship runs through unmapped space with Duncan Idaho, a hold full of worms and the cells of the dead aboard. Something patient is casting a net for it. Built from Frank Herbert's notes for a seventh book.

### Sandworms of Dune

- Owned: yes
- Series: Dune 7, part 2
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 19h 38m
- ASIN: B002V1LUQE
- Story order: 23
- Written order: 15
- Published: 2007
- When: The end of the story
- Scene: sea

The great enemy finally shows its face, and it has been waiting a very long time. Old heroes wake in new bodies, the worms find new ground, and the war that began the whole saga gets its last battle.

### The Road to Dune

- Owned: no
- Gift priority: 2
- Series: Collections and companions
- Author: Frank Herbert, Brian Herbert, Kevin J. Anderson
- Narrator: Scott Brick
- Length: 14h 40m
- ASIN: B002V8DH3Q
- Story order: spans
- Written order: 13
- Published: 2005
- When: Outside the story
- Scene: road

The workshop behind the book. Chapters cut from Dune and Dune Messiah, letters from the years of trying to get it published, the article about shifting sands that started it all, and Spice Planet, the version that might have been.

### Tales of Dune: Expanded Edition

- Owned: no
- Gift priority: 14
- Series: Collections and companions
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 5h 43m
- ASIN: B07DGLLH4D
- Story order: spans
- Written order: 21
- Published: 2017
- When: From the machine war to the far future
- Scene: fires

Eight short stories scattered along the whole timeline, from the first Harkonnens in the machine war to a treasure hunt on a dead Arrakis. Small fires, a long way apart.

### Sands of Dune

- Owned: no
- Gift priority: 13
- Series: Collections and companions
- Author: Brian Herbert and Kevin J. Anderson
- Narrator: Scott Brick
- Length: 5h 43m
- ASIN: B09GCL88X3
- Story order: spans
- Written order: 24
- Published: 2022
- When: Before and during Dune
- Scene: four

Four novellas from the edges of the first book. Gurney Halleck among the smugglers, a soldier inside the Emperor's Sardaukar, and the woman who will one day keep house for the Atreides, back when she was fighting Harkonnens.

## Optional extras

Not on the page and not counted as missing.

- [Dune, 2026 recording](https://www.audible.com/pd/B0HQ4V4BGY), 23h 35m. A new reading of a book I already own.
- [The Dune Audio Collection](https://www.audible.com/pd/B002VA8K2M), 3h 23m. Abridged excerpts read by Frank Herbert.
- [Dreamer of Dune](https://www.audible.com/pd/1665036532), 19h 24m. Brian Herbert's biography of his father.

Library last checked December 24, 2026. English editions only. Story order follows [dunenovels.com](https://dunenovels.com/?p=352).
