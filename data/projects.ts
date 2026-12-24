interface FeaturedProject {
  title: string
  description: string
  imgSrc: string
  href: string
}

interface PastProject {
  title: string
  year: string
  description: string
  /** Slug of the write-up in data/blog. */
  slug: string
}

export const featuredProjects: FeaturedProject[] = [
  {
    title: 'From Game',
    description:
      'Quizzes on where current and former NBA players went to college, plus an endless random mode.',
    imgSrc: '/static/images/projects/from-game.png',
    href: 'https://from-game.com/',
  },
  {
    title: 'The Barn Players',
    description:
      'A prototype of a new marketing website for a community theatre, built in about ten hours.',
    imgSrc: '/static/images/projects/barn-players.png',
    href: 'https://thebarnplayers.vercel.app/',
  },
]

export const pastProjects: PastProject[] = [
  {
    title: 'Lead to Read KC',
    year: '2020',
    description:
      'A website redesign for a Kansas City reading-mentorship non-profit, built with Gatsby and Firebase.',
    slug: 'lead-to-read',
  },
  {
    title: 'Animated Quotebook',
    year: '2017',
    description: 'A small React app for flipping through quotes, with a tutorial on building it.',
    slug: 'react-quotebook',
  },
  {
    title: 'RightSite',
    year: '2016',
    description:
      'An iOS app made with doctors at the KU Medical Center to reduce biopsy-labeling errors. The post covers the Python script that turned its illustrations into React components.',
    slug: 'illustrator-to-react',
  },
  {
    title: 'NFA to DFA Converter',
    year: '2016',
    description:
      'A C++ program that converts nondeterministic finite automata into deterministic ones, written for a compilers course.',
    slug: 'nfa-to-dfa',
  },
  {
    title: 'RedTire Application Forms',
    year: '2016',
    description:
      'Responsive online forms that replaced PDF applications for a KU program matching retiring business owners with successors.',
    slug: 'redtire-forms',
  },
  {
    title: 'Confluency',
    year: '2016',
    description:
      "A mobile app that tracks children's vocabulary development over time, built for Cerner's 2016 Hackfest.",
    slug: 'confluency',
  },
  {
    title: 'LED Soundsystem',
    year: '2015',
    description:
      'An experiment measuring how combinations of music and light affect heart rate during exercise.',
    slug: 'led-soundsystem',
  },
  {
    title: 'MIPS Single Cycle CPU',
    year: '2014',
    description:
      'A 17-component CPU that runs 32-bit MIPS instructions, designed for a computer architecture class.',
    slug: 'mips-single-cycle-cpu',
  },
]
