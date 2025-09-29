import { TeamMember } from '@/types'

export const executiveTeam: TeamMember[] = [
  {
    id: 'faouzi',
    name: 'Faouzi Khechana',
    role: 'CEO',
    image: '/images/team/photo-faouzi-team-1.png',
    linkedin: 'http://linkedin.com/in/faouzi-khechana-9642574',
  },
  {
    id: 'laurent-massuyeau',
    name: 'Laurent Massuyeau',
    role: 'Executive Chairman',
    image: '/images/team/laurentm.png',
    linkedin: 'http://linkedin.com/in/laurent-massuyeau-330646',
  },
  {
    id: 'nicoletta-sorvillo',
    name: 'Nicoletta Sorvillo',
    role: 'CSO',
    image: '/images/team/nicoletta-sorvillo.png',
    linkedin: '#',
  },
  {
    id: 'elodie-dahan',
    name: 'Elodie Dahan',
    role: 'CTO',
    image: '/images/team/photo-elodie-team-1.png',
    linkedin: 'https://www.linkedin.com/in/elodie-dahan/',
  },
  {
    id: 'chris-wiltshire',
    name: 'Chris Wiltshire',
    role: 'CBO',
    image: '/images/team/chris-wiltshire.png',
    linkedin: '#',
  },
]

export const academicPartners: TeamMember[] = [
  {
    id: 'olaia-naveiras',
    name: 'Prof. Olaia Naveiras',
    role: 'Academic Partner',
    image: '/images/team/olaia-naveiras.png',
    linkedin: '#',
  },
]

export const boardOfDirectors: TeamMember[] = [
  {
    id: 'anton-gueth',
    name: 'Anton Gueth',
    role: 'Board member',
    image: '/images/team/anton-gueth.png',
    linkedin: '#',
  },
  {
    id: 'yves-glanzmann',
    name: 'Yves Glanzmann',
    role: 'Board member',
    image: '/images/team/yves-glanzmann.png',
    linkedin: '#',
  },
]

export const scientificAdvisoryBoard: TeamMember[] = [
  {
    id: 'andrew-frelinger',
    name: 'Andrew L. Frelinger, PhD',
    role: 'Scientific Advisor',
    image: '/images/team/andrew-frelinger.png',
    linkedin: '#',
    bio: 'Expertise: Platelet biology',
  },
  {
    id: 'florence-salmon',
    name: 'Florence Salmon, PhD',
    role: 'Scientific Advisor',
    image: '/images/team/florence-salmon.png',
    linkedin: '#',
    bio: 'Expertise: Regulatory, CMC and Pre-clinical developments',
  },
  {
    id: 'terry-gernsheimer',
    name: 'Terry B. Gernsheimer, MD',
    role: 'Scientific Advisor',
    image: '/images/team/terry-gernsheimer.png',
    linkedin: '#',
    bio: 'Expertise: Transfusion medicine and clinical haematology',
  },
  {
    id: 'philippe-renaud',
    name: 'Philippe Renaud, PhD',
    role: 'Scientific Advisor',
    image: '/images/team/philippe-renaud.png',
    linkedin: '#',
    bio: 'Expertise: Microfluidics for biomedical applications',
  },
]

export const teamCategories = {
  'Executive Team': executiveTeam,
  'Academic Partners': academicPartners,
  'Board of Directors': boardOfDirectors,
  'Scientific Advisory Board': scientificAdvisoryBoard,
}

// Legacy export for backward compatibility
export const teamMembers = executiveTeam
