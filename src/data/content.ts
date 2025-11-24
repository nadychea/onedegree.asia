import { BlogPost, SyllabusItem } from '../types';

export const POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Stop Carrying Death',
    excerpt: 'You\'re successful on paper. But the version of you that shows up to board meetings? That\'s not you. That\'s the performance. Here\'s how to dismantle it—one degree at a time.',
    date: 'Nov 02, 2024',
    readTime: '7 min read'
  },
  {
    id: '2',
    title: 'The One Degree Shift',
    excerpt: 'Transformation is a lie sold to people who are afraid of small moves. One degree is invisible. One degree is everything. Small moves. Different destination.',
    date: 'Oct 18, 2024',
    readTime: '5 min read'
  },
  {
    id: '3',
    title: 'Architecting Human Intelligence',
    excerpt: 'AI is here. But intelligence without embodiment is just pattern-matching. Learn to engineer human depth in an era optimized for surface.',
    date: 'Sep 29, 2024',
    readTime: '6 min read'
  }
];

export const TESTIMONIAL = {
  quote: "I came to OneDegree feeling like a hostage in my own success. Three months later, I fired my therapist, rebuilt my executive team, and started sleeping again. The shift wasn't dramatic—it was surgical.",
  author: "Sarah K., Chief Product Officer, Series C"
};

export const SYLLABUS: SyllabusItem[] = [
  {
    week: "Week 01",
    title: "The Excavation",
    subtitle: "Essence & Identity",
    desc: "We dismantle the 'Performance Persona'—the version of you engineered to succeed at the cost of being alive. You will map the architecture of your true self and locate where power is leaking.",
    action: "Daily Practice: Somatic Calibration"
  },
  {
    week: "Week 02",
    title: "The Blueprint",
    subtitle: "Radical Hope & Desire",
    desc: "Your desire is not noise—it's your operating system revealing what it was built for. We architect a 24-month vision that doesn't negotiate with fear.",
    action: "Daily Practice: Permission to Want"
  },
  {
    week: "Week 03",
    title: "The Transmission",
    subtitle: "Voice & Courage",
    desc: "The truth you're not saying is eating you from the inside. We facilitate the metabolization of unspoken words so they stop poisoning your presence.",
    action: "Daily Practice: 10% More Honest"
  },
  {
    week: "Week 04",
    title: "The One Degree Shift",
    subtitle: "Integration & Irreversible Action",
    desc: "Insight without instinct is intellectual masturbation. We engineer a single move—one degree—that makes returning to your old self structurally impossible.",
    action: "Final Practice: The Point of No Return"
  }
];
