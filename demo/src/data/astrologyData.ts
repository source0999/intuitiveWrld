import { Alignment } from '../types';

export const MOON_DATA = {
  phase: 'Waxing Gibbous',
  illumination: '88%',
  sign: 'Libra',
  energy: 'Focus on balance, aesthetic harmony, and diplomatic communication.',
  advice: 'Perfect for resolving lingering tensions or beautifying your workspace.'
};

export const DAILY_OVERVIEW = {
  summary: 'A day of strategic grounding and emotional expansion.',
  focus: 'Foundation Building',
  mechanical_tone: 'Generator energy is high; respond to the invitations that feel heavy in the gut.'
};

export const CURRENT_ALIGNMENTS: Alignment[] = [
  {
    id: 'mars-taurus',
    planet: 'Mars',
    sign: 'Taurus',
    energy: 'Practical, steady, and determined drive. Focuses on tangible results rather than quick wins.',
    advice: 'Use this time to build solid foundations. It\'s a marathon, not a sprint. Secure your resources.'
  },
  {
    id: 'venus-cancer',
    planet: 'Venus',
    sign: 'Cancer',
    energy: 'Nurturing, protective, and emotionally deep. Value is found in security and close connections.',
    advice: 'Invest in your home environment and inner emotional health. Compassion is your greatest asset today.'
  },
  {
    id: 'mercury-gemini',
    planet: 'Mercury',
    sign: 'Gemini',
    energy: 'Quick, versatile, and highly communicative. Ideas flow rapidly, making connections easy.',
    advice: 'Journal your insights. Engage in networking. Don\'t commit to one path yet; explore the possibilities.'
  },
  {
    id: 'jupiter-cancer',
    planet: 'Jupiter',
    sign: 'Cancer',
    energy: 'Expansion through emotional intelligence and traditional wisdom. Growth is inward and domestic.',
    advice: 'Trust your intuition. Expansion comes from feeling or knowing your roots. Grow your internal safety.'
  }
];

export const ASTROLOGY_SLIDES = [
  {
    title: 'The Big Three',
    description: 'Sun, Moon, and Ascendant define your core identity, emotional landscape, and social mask.',
    focus: 'Core Identity'
  },
  {
    title: 'Inner Planets',
    description: 'Mercury, Venus, and Mars dictate how you think, love, and take action in the world.',
    focus: 'Action & Intellect'
  },
  {
    title: 'House Emphasis',
    description: 'Where the planets sit reveals the specific areas of life (career, home, self) that demand focus.',
    focus: 'Life Domains'
  },
  {
    title: 'Aspect Patterns',
    description: 'The geometry between planets shows internal friction or smooth talents you were born with.',
    focus: 'Internal Geometry'
  },
  {
    title: 'Synthesis',
    description: 'The ultimate view: how these pieces work together for your self-actualization journey.',
    focus: 'Integrated Sovereign'
  }
];
