import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "./contact-form";
import { SiteFooter, SiteHeader } from "../components/site-chrome";

const mapLink =
  "https://www.google.com/maps/place/Renascent+Mental+Health+and+Rehabilitation+Center/@9.0632677,38.894554,17z/data=!3m1!4b1!4m6!3m5!1s0x164b9116d5045cb3:0xf8293bb1c6e4d1e7!8m2!3d9.0632677!4d38.8971289!16s%2Fg%2F11s8q038zw?hl=en-US&entry=ttu";
const addisMapLink =
  "https://www.google.com/maps/place/Tropical+Mall/@8.991441,38.7833912,17z/data=!3m1!4b1!4m6!3m5!1s0x164b85f52615ebdf:0x6a0949274cd951c7!8m2!3d8.991441!4d38.7833912!16s%2Fg%2F11j94x9cqc?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D";

export const metadata: Metadata = {
  title: "Contact Us | Renascent Rehab Center",
  description:
    "Contact Renascent Rehab Center by phone or email, or find us in Addis Ababa.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="contact-page-banner">
          <h1>Contact Us</h1>
          <nav className="contact-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">Contact Us</span>
          </nav>
        </section>

        <section className="contact-page-main">
          <div className="contact-page-content">
            <div className="contact-info-grid">
              <a
                className="contact-info-card"
                href={mapLink}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-info-icon" aria-hidden="true">
                  ⌖
                </span>
                <span className="contact-info-label">Location</span>
                <strong>Renascent Rehab Center</strong>
                <span>Legetafo and Addis Ababa</span>
              </a>
              <a
                className="contact-info-card"
                href="mailto:renascentrehabcenter@gmail.com"
              >
                <span className="contact-info-icon" aria-hidden="true">
                  @
                </span>
                <span className="contact-info-label">Email</span>
                <strong>Send us an email</strong>
                <span>renascentrehabcenter@gmail.com</span>
              </a>
              <a className="contact-info-card" href="tel:0941776060">
                <span className="contact-info-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.08 5.18 2 2 0 0 1 5.06 3h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L9.04 10.9a16 16 0 0 0 4.06 4.06l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="contact-info-label">Call anytime</span>
                <span className="contact-phone-numbers">
                  <span>1. Legetafo: +251 9 41 77 60 60</span>
                  <span>2. Addis Ababa: +251 9 65 47 02 02</span>
                </span>
              </a>
            </div>

            <div className="contact-message">
              <span className="section-index">WE&apos;RE HERE TO LISTEN</span>
              <h2>We&apos;d love to hear from you.</h2>
              <p>
                Send us a message or get in touch directly. We&apos;re here to
                help you explore a supportive next step.
              </p>
              <ContactForm />
            </div>

            <div className="contact-maps">
              <section className="contact-map" aria-labelledby="legetafo-map">
                <div className="contact-map-heading">
                  <div>
                    <span className="contact-info-label">Our location</span>
                    <h2 id="legetafo-map">Legetafo</h2>
                    <p>Renascent Mental Health and Rehabilitation Center</p>
                  </div>
                  <a href={mapLink} target="_blank" rel="noreferrer">
                    Open in Google Maps
                  </a>
                </div>
                <iframe
                  className="map-embed"
                  src="https://maps.google.com/maps?q=9.0632677%2C38.8971289&z=17&output=embed"
                  title="Map showing Renascent Mental Health and Rehabilitation Center in Legetafo"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </section>
              <section className="contact-map" aria-labelledby="addis-map">
                <div className="contact-map-heading">
                  <div>
                    <span className="contact-info-label">Our location</span>
                    <h2 id="addis-map">Addis Ababa</h2>
                    <p>Tropical Mall, 4th Floor</p>
                  </div>
                  <a href={addisMapLink} target="_blank" rel="noreferrer">
                    Open in Google Maps
                  </a>
                </div>
                <iframe
                  className="map-embed"
                  src="https://maps.google.com/maps?q=8.991441%2C38.7833912&z=17&output=embed"
                  title="Map showing the Addis Ababa location near Tropical Mall"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </section>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
