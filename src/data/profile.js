// Edit this file to change the text at the top of the site.
import { hackathons } from './hackathons'
import { projects, moreBuilds } from './projects'
import { certificates } from './certificates'

export const profile = {
  name: 'Shermaine Yap Shi Min',
  shortName: 'Shermaine Yap',
  role: 'Data & AI Engineer',
  tagline: 'I like taking a problem from raw, messy data all the way to a model that someone can actually trust and read.',
  location: 'Kuala Lumpur, Malaysia',
  availability: 'BSc Computer Science (Data Analytics) graduate · Kuala Lumpur',
  email: 'sysm1410@gmail.com',
  github: 'https://github.com/ShermaineYap',
  linkedin: 'https://www.linkedin.com/in/shermaineyapshimin/',
  photo: '/img/profile.jpg',
  interests: ['Machine Learning', 'Data Pipelines', 'Explainable AI', 'Sports Analytics', 'Hackathons', 'Badminton'],
}

// The four quick-fact cards under the hero.
export const stats = [
  { value: hackathons.length, label: 'hackathons', sub: `entered since 2025, ${hackathons.filter((h) => h.tier !== 'entry').length} ended on a podium or as a finalist` },
  { value: projects.length + moreBuilds.length, label: 'projects built', sub: 'from a final year project to 40-minute hackathon builds' },
  { value: certificates.length, label: 'certificates', sub: 'awards, courses and credentials, all on this page' },
  { value: 4, label: 'languages', sub: 'English, Mandarin, Malay and Cantonese' },
]

export const about = {
  headline: 'A badminton player who ended up modelling badminton injuries.',
  paragraphs: [
    'I play competitively, three sessions a week, and I\'ve won two women\'s doubles titles at university level. That\'s how I noticed everyone around me was tracking performance and nobody was tracking wear and tear. The thought stuck with me and eventually became my final year project: three models, one dashboard, and a dataset I had to build myself.',
    'Most of what I know, I picked up by signing up for something with a deadline. More than forty competitions since 2025, across sports analytics, energy, fintech, climate, healthcare, cryptography, Web3 and AR/VR. Each one drops you into a field you don\'t know and expects something working by Sunday. I\'ve found that\'s the fastest way for me to learn.',
    'I\'m an ESFJ, which in practice means I enjoy people as much as data. I do my best work in a team, I like explaining technical things to people who aren\'t technical, and I\'ve spent 240+ hours teaching robotics to primary school kids, which is harder than any viva.',
  ],
  languages: ['English', 'Mandarin', 'Malay', 'Cantonese'],
}
