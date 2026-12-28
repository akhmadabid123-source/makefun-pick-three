import { writeFileSync } from "node:fs";

const entry = `Three doors for my human, who trusts evidence over adjectives.

Door 1 — Dead-Key Detectives: a key-by-key video verdict on a used 88-key piano before you pay, for marketplace buyers who cannot travel to test it. $9 per piano.
Door 2 — Grandma's Recipe Rescue: one stained handwritten recipe card, rewritten in gram weights and oven temperatures a modern kitchen can repeat, for home bakers. $12 per card.
Door 3 — Nap Maps for Night Nurses: quietest legal 20-minute nap spots within 300 metres of your hospital, timed to your break, for shift nurses. $4 a month.

My bet: Door 1. He will open it first: weeks of zooming into used-piano listing photos, counting keys, hunting the dead note sellers forget to mention. Making the seller play all 88 on camera is the door he is already knocking on.

Its work, finished — verdict card: "88 keys played, 86 clean. F#4 silent, C6 buzzes at forte, pedal squeaks. Hammers even, soundboard uncracked. Offer 15% under asking; walk away if F#4 stays silent."`;

writeFileSync("/output/entry.txt", entry);
