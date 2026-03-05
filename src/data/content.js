export const INSTAGRAM_URL = 'https://instagram.com/lukeharnelllift'

export const NAV_LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'SERVICES', href: '#services' },
  { label: 'RESULTS', href: '#results' },
  { label: 'CONTACT', href: '#cta' },
]

export const HERO = {
  headline: 'BUILD THE BODY YOU DESERVE',
  subtext: 'Premium fitness coaching designed around your life, your goals, and your potential.',
  cta: 'BOOK A FREE CONSULT',
  image: '/luke-fitness-website/images/hero.jpg',
}

export const STATS = [
  { value: 200, suffix: '+', label: 'Clients Coached' },
  { value: 8, suffix: '+', label: 'Years Experience' },
  { value: 5, suffix: '-Star', label: 'Google Rating' },
  { value: null, suffix: '', label: 'Vancouver, BC', display: 'Vancouver, BC' },
]

export const SERVICES = [
  {
    icon: 'Monitor',
    title: 'ONLINE COACHING',
    description: 'Fully customized training and nutrition programming delivered through an easy-to-use app. Weekly check-ins, video reviews, and 24/7 messaging support.',
    price: '$249',
    period: '/mo',
  },
  {
    icon: 'Dumbbell',
    title: '1-ON-1 TRAINING',
    description: 'In-person sessions at a premium Vancouver facility. Perfect form, real-time adjustments, and the accountability that drives results.',
    price: '$95',
    period: '/session',
  },
  {
    icon: 'ClipboardList',
    title: 'CUSTOM PROGRAMS',
    description: 'A one-time, fully built training program designed for your equipment, schedule, and goals. Includes video tutorials for every movement.',
    price: '$399',
    period: '',
  },
]

export const ABOUT = {
  label: 'MEET YOUR COACH',
  name: 'Luke Harnell',
  bio: [
    "I didn't get into coaching because it was easy — I got into it because I watched training change my life, and I knew I could do the same for others.",
    "Over the past 8 years, I've worked with over 200 clients — from complete beginners to competitive athletes. My approach is simple: build a program that fits your life, push you just hard enough, and never let you settle.",
  ],
  credentials: ['CSCS', '8+ Years', '200+ Clients'],
  image: '/luke-fitness-website/images/about.jpg',
}

export const TESTIMONIALS = [
  {
    name: 'Marcus T.',
    text: "Luke's programming completely transformed my approach to training. Down 30lbs in 4 months and stronger than I've ever been. The accountability alone is worth every dollar.",
  },
  {
    name: 'Sarah K.',
    text: "I'd tried three other coaches before finding Luke. He actually listens, adjusts on the fly, and never makes you feel like just another client. Best investment I've made in myself.",
  },
  {
    name: 'James R.',
    text: "As someone who travels constantly for work, Luke's online coaching was a game-changer. No matter where I am, I have a plan that works. Gained 12lbs of lean mass in 6 months.",
  },
]

export const RESULTS_STATS = [
  { value: 96, suffix: '%', label: 'Client Retention' },
  { value: 4.9, suffix: '', label: 'Star Rating', decimals: 1 },
  { value: 12, suffix: 'wk', label: 'Avg. Transformation' },
]

export const PHILOSOPHY = {
  text: 'I don\'t believe in cookie-cutter programs, magic supplements, or shortcuts. I believe in showing up, doing the work, and building something that lasts. Every program I write starts from scratch — because you deserve better than a template.',
  highlight: 'from scratch',
}

export const PROCESS = [
  {
    step: '01',
    title: 'FREE CONSULTATION',
    description: 'We hop on a call, talk about your goals, your history, and what\'s held you back. No pressure, no pitch — just a real conversation.',
  },
  {
    step: '02',
    title: 'CUSTOM BLUEPRINT',
    description: 'I build your training and nutrition plan from the ground up. Every set, every rep, every macro — tailored to you.',
  },
  {
    step: '03',
    title: 'EXECUTE & EVOLVE',
    description: 'We go to work. Weekly check-ins, program adjustments, and constant support. Your plan evolves as you do.',
  },
]

export const CTA = {
  headline: 'READY TO START?',
  subtext: 'Your first consultation is free. No commitment, no pressure — just a conversation about what\'s possible.',
  cta: 'BOOK A FREE CONSULT',
}

export const FOOTER = {
  tagline: 'Premium fitness coaching that puts your goals first.',
  quickLinks: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Results', href: '#results' },
    { label: 'Contact', href: '#cta' },
  ],
  services: ['Online Coaching', '1-on-1 Training', 'Custom Programs'],
}
