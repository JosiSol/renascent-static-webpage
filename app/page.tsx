import Image from "next/image";
import ImageCarousel, { type CarouselImage } from "./components/image-carousel";
import { SiteHeader } from "./components/site-chrome";

const compoundImages: CarouselImage[] = [
  {
    src: "/renascent/compound-exterior.jpg",
    alt: "The Renascent center viewed from its grounds.",
  },
  {
    src: "/renascent/compound-interior.jpg",
    alt: "A welcoming interior space at Renascent.",
  },
  {
    src: "/renascent/compound-garden.jpg",
    alt: "Another view of the Renascent center and grounds.",
  },
  {
    src: "/renascent/center-exterior.jpg",
    alt: "The exterior of Renascent Rehab Center.",
  },
];

const inspirationImages: CarouselImage[] = [
  {
    src: "/renascent/bg2.png",
    alt: "Silhouette beneath a purple sunset, looking toward a bird in flight.",
  },
  {
    src: "/renascent/bg3.png",
    alt: "A lone figure reflected in still water beneath distant mountains.",
  },
  {
    src: "/renascent/bg4.png",
    alt: "A quiet mountain lake at dusk.",
  },
  {
    src: "/renascent/breakFree.png",
    alt: "Birds flying free against a warm sunset.",
  },
  {
    src: "/renascent/Screenshot%202026-12-05%20at%205.29.45%20in%20the%20afternoon.png",
    alt: "Birds in flight across a golden sunset.",
  },
  {
    src: "/renascent/Screenshot%202026-12-05%20at%205.29.56%20in%20the%20afternoon.png",
    alt: "Hands releasing a bird in the warm evening light.",
  },
];

const serviceGroups = [
  {
    number: "01",
    title: "Substance use care",
    description:
      "Thoughtful support for understanding substance use and finding a path forward.",
    image: "/renascent/substance-assessment.png",
    imageAlt: "",
    services: [
      "Assessment of substance use behavior",
      "Outpatient treatment for substance-related disorders",
      "Medication-assisted withdrawal management (detoxification)",
      "Inpatient rehabilitation",
      "Consultation on substance-related issues",
    ],
  },
  {
    number: "02",
    title: "Mental health care",
    description:
      "Assessment and treatment options shaped around each person's needs.",
    image: "/renascent/mental-health-assessment.jpg",
    imageAlt: "",
    services: [
      "Assessment of mental health problems",
      "Outpatient treatment using medication and therapy",
      "Inpatient treatment using medication and therapy",
    ],
  },
  {
    number: "03",
    title: "Ongoing support",
    description:
      "Space to connect with others, build understanding, and support wellbeing.",
    image: "/renascent/group-therapy.jpg",
    imageAlt: "",
    services: [
      "Group therapy, including weekly self-help groups",
      "Laboratory tests",
    ],
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="arrow-icon"
    >
      <path d="M3.25 12.75 12.5 3.5M4 3.5h8.5V12" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader home />

      <main>
        <section className="hero" id="home">
          <div className="hero-art" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-dot" />
                Renascent Mental Health &amp; Rehabilitation Center
              </p>
              <h1>
                A new day
                <br />
                <em>is possible.</em>
              </h1>
              <p className="hero-description">
                Compassionate mental health and substance use care, grounded in
                dignity and shaped around you.
              </p>
              <div className="hero-actions">
                <a className="button button-gold" href="#services">
                  Explore our services <ArrowIcon />
                </a>
                <a className="text-link text-link-light" href="#approach">
                  Get to know us <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <div className="hero-note">
              <span className="hero-note-icon" aria-hidden="true">
                ✳
              </span>
              <span>
                <strong>There is room to begin again.</strong>
                <span>Take the next step at your own pace.</span>
              </span>
            </div>
          </div>
          <div className="hero-bottom">
            <span>Care for the whole person</span>
            <span className="hero-bottom-line" />
            <span>Support for every step</span>
          </div>
        </section>

        <section className="intro-section" id="approach">
          <div className="intro-label">
            <span className="section-index">01 / OUR APPROACH</span>
            <span className="small-rule" />
          </div>
          <div className="intro-content">
            <h2>
              Healing begins when
              <br />
              <em>you feel seen.</em>
            </h2>
            <div className="intro-text">
              <p>
                Reaching out for support can feel like a big step. At Renascent,
                care starts with listening—with respect for your story, your
                needs, and the pace that feels right for you.
              </p>
              <a className="text-link" href="#services">
                Explore the care we offer <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="values-row" aria-label="Our care principles">
            <div className="value-item">
              <span className="value-number">01</span>
              <span>Compassion without judgment</span>
            </div>
            <div className="value-item">
              <span className="value-number">02</span>
              <span>Care that sees the whole person</span>
            </div>
            <div className="value-item">
              <span className="value-number">03</span>
              <span>A path forward, together</span>
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading">
            <div>
              <span className="section-index">02 / HOW WE CAN HELP</span>
              <h2>
                Care for where
                <br />
                <em>you are today.</em>
              </h2>
            </div>
            <p>
              From a first assessment to ongoing support, explore the services
              available at Renascent.
            </p>
          </div>

          <div className="service-grid">
            {serviceGroups.map((group) => (
              <article className="service-card" key={group.number}>
                <div className="service-image-wrap">
                  <Image
                    src={group.image}
                    alt={group.imageAlt}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    className="service-image"
                  />
                  <span className="service-number">{group.number}</span>
                </div>
                <div className="service-card-content">
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <ul>
                    {group.services.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className="services-note">
            The right place to start is a conversation about what you need.
          </p>
        </section>

        <section className="center-section" id="center">
          <div className="center-gallery">
            <ImageCarousel
              images={compoundImages}
              label="Photos of the Renascent center and grounds"
              variant="facility"
            />
          </div>
          <div className="center-copy">
            <span className="section-index">03 / A PLACE TO HEAL</span>
            <h2>
              A calmer place
              <br />
              to find <em>your footing.</em>
            </h2>
            <p>
              A supportive environment can make room for reflection and
              connection. Get to know the Renascent grounds and the people
              committed to providing care with dignity.
            </p>
            <a className="text-link" href="#contact">
              Talk with our team <ArrowIcon />
            </a>
            <div className="center-detail">
              <span className="detail-star" aria-hidden="true">
                ✳
              </span>
              <span>
                <strong>Care, with humanity at its heart.</strong>
                <span>Every person deserves to be met with respect.</span>
              </span>
            </div>
          </div>
        </section>

        <section className="next-step-section" id="next-step">
          <div className="next-step-sun" aria-hidden="true">
            <span />
          </div>
          <span className="section-index">YOUR NEXT STEP</span>
          <h2>
            A new beginning can
            <br />
            start with one conversation.
          </h2>
          <p>
            Whenever you feel ready, we&apos;re here to help you explore a
            supportive next step.
          </p>
          <a className="button button-navy" href="#services">
            See our services <ArrowIcon />
          </a>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy">
            <span className="section-index">WE&apos;RE HERE TO LISTEN</span>
            <h2>
              Let&apos;s talk about
              <br />
              <em>what comes next.</em>
            </h2>
            <p>
              Have a question about care or getting started? Call or email
              Renascent and take the first step at your own pace.
            </p>
            <a className="contact-phone" href="tel:0941776060">
              <span className="phone-icon" aria-hidden="true">
                +
              </span>
              <span>
                <span>Call Renascent</span>
                <strong>09 41 77 60 60</strong>
              </span>
              <ArrowIcon />
            </a>
            <a
              className="contact-email"
              href="mailto:renascentrehabcenter@gmail.com"
            >
              renascentrehabcenter@gmail.com
            </a>
            {/* <a
              className="map-link"
              href="https://www.google.com/maps/place/Renascent+Mental+Health+and+Rehabilitation+Center/@9.0632677,38.894554,17z/data=!3m1!4b1!4m6!3m5!1s0x164b9116d5045cb3:0xf8293bb1c6e4d1e7!8m2!3d9.0632677!4d38.8971289!16s%2Fg%2F11s8q038zw?hl=en-US&entry=ttu"
              target="_blank"
              rel="noreferrer"
            >
              Get directions on Google Maps <ArrowIcon />
            </a> */}
            <a className="founder-link" href="/founder">
              Read a message from our founder <ArrowIcon />
            </a>
          </div>
          <div className="directions-card">
            <iframe
              className="map-embed"
              src="https://maps.google.com/maps?q=9.0632677%2C38.8971289&z=17&output=embed"
              title="Interactive map to Renascent Mental Health and Rehabilitation Center"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>

        <section className="photo-footer">
          <ImageCarousel
            images={inspirationImages}
            label="Photos of hope and renewal"
            variant="photo-footer"
          />
        </section>
      </main>

      {/* <SiteFooter /> */}
    </>
  );
}
