// Central data + configuration for "Love Written in the Stars"

export const couple = {
  nameOne: 'Aria',
  nameTwo: 'Julian',
  anniversaryDate: '2018-09-14T19:30:00', // when it all began
  displayDate: 'September 14, 2018',
};

export interface Memory {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
  // position on the constellation map (percentages)
  x: number;
  y: number;
}

const IMGS = [
  'https://d64gsuwffb70l.cloudfront.net/6a2d558a189610c7c78ef630_1781356025873_03d16d03.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a2d558a189610c7c78ef630_1781356028691_380cca86.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a2d558a189610c7c78ef630_1781356031664_4202adf2.png',
  'https://d64gsuwffb70l.cloudfront.net/6a2d558a189610c7c78ef630_1781356031855_d8ede3c0.png',
  'https://d64gsuwffb70l.cloudfront.net/6a2d558a189610c7c78ef630_1781356032964_1b4dbd1c.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a2d558a189610c7c78ef630_1781356033209_a7503af8.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a2d558a189610c7c78ef630_1781356033620_cb259696.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a2d558a189610c7c78ef630_1781356037743_fc7651d5.png',
];

export const heroImage =
  'https://d64gsuwffb70l.cloudfront.net/6a2d558a189610c7c78ef630_1781356009432_53ef3340.png';

// Timeline / constellation milestones. Positions form a flowing constellation.
export const memories: Memory[] = [
  { id: 'm1', title: 'The First Hello', date: 'Sep 14, 2018', x: 8, y: 30, image: IMGS[0],
    description: 'Two strangers at a rooftop party beneath an autumn sky. One look, one laugh, and the universe quietly rewrote its plans for us.' },
  { id: 'm2', title: 'First Date', date: 'Sep 28, 2018', x: 20, y: 55, image: IMGS[1],
    description: 'Coffee that turned into a six-hour conversation. We closed the cafe and watched the stars come out, neither wanting the night to end.' },
  { id: 'm3', title: 'First Kiss', date: 'Oct 12, 2018', x: 33, y: 28, image: IMGS[2],
    description: 'Under a streetlight that flickered like our racing hearts. Everything before felt like a rehearsal for that single perfect moment.' },
  { id: 'm4', title: 'Our First Trip', date: 'Mar 3, 2019', x: 45, y: 60, image: IMGS[3],
    description: 'A spontaneous road trip to the coast. We got hopelessly lost, found a hidden beach, and discovered home is wherever we are together.' },
  { id: 'm5', title: 'Moving In', date: 'Aug 19, 2019', x: 57, y: 32, image: IMGS[4],
    description: 'A tiny apartment, too many boxes, and one very confused houseplant. We built a little universe out of laughter and mismatched mugs.' },
  { id: 'm6', title: 'The Proposal', date: 'Dec 24, 2021', x: 70, y: 58, image: IMGS[5],
    description: 'Snow falling, fairy lights glowing, and a question that made time stop. Through happy tears, the easiest yes ever spoken.' },
  { id: 'm7', title: 'Our Wedding', date: 'Jun 11, 2022', x: 82, y: 26, image: IMGS[6],
    description: 'Surrounded by everyone we love, we promised forever. The stars themselves seemed to lean in closer to witness our vows.' },
  { id: 'm8', title: 'First Anniversary', date: 'Jun 11, 2023', x: 93, y: 52, image: IMGS[7],
    description: 'One year of marriage, a lifetime of us. We danced in the kitchen at midnight, grateful for every ordinary, extraordinary day.' },
];

// Floating planet memories
export interface Planet {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
  color: string;
  size: number;
}

export const planets: Planet[] = [
  { id: 'p1', title: 'First Date', date: 'Sep 28, 2018', image: IMGS[1], color: '#6D28D9', size: 130,
    description: 'The coffee shop where time stood still and a thousand conversations began.' },
  { id: 'p2', title: 'First Trip', date: 'Mar 3, 2019', image: IMGS[3], color: '#a855f7', size: 150,
    description: 'Salt air, open roads, and the realization that adventure is sweeter with you.' },
  { id: 'p3', title: 'First Gift', date: 'Dec 25, 2018', image: IMGS[2], color: '#FFD700', size: 110,
    description: 'A tiny silver star pendant — a promise that you would always be my guiding light.' },
  { id: 'p4', title: 'Favorite Memory', date: 'Jul 4, 2020', image: IMGS[0], color: '#7c3aed', size: 160,
    description: 'Lying on a blanket counting fireflies, certain we were the luckiest people alive.' },
  { id: 'p5', title: 'Anniversary Moments', date: 'Every Year', image: IMGS[7], color: '#8b5cf6', size: 140,
    description: 'Each year, a new constellation of inside jokes, slow dances, and quiet love.' },
];

// Secret star romantic messages (12)
export const secretMessages: string[] = [
  'You are the gravity that keeps my whole world in orbit.',
  'Every freckle on your skin is a star I want to name.',
  'If loving you is a galaxy, I never want to find its edge.',
  'You make ordinary Tuesdays feel like meteor showers.',
  'My favorite sound in the universe is your sleepy good morning.',
  'I would cross light-years just to hold your hand again.',
  'You are my softest place to land and my brightest sky.',
  'In every lifetime, I would find you in the crowd.',
  'Your laugh is the song the stars hum at night.',
  'Home was never a place — it was always you.',
  'I fall for you a little more with every sunrise.',
  'Forever feels too short for how much I adore you.',
];

// Future dreams (undiscovered stars)
export interface Dream {
  id: string;
  title: string;
  description: string;
  x: number;
  y: number;
}

export const dreams: Dream[] = [
  { id: 'd1', title: 'Our Dream House', x: 15, y: 35,
    description: 'A sunlit home with a reading nook, a garden full of wildflowers, and a porch swing built for two and a lifetime of slow evenings.' },
  { id: 'd2', title: 'Chasing the Northern Lights', x: 35, y: 65,
    description: 'Wrapped in blankets in Iceland, watching the sky dance in green and violet — proof that the universe paints love letters too.' },
  { id: 'd3', title: 'A Tiny Family', x: 52, y: 30,
    description: 'Little footsteps, midnight lullabies, and a love so big it needs more hearts to hold it.' },
  { id: 'd4', title: 'Travel the World', x: 68, y: 62,
    description: 'Stamps in our passports, languages we will fumble through, and a thousand sunsets in places we cannot yet pronounce.' },
  { id: 'd5', title: 'Grow Old Together', x: 84, y: 38,
    description: 'Matching reading glasses, the same stories told twice, and hands that still reach for each other in the dark.' },
  { id: 'd6', title: 'A Lifetime of Memories', x: 95, y: 64,
    description: 'Filling album after album until the stars run out — and then making more.' },
];

export const loveLetterText = `My dearest love,

If the universe is endless, then so is the way I love you. Across billions of glittering stars, I would still reach out blindly into the dark and find your hand waiting for mine.

You turned my quiet nights into constellations and my ordinary days into something worth remembering. Every memory we have made is a star, and together they spell out the only truth I know: I am yours, completely, eternally.

No distance, no time, no vastness could ever pull me away from you. You are my favorite story, my softest landing, my forever.

Always and all ways,
Yours among the stars.`;

// Music tracks (royalty-free ambient sources)
export interface Track {
  title: string;
  artist: string;
  src: string;
}

export const tracks: Track[] = [
  { title: 'Stellar Drift', artist: 'Cosmic Ambience', src: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=ambient-piano-amp-strings-10711.mp3' },
  { title: 'Moonlight Vows', artist: 'Cosmic Ambience', src: 'https://cdn.pixabay.com/download/audio/2021/11/25/audio_00fa5593f1.mp3?filename=relaxing-145038.mp3' },
  { title: 'Among the Stars', artist: 'Cosmic Ambience', src: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0c6ff1bab.mp3?filename=cinematic-documentary-115669.mp3' },
];
