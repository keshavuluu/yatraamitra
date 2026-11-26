import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { company } from "@/config/company";
import styles from "./page.module.css";

const services = [
  {
    number: "01",
    title: "Holiday packages",
    description: "Thoughtfully planned domestic and international journeys, shaped around each traveller's interests.",
    icon: "✦"
  },
  {
    number: "02",
    title: "Hotel stays",
    description: "A range of stays to help make every itinerary feel comfortable, considered and personal.",
    icon: "⌂"
  },
  {
    number: "03",
    title: "B2B travel partnership",
    description: "A dependable travel partner for agents, with responsive support from enquiry to planning.",
    icon: "↗"
  }
];

const principles = [
  {
    eyebrow: "Our mission",
    title: "Make travel feel closer",
    description: "Bring travellers and travel professionals together through thoughtful planning, trusted support and journeys worth remembering."
  },
  {
    eyebrow: "Our vision",
    title: "Grow together, explore together",
    description: "Build lasting partnerships that open up more of the world and make great travel experiences easier to discover."
  }
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className={styles.about}>
        <section className={styles.intro}>
          <div className={styles.introInner}>
            <div className={styles.introCopy}>
              <span className={styles.eyebrow}><span /> A little about us</span>
              <h1>About <span>YatraaMitra</span></h1>
              <p className={styles.lead}>
                {company.tagline}. We bring people, places and travel partners closer through journeys planned with care.
              </p>
              <p className={styles.introText}>
                From a weekend away in India to a long-awaited international escape, we help travellers and agents find the right way forward. As a B2B travel partner, we pair a broad choice of holidays and stays with personal, responsive support.
              </p>
              <div className={styles.signature}>
                <span className={styles.signatureLine} />
                <span>Growing together. Exploring together.</span>
              </div>
            </div>

            <div className={styles.visual}>
              <div className={styles.visualGlow} aria-hidden="true" />
              <div className={styles.photoFrame}>
                <Image
                  src="/images/kashmir.jpg"
                  alt="A green mountain valley beneath the Himalayas"
                  fill
                  priority
                  sizes="(max-width: 760px) 90vw, 45vw"
                  className={styles.destinationPhoto}
                />
                <div className={styles.photoCaption}>
                  <span className={styles.captionDot} />
                  <span>Made for the moments along the way</span>
                </div>
              </div>
              <div className={styles.travelNote}>
                <span className={styles.travelNoteIcon} aria-hidden="true">✈</span>
                <span><strong>Somewhere new</strong><small>Your next story starts here</small></span>
              </div>
              <svg className={styles.flightPath} viewBox="0 0 170 100" fill="none" aria-hidden="true">
                <path d="M8 80C45 10 92 105 158 24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" />
                <circle cx="8" cy="80" r="3" fill="currentColor" />
              </svg>
            </div>
          </div>
        </section>

        <section className={styles.storySection}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}><span /> The way we travel</span>
            <h2>Good journeys start<br />with <span>good people.</span></h2>
            <p>YatraaMitra is built around a simple idea: travel works better when you have the right partner by your side.</p>
          </div>
          <div className={styles.storyPanel}>
            <div className={styles.storyMark} aria-hidden="true">Y<span>.</span></div>
            <div>
              <p className={styles.storyLabel}>Our story</p>
              <h3>A travel partner, not just a booking</h3>
              <p className={styles.storyText}>
                YatraaMitra brings together holiday options, hotel stays and travel support in one welcoming place. We work with travel agents and travellers to understand what matters, explore the possibilities and shape a trip around the experience they are looking for.
              </p>
            </div>
            <div className={styles.storyAside}>
              <span>01</span>
              <p>Thoughtful planning.<br />Human support.<br />More ways to explore.</p>
            </div>
          </div>
        </section>

        <section className={styles.principlesSection}>
          <div className={styles.principlesGrid}>
            {principles.map((principle, index) => (
              <article className={styles.principleCard} key={principle.eyebrow}>
                <span className={styles.principleNumber}>0{index + 1}</span>
                <p className={styles.cardEyebrow}>{principle.eyebrow}</p>
                <h3>{principle.title}</h3>
                <p className={styles.cardDescription}>{principle.description}</p>
                <span className={styles.cardRule} aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className={styles.servicesSection}>
          <div className={styles.servicesHeading}>
            <div>
              <span className={styles.eyebrow}><span /> What we do</span>
              <h2>Travel, made <span>more personal.</span></h2>
            </div>
            <p>Flexible options and friendly support, for every step from “where next?” to “let’s go.”</p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <article className={styles.serviceCard} key={service.number}>
                <div className={styles.serviceTop}>
                  <span className={styles.serviceIcon} aria-hidden="true">{service.icon}</span>
                  <span className={styles.serviceNumber}>{service.number}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className={styles.serviceArrow} aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.promiseSection}>
          <div className={styles.promiseOrb} aria-hidden="true" />
          <div className={styles.promiseContent}>
            <span className={styles.promiseEyebrow}>The YatraaMitra difference</span>
            <h2>Every journey deserves<br />a <span>thoughtful beginning.</span></h2>
            <p>Curious listening. Considered choices. A real team ready to help bring your next trip together.</p>
          </div>
          <div className={styles.promiseStamp} aria-label="Growing together, exploring together">
            <span>GROWING</span><span className={styles.stampDot}>•</span><span>EXPLORING</span><span className={styles.stampDot}>•</span><span>TOGETHER</span>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
