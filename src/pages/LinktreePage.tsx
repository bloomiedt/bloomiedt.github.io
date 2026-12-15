import Avatar from '../components/Avatar.tsx'
import BackgroundDecor from '../components/BackgroundDecor.tsx'
import Banner from '../components/Banner.tsx'
import CheckerStrip from '../components/CheckerStrip.tsx'
import CoversSection from '../components/CoversSection.tsx'
import Footer from '../components/Footer.tsx'
import SocialLinks from '../components/SocialLinks.tsx'
import { covers, developer, labels, profile, socials } from '../data/linktree.ts'
import styles from './LinktreePage.module.css'

function LinktreePage() {
  return (
    <div className={styles.page}>
      <BackgroundDecor />
      <Banner {...profile.banner} />
      <main className={styles.content}>
        <Avatar {...profile.logo} />
        <SocialLinks links={socials} label={labels.socialsNav} />
        <CoversSection covers={covers} allCoversUrl={profile.allCoversUrl} />
        <Footer name={profile.name} developer={developer} />
      </main>
      <CheckerStrip />
    </div>
  )
}

export default LinktreePage
