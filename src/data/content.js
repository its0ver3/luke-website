export const INSTAGRAM_URL = 'https://instagram.com/lukeharnelllift'

export const NAV_LINKS = [
  { label: 'RESULTS', href: '#results' },
  { label: 'TESTIMONIALS', href: '#testimonials' },
  { label: 'APPLY', href: '#apply' },
]

export const HERO = {
  headline: 'LUKE HARNELL LIFTS',
  subtext: 'Online coaching that fits your life, builds real strength, and delivers results that last.',
  cta: 'BOOK A FREE CONSULT',
  videoUrl: null,
}

export const ABOUT_LUKE = {
  title: 'MEET YOUR COACH',
  paragraphs: [
    "I'm Luke — originally from England, where I grew up playing football and staying active without ever really thinking about it. When I moved to Vancouver, everything changed. I discovered a real passion for training, not just going through the motions but understanding how the body works, how to build strength properly, and how to help others do the same.",
    "That passion turned into a career. I made the switch to full-time coaching because I genuinely believe everyone deserves a coach who cares about their progress as much as they do. My family back home have been behind me every step of the way, and that support drives me to give every client the same energy — honest guidance, real accountability, and a plan that actually works for your life.",
  ],
}

export const FEATURE_ROWS = [
  {
    headline: 'TRAINING BUILT FOR YOUR LIFE',
    description: 'No cookie-cutter templates. Every program is built from scratch around your schedule, your equipment, and your goals. Whether you train at a commercial gym or your garage — your plan works for you.',
    image: 'https://placehold.co/800x600/1a1a1a/F12D30?text=Custom+Training',
    imagePosition: 'right',
  },
  {
    headline: 'NUTRITION THAT MAKES SENSE',
    description: 'Forget restrictive diets and meal plans you\'ll quit in a week. You\'ll get flexible macro targets, practical guidance, and a coach who understands that life happens. Sustainable beats perfect every time.',
    image: 'https://placehold.co/800x600/1a1a1a/F12D30?text=Flexible+Nutrition',
    imagePosition: 'left',
  },
  {
    headline: 'ACCOUNTABILITY THAT DRIVES RESULTS',
    description: 'Weekly check-ins, video form reviews, and a coach who actually responds. You\'re never guessing if you\'re on track — because I\'m watching, adjusting, and pushing you forward every step of the way.',
    image: 'https://placehold.co/800x600/1a1a1a/F12D30?text=Accountability',
    imagePosition: 'right',
  },
  {
    headline: 'BUILT TO LAST, NOT JUST TO LOSE',
    description: 'The goal isn\'t a 12-week transformation you can\'t maintain. It\'s building habits, strength, and confidence that stick for life. My clients don\'t just hit their goals — they keep going.',
    image: 'https://placehold.co/800x600/1a1a1a/F12D30?text=Lasting+Results',
    imagePosition: 'left',
  },
]

export const TRANSFORMATIONS = [
  { id: 1, image: null, alt: 'Client transformation 1' },
  { id: 2, image: null, alt: 'Client transformation 2' },
  { id: 3, image: null, alt: 'Client transformation 3' },
]

export const TESTIMONIALS = [
  {
    name: 'Marcus T.',
    quote: "Luke's programming completely transformed my approach to training. The accountability alone is worth every dollar. I've never felt this confident in the gym.",
    image: null,
    rating: 5,
    result: 'Lost 30lbs in 4 months',
  },
  {
    name: 'Sarah K.',
    quote: "I'd tried three other coaches before finding Luke. He actually listens, adjusts on the fly, and never makes you feel like just another client. Best investment I've made in myself.",
    image: null,
    rating: 5,
    result: 'Gained strength & confidence',
  },
  {
    name: 'James R.',
    quote: "As someone who travels constantly for work, Luke's online coaching was a game-changer. No matter where I am, I have a plan that works.",
    image: null,
    rating: 5,
    result: 'Gained 12lbs lean mass in 6 months',
  },
  {
    name: 'Alex D.',
    quote: "I was skeptical about online coaching but Luke proved me wrong in the first month. The video form reviews alone saved me from injuries I didn't know I was risking.",
    image: null,
    rating: 5,
    result: 'Deadlift PR up 80lbs',
  },
]

export const APPLICATION_FORM = {
  headline: 'READY TO START?',
  subtext: 'Fill out the form below and I\'ll reach out within 24 hours to set up your free consultation.',
  successMessage: 'Application received! I\'ll be in touch within 24 hours.',
  formspreeEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
  fields: [
    { name: 'name', label: 'Full Name', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'phone', label: 'Phone Number', type: 'tel', required: false },
    {
      name: 'goal',
      label: 'Primary Goal',
      type: 'select',
      required: true,
      options: ['Fat Loss', 'Muscle Building', 'Strength', 'General Fitness', 'Athletic Performance', 'Other'],
    },
    {
      name: 'experience',
      label: 'Training Experience',
      type: 'select',
      required: true,
      options: ['Complete Beginner', 'Less than 1 year', '1-3 years', '3+ years'],
    },
    { name: 'message', label: 'Anything else I should know?', type: 'textarea', required: false },
  ],
}

export const FOOTER = {
  tagline: 'Premium fitness coaching that puts your goals first.',
  quickLinks: [
    { label: 'Results', href: '#results' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Apply', href: '#apply' },
  ],
  services: ['Online Coaching', '1-on-1 Training', 'Custom Programs'],
}
