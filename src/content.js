export const ITEMS = {
  water: {
    name: 'Water Bottle', category: 'CONSUMABLE', glyph: '▽',
    desc: 'A dented steel bottle. The water inside tastes faintly of the bottle.',
    short: '+35 water',
  },
  food: {
    name: 'Canned Food', category: 'CONSUMABLE', glyph: '◉',
    desc: 'The label is gone. The date is a rumour. It is still food.',
    short: '+40 food',
  },
  battery: {
    name: 'Truck Battery', category: 'VEHICLE PART', glyph: '▣',
    desc: 'Heavy, cracked at one corner, but it still holds a charge. Install it from the pickup panel (V).',
    short: 'Install in the pickup',
  },
  fuel: {
    name: 'Fuel Can', category: 'VEHICLE PART', glyph: '▤',
    desc: 'A plastic can, half full. Pour it into the pickup from the inspection panel (V).',
    short: '+100% fuel',
  },
  repair: {
    name: 'Repair Kit', category: 'TOOL', glyph: '✚',
    desc: 'Tape, wire, gasket sheet and hope. The truck does not need it yet.',
    short: 'Spare parts',
  },
  scrap: {
    name: 'Scrap Metal', category: 'RESOURCE', glyph: '◈',
    desc: 'Bent sheet, bolts and brackets. Enough to patch something old.',
    short: 'Trade or repair later',
  },
  rubber: {
    name: 'Rubber', category: 'RESOURCE', glyph: '◎',
    desc: 'A strip cut from an inner tube. Still soft.',
    short: 'Tyre repair material',
  },
  photo: {
    name: 'Photograph', category: 'KEEPSAKE', glyph: '▧',
    desc: "A woman and a girl at the lake. A toy held up to the camera. On the back: 'Last good summer. — J.'",
    short: 'Read in the journal',
  },
  milo: {
    name: 'MILO', category: 'IN YOUR PACK', glyph: '▦',
    desc: 'A small handheld toy. Cream plastic, worn buttons, a hairline crack across its screen. When you hold it, its little face wakes up.',
    short: 'Hold it',
  },
  cassette: {
    name: 'Cassette Tape', category: 'KEEPSAKE', glyph: '▭',
    desc: "A cassette in a cracked case. The label says, in biro: 'for the drive home'. The tape is still wound to the start.",
    short: 'Read in the journal',
  },
  letter: {
    name: 'Unsent Letter', category: 'KEEPSAKE', glyph: '✉',
    desc: 'A folded letter, never posted. The stamp is still on it. The address is this farmhouse.',
    short: 'Read in the journal',
  },
  old_map: {
    name: 'Hand-drawn Map', category: 'KEEPSAKE', glyph: '◫',
    desc: 'A map drawn in pencil on the back of a feed receipt. One road north. One word at the end: EDEN.',
    short: 'Read in the journal',
  },
};

export const JOURNAL = {
  note_camp: {
    title: 'Torn page',
    kicker: 'DAY 1 · IN YOUR OWN HAND',
    body: `Day 1.

I have water for four days. Food for two. The truck is eight steps from the tent and I still can't make myself sit in it.

MILO's screen came on when I picked it up. One blink. Then nothing.

I don't know why I'm taking it to Eden. It can't walk there. Neither, some days, can I.`,
  },
  note_garage: {
    title: "Mechanic's note",
    kicker: 'PINNED TO THE PEGBOARD',
    body: `IF YOU'RE READING THIS, THE TRUCK IS YOURS.

Battery's dead. Don't waste time charging it — take the one off the shelf. Fuel's in the can by the door. There's a kit in the red box.

She'll run rough. She always did. Let her warm up before you ask anything of her.

— R.`,
  },
  eden_radio: {
    title: 'The Eden Broadcast',
    kicker: '89.3 · UNKNOWN DISTANCE',
    body: `The old radio only finds static. Then, underneath it, a voice — too far away to be a person, too steady to be weather.

“…this is Eden. We are still here. Clean water. Walls. A school with forty children in it. If you can hear this, come north. Follow the old highway. Do not trust the tolls.”

Eleven seconds. Then static again. The dial is warm under your thumb.`,
  },
  photo_lake: {
    title: 'Photograph — the lake',
    kicker: 'FOUND ON THE FARMHOUSE TABLE',
    art: 'photo',
    body: `A woman and a small girl stand knee-deep in grey water. The girl holds something up to the camera: a chunky little toy, cream-coloured, its screen caught mid-glare.

On the back, in faded pencil: “Last good summer. — J.”

You do not recognise the handwriting. You recognise the lake.`,
  },
  drawing_child: {
    title: 'Crayon drawing',
    kicker: 'STILL ON THE FRIDGE',
    art: 'drawing',
    body: `Three figures in a row: a tall one, a middle one, a small one. A truck with square wheels. A sun with too many rays.

In the corner, a toy is drawn much larger than everything else, with a smiley face on its screen and the word MILO in shaking capitals.

The paper is soft from being folded and unfolded.`,
  },
  farm_note: {
    title: 'A note on the wall',
    kicker: 'FARMHOUSE KITCHEN',
    body: `WE WENT NORTH. DON'T FOLLOW. THERE IS NOTHING LEFT HERE WORTH TAKING.

Someone has written underneath, in different ink, much smaller:

there was.`,
  },
  shrine_note: {
    title: 'Folded note at the shrine',
    kicker: 'ROADSIDE · 185 M',
    body: `For M.

You would have hated how quiet it got.

I kept your coat. I keep meaning to bring flowers that aren't dead.`,
  },
  suitcase_note: {
    title: 'Luggage tag',
    kicker: 'ABANDONED CAR · 160 M',
    body: `A name, a destination, a phone number with too many digits.

Someone packed for a holiday and never left the road.

The suitcase is still half-full. You leave it as it is.`,
  },
  cassette_note: {
    title: 'A tape for the drive',
    kicker: 'FOUND IN THE FARMHOUSE KITCHEN',
    body: `Side A, in a careful hand:

1. The Road North
2. Harlow, Empty
3. Last Good Summer

Underneath, smaller: play this when you get there. Don't skip the quiet bits.

The tape is wound to the start. You put it in your pocket before you can think about it.`,
  },
  letter_note: {
    title: 'The letter',
    kicker: 'NEVER POSTED',
    body: `Dear J.,

I know you said not to write. I'm writing anyway.

The truck still starts if you talk to it nicely. MILO's screen flickers when the weather turns. I keep meaning to fix it. I keep meaning to do a lot of things.

If you're reading this, I didn't make it to Eden. That's all right. Keep the road north. Keep the little things.

— M.`,
  },
  map_note: {
    title: 'A map to Eden',
    kicker: 'PENCIL ON A FEED RECEIPT',
    body: `A single line runs up the page. At the top, a star and one word: EDEN.

Along the line, in smaller writing: garage — water — the pass — the lake — home?

The map is wrong in three places. You recognise the handwriting anyway.`,
  },
};

export const OBJECTIVES = {
  start: 'The pickup is dead. Find a battery and fuel in the Harlow garage — follow the gold marker.',
  findFuel: 'The battery is in the garage. Bring it back with a fuel can.',
  return: 'Return to the pickup. Open the inspection panel (V), install the battery and add fuel.',
  startEngine: 'Everything is in place. Get in (E) and press R to start the engine.',
  drive: 'Follow the old highway north. The farmhouse is marked on your map.',
  farmhouse: 'Search the farmhouse.',
  photo: 'You have the photograph. Eden is still 900 kilometres away.',
  end: 'The road continues north. So do you.',
};
