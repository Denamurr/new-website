import RoadmapGameClient from '../../../components/RoadmapGameClient'

const title = 'What Kind of Product Manager Are You?'
const description = 'A product management game where every answer is also a trap. 5 sprints, 15 tickets, and a CEO with a quick thought. Find out what kind of PM you are.'
const url = 'https://www.denamurr.com/tools/pm-personality-game'
const image = { url: 'https://www.denamurr.com/images/pm-game-preview.png', width: 1200, height: 630, alt: title }

export const metadata = {
  title: `${title} — denamurr.com`,
  description,
  openGraph: { title, description, url, siteName: 'Dena Murr', locale: 'en_US', type: 'website', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
}

export default function PmPersonalityGamePage() {
  return <RoadmapGameClient />
}
