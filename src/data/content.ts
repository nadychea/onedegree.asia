import { BlogPost, SyllabusItem } from '../types';

export const POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Art of Difficult Conversations',
    excerpt: 'Why most leaders avoid conflict, and how to turn tension into a creative force for your team.',
    date: 'Nov 02, 2023',
    readTime: '6 min read'
  },
  {
    id: '2',
    title: 'The Myth of "Motivation"',
    excerpt: 'Why relying on willpower fails, and how to build systems that sustain high performance automatically.',
    date: 'Oct 12, 2023',
    readTime: '5 min read'
  },
  {
    id: '3',
    title: 'Leading Through Uncertainty',
    excerpt: 'How to maintain clarity and calm when the market landscape is shifting beneath your feet.',
    date: 'Sep 28, 2023',
    readTime: '4 min read'
  }
];

export const TESTIMONIAL = {
  quote: "OneDegree didn't just coach us; they architected a new way for our entire C-Suite to communicate. We moved faster in Q4 than we did in the previous three years combined.",
  author: "Marcus T., CEO, FinTech Series B"
};

export const SYLLABUS: SyllabusItem[] = [
  {
    week: "Week 01",
    title: "The Excavation",
    subtitle: "Essence & Embodiment",
    desc: "We strip away the 'Performance Persona'—the version of you built to please others. You will map your true 'Operating System' and identify where you are leaking power.",
    action: "Fieldwork: Somatic Calibration"
  },
  {
    week: "Week 02",
    title: "The Blueprint",
    subtitle: "Radical Hope & Desire",
    desc: "Desire is not a distraction; it is data. We treat your vision as an architectural blueprint. You will define the '24-Month Horizon'—a life without compromise.",
    action: "Fieldwork: The Permission Slip"
  },
  {
    week: "Week 03",
    title: "The Transmission",
    subtitle: "Voice & Truth-Speaking",
    desc: "Leadership is the ability to speak reality into existence. We metabolize the words stuck in your throat so they stop poisoning your potential.",
    action: "Fieldwork: The 10% Honesty Upgrade"
  },
  {
    week: "Week 04",
    title: "The Shift",
    subtitle: "Action & Integration",
    desc: "Insight is useless without instinct. We identify the single 'One Degree' move that makes sliding back into your old self impossible.",
    action: "Fieldwork: The Irreversible Action"
  }
];
