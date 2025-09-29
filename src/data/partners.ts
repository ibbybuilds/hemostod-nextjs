import { Partner } from '@/types'

export const partners: Partner[] = [
  {
    name: 'Swiss Biotech Center',
    logo: '/images/partners/sbc-swiss-biotech.png',
    url: 'https://www.swissbiotech.org/'
  },
  {
    name: 'Swiss Confederation - Innosuisse',
    logo: '/images/partners/swiss-confederation-innosuisse.png',
    url: 'https://www.innosuisse.ch/'
  },
  {
    name: 'FIT - Fondation pour l\'innovation Technologique',
    logo: '/images/partners/fit-fondation-innovation.png',
    url: 'https://www.fondation-fit.ch/'
  },
  {
    name: 'Venture Kick',
    logo: '/images/partners/venture-kick.png',
    url: 'https://www.venturekick.ch/'
  },
  {
    name: 'Centre hospitalier universitaire vaudois (CHUV)',
    logo: '/images/partners/chuv-centre-hospitalier.png',
    url: 'https://www.chuv.ch/'
  },
  {
    name: 'EPFL Innovation Park',
    logo: '/images/partners/epfl-innovation-park.png',
    url: 'https://www.epfl.ch/innovation/'
  },
  {
    name: 'Switzerland Innovation',
    logo: '/images/partners/switzerland-innovation.png',
    url: 'https://www.switzerland-innovation.com/'
  },
  {
    name: 'UNIL - Université de Lausanne',
    logo: '/images/partners/unil-universite-lausanne.png',
    url: 'https://www.unil.ch/'
  },
  {
    name: 'EIT Health',
    logo: '/images/partners/eit-health-european-union.png',
    url: 'https://eithealth.eu/'
  },
  {
    name: 'SPEI - Service de la promotion de l\'économie et de l\'innovation',
    logo: '/images/partners/spei-promotion-economie.png',
    url: 'https://www.vd.ch/themes/economie/'
  }
]

// Group partners into slides of 3 for carousel
export const getPartnerSlides = (): Partner[][] => {
  const slides: Partner[][] = []
  for (let i = 0; i < partners.length; i += 3) {
    slides.push(partners.slice(i, i + 3))
  }
  return slides
}

// Get partners from a specific directory (for dynamic loading)
export const getPartnersFromDirectory = async (): Promise<Partner[]> => {
  // This would be used in a build-time script to automatically
  // detect partner logos in the /public/images/partners/ directory
  // and generate the partners array dynamically
  return partners
}
