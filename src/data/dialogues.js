export const FUNNY_WISHES = [
  'May your 2027 be like your favorite playlist — zero skips, all bangers, and loud enough to annoy Monday mornings! 🎶',
  'Wishing you unlimited Wi-Fi, crispy fries at the bottom of the bag, and green traffic lights all of 2027! 🍟',
  'May your bank account stop giving you horror-movie jump scares in 2027! 💸',
  'Happy New Year! May your coffee be strong, your stress be weak, and your group chat stay chaotic! ☕',
  'May your bugs disappear faster than your ex and your code compile on the very first try! 💻',
  'Money, success aur unlimited biryani — may all three arrive without delivery delays in 2027! 🍛',
  'May your selfies hit on the first click and your plans actually make it out of the group chat! 📸',
  '2027 wishing pack unlocked: +99 Luck, +100 Peace of Mind, +500 Sleep, -1000 Overthinking! ⚡',
  'May every plot twist in 2027 upgrade your life like a surprise anime power-up arc! ✨',
  'Here’s to laughing so hard at nothing that strangers think we lost our minds. Happy 2027! 😂',
];

export const ANIME_DIALOGUES = [
  'New Year, same pagal friends!',
  '2027 mein bhi single rehne ka world record maintain karna hai!',
  'Gym kal se pakka! (Terms & conditions apply to sleep schedules.)',
  'Money, success aur unlimited biryani!',
  'May your bugs disappear faster than your ex!',
  'This isn’t even my final form — wait till February 2027!',
  'When the clock hits midnight, my anime opening theme starts playing automatically.',
  'Plot twist: the real treasure of 2026 was the memes we sent along the way.',
  'Friendship level: OVER 9000! Battery level: 3%.',
  'No fillers allowed in 2027 — only peak main-character episodes!',
  'Dear 2027: please be gentler than my alarm clock on Monday.',
  'Squad rule #404: No one gets left behind, especially near the dessert table.',
];

export const SURPRISE_GIFTS = [
  {
    id: 'gift-bestfriend',
    label: 'Best Friend VIP Box',
    subtitle: 'Special Golden Surprise',
    featured: true,
    color: 'from-amber-400 via-pink-500 to-purple-600',
    lidColor: 'from-yellow-300 to-amber-500',
    ribbonColor: '#f43f5e',
    emoji: '👑',
    headline: 'Best Friend Lifetime Pass Unlocked!',
    message:
      'Out of all the chaos, plots, and random chapters in life, having you as my best friend is the biggest W. Thank you for always having my back without asking questions. Here’s to conquering 2027 side-by-side!',
    bonus: 'Coupon redeemable for: 1 Free Treat + Unlimited Late-Night Advice + Emergency Hype-Up! 🎟️',
    characterId: 'attitude-boy',
  },
  {
    id: 'gift-fortune',
    label: 'Billionaire Chai Box',
    subtitle: 'Wealth & Success Wish',
    featured: false,
    color: 'from-purple-600 via-fuchsia-500 to-cyan-400',
    lidColor: 'from-fuchsia-400 to-purple-600',
    ribbonColor: '#facc15',
    emoji: '💎',
    headline: '2027 Success Forecast: OVERFLOWING!',
    message:
      'Money, success aur unlimited biryani are officially queued up for your 2027 arc. Every late night you struggled is turning into glowing wins this year!',
    bonus: 'Manifestation unlocked: +10,000 Luck & Zero Unexpected Expenses ✨',
    characterId: 'rich-vibes',
  },
  {
    id: 'gift-chaos',
    label: 'Certified Pagal Box',
    subtitle: 'Pure Comedy Gold',
    featured: false,
    color: 'from-rose-500 via-pink-500 to-orange-400',
    lidColor: 'from-rose-400 to-pink-600',
    ribbonColor: '#22d3ee',
    emoji: '🎭',
    headline: 'New Year, Same Pagal Friends!',
    message:
      'Never stop making weird jokes, sending cursed stickers, and turning ordinary hangouts into comedy shows. You’re the reason our memories are actually fun to retell!',
    bonus: 'Title Awarded: Grandmaster of Plot Twists & Inside Jokes 🏆',
    characterId: 'drama-king',
  },
  {
    id: 'gift-peace',
    label: 'Cozy Panda Box',
    subtitle: 'Heartfelt Warm Wish',
    featured: false,
    color: 'from-cyan-500 via-blue-500 to-indigo-600',
    lidColor: 'from-cyan-300 to-blue-500',
    ribbonColor: '#f472b6',
    emoji: '🐼',
    headline: 'Peace, Healing & Soft Smiles',
    message:
      'May 2027 replace every heavy day with calm mornings, real laughter, warm hugs, and people who genuinely appreciate how rare and wonderful you are.',
    bonus: 'Virtual Panda Hug delivered with 0% shipping fee! 🤍',
    characterId: 'panda-girl',
  },
];

export const CRAZY_QUIZ_QUESTIONS = [
  {
    id: 'midnight',
    question: 'Clock hits 12:00 AM on Jan 1, 2027. What’s your FIRST move?',
    options: [
      { label: 'Spam 50 Happy New Year stickers in the group chat', points: 25 },
      { label: 'Sleep through it like a pro panda', points: 10 },
      { label: 'Queue up one more ranked match yelling "GG 2026!"', points: 20 },
      { label: 'Play dramatic anime music and stare at fireworks', points: 30 },
    ],
  },
  {
    id: 'gym',
    question: 'Be honest: how long does your "Gym kal se pakka" resolution last?',
    options: [
      { label: 'Wait, it already got moved to 2028', points: 28 },
      { label: '3 solid days + 14 mirror selfies', points: 22 },
      { label: 'I lift biryani plates — that counts as cardio', points: 30 },
      { label: 'Actually locking in all year! 💪', points: 15 },
    ],
  },
  {
    id: 'trip',
    question: 'Someone drops "Guys let’s plan a trip next week!" in chat. You:',
    options: [
      { label: 'Immediately pick outfits for a trip that won’t happen', points: 26 },
      { label: 'Reply "I’m in!" then vanish until July', points: 24 },
      { label: 'Ask "Who’s paying?" with billionaire shades on', points: 29 },
      { label: 'Make a 12-slide PowerPoint itinerary', points: 18 },
    ],
  },
];

export const getCrazyResult = (score) => {
  if (score >= 82) {
    return {
      title: 'S-RANK CHAOS LEGEND',
      emoji: '🔥',
      percent: 99,
      verdict:
        'Unstoppable main-character energy! You are legally required to be the DJ and meme supplier for the entire squad in 2027.',
      color: 'from-yellow-300 via-pink-500 to-purple-500',
    };
  }
  if (score >= 68) {
    return {
      title: 'DRAMA PROTAGONIST',
      emoji: '🎭',
      percent: 87,
      verdict:
        'Your 2027 arc has fireworks, plot twists, and suspiciously high biryani consumption. Keep the cameras rolling!',
      color: 'from-rose-400 via-fuchsia-500 to-cyan-400',
    };
  }
  if (score >= 54) {
    return {
      title: 'CHILL VIBES ARCHITECT',
      emoji: '😎',
      percent: 72,
      verdict:
        'Cool, balanced, and secretly hilarious. You’ll keep the squad laughing while somehow staying unbothered.',
      color: 'from-cyan-400 via-blue-500 to-purple-500',
    };
  }
  return {
    title: 'COZY PANDA MASTER',
    emoji: '🐼',
    percent: 58,
    verdict:
      'Low drama, maximum comfort, and top-tier snack taste. Honestly, you might be the smartest friend in the room!',
    color: 'from-pink-400 via-amber-300 to-cyan-300',
  };
};
