import { Link } from 'react-router-dom'
import Journey from '../journey/Journey'
import NowStrip from '../components/NowStrip'
import { venues } from '../data/venues'
import { previousSponsors } from '../data/sponsors'
import { contacts, site } from '../data/site'
import { Arrow, Magnetic, Reveal, SplitText } from '../components/ui'

export default function Home() {
  return (
    <>
      <Journey />
      <NowStrip />

      <section className="section" id="after-journey" style={{ paddingBottom: 40 }}>
        <div className="container section-head">
          <SplitText as="h2" className="display" text="Venues on the Kamand campus" />
          <Magnetic to="/venues" variant="ghost">All venues <Arrow /></Magnetic>
        </div>
        <div className="venue-strip">
          {venues.map((v, i) => (
            <Reveal key={v.name} delay={i * 60}>
              <Link to="/venues" className="tile">
                <div className="photo" style={{ aspectRatio: '4 / 5' }}><img src={v.image} alt={v.name} loading="lazy" /></div>
                <div className="tile__cap"><h3>{v.name}</h3></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <div className="section-head">
            <SplitText as="h2" className="display" text="Sponsors of past editions" />
            <Magnetic to="/partners" variant="ghost">Partner with us <Arrow /></Magnetic>
          </div>
          <Reveal as="ul" className="sponsor-roll" aria-label="Previous sponsors">
            {previousSponsors.map((s) => <li key={s}>{s}</li>)}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container write-to-us">
          <Reveal>
            <SplitText as="h2" className="display" text="Write to us" />
            <a className="write-to-us__mail" href={`mailto:${site.email}`}>{site.email}</a>
            <p className="muted write-to-us__note">Contingent registration, events, accommodation, sponsorship or press. Or call a coordinator:</p>
            <ul className="write-to-us__people">
              {contacts.map((c) => (
                <li key={c.name}><a href={`tel:${c.phone.replace(/\s/g, '')}`}><b>{c.name}</b><span>{c.phone}</span></a></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="photo write-to-us__photo">
            <img src="/images/campus-snow-street.webp" alt="IIT Mandi campus after snowfall" loading="lazy" />
          </Reveal>
        </div>
      </section>
    </>
  )
}
