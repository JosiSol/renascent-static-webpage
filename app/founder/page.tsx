import type { Metadata } from "next";
import Link from "next/link";
import ImageCarousel, {
  type CarouselImage,
} from "../components/image-carousel";
import { SiteFooter, SiteHeader } from "../components/site-chrome";

const founderImages: CarouselImage[] = [
  {
    src: "/renascent/founder2.jpg",
    alt: "Professor Solomon Teferra, founder of Renascent Rehab Center.",
  },
  {
    src: "/renascent/staff.jpg",
    alt: "Staff at Renascent Rehab Center.",
  },
  {
    src: "/renascent/founder.jpg",
    alt: "Professor Solomon Teferra at Renascent.",
  },
  {
    src: "/renascent/founder-community.jpg",
    alt: "People gathered at Renascent Rehab Center.",
  },
];

export const metadata: Metadata = {
  title: "A Message from Our Founder | Renascent Rehab Center",
  description:
    "Learn what renewal and rehabilitation mean to Professor Solomon Teferra, founder of Renascent Rehab Center.",
};

export default function FounderPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="founder-hero">
          <div className="founder-hero-copy">
            <Link className="founder-back-link" href="/">
              <span aria-hidden="true">←</span> Back to Renascent
            </Link>
            <span className="section-index">A MESSAGE FROM OUR FOUNDER</span>
            <h1>
              The meaning of
              <br />
              <em>renewal.</em>
            </h1>
            <p>
              A note from Professor Solomon Teferra on the purpose behind
              Renascent and the possibility of restoration.
            </p>
            <div className="founder-signature">
              <span>Professor Solomon Teferra, MD, PhD</span>
              <span>Consultant Psychiatrist &amp; Addiction Psychiatrist</span>
              <span>
                Founder, Renascent Mental Health and Rehabilitation Center
              </span>
            </div>
          </div>
          <div className="founder-hero-photos">
            <ImageCarousel
              images={founderImages}
              label="Photos of the Renascent founder and team"
              variant="founder"
            />
          </div>
        </section>

        <article className="founder-message">
          <div className="founder-message-label">
            <span className="section-index">A NOTE ON OUR PURPOSE</span>
            <span className="small-rule" />
          </div>
          <div className="founder-message-body">
            <p className="founder-salutation">Dear Esteemed Readers,</p>
            <p>
              Renascent was established to contribute to the work of addressing
              mental health challenges and substance use. The name speaks to
              what we believe is possible: renewal, reinvigoration, and a return
              to the fullest version of oneself.
            </p>
            <blockquote>
              &ldquo;The true meaning of rehabilitation is restoration.&rdquo;
            </blockquote>
            <p>
              A person&apos;s wellbeing is connected across body, mind, social
              life, and spiritual life. When these foundations are affected,
              compassionate, professional care can help people work toward
              rebuilding them.
            </p>
            <p>
              At Renascent, our work is guided by a bio-psycho-social-spiritual
              approach. We offer mental health and substance use assessments,
              treatment, rehabilitation, counselling, psychotherapy, and
              laboratory services to support people as they find their way
              forward.
            </p>
            <p>
              We are grateful to every person and family who has placed their
              trust in us. It is our hope that Renascent can be a place of
              understanding, dignity, and a renewed sense of possibility.
            </p>
            <div className="founder-message-signoff">
              <span>With gratitude,</span>
              <strong>Professor Solomon Teferra, MD, PhD</strong>
              <span>Founder, Renascent Rehab Center</span>
            </div>
          </div>
        </article>
        <section className="founder-contact">
          <span className="section-index">WHEN YOU&apos;RE READY</span>
          <h2>
            We&apos;re here to help
            <br />
            you find a next step.
          </h2>
          <Link className="button button-gold" href="/contact">
            Contact Renascent <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
