/* /pages/benefits: the new page under About (client copy, Dec 2026). */
import { Reveal } from "@/components/Reveal";
import Link from "next/link";
import { OFFER_URL } from "@/lib/site";

/** Client list, 23 Dec 2026 (in their order) */
const BENEFITS = [
  "Improved strength, flexibility and balance",
  "Better posture, mobility and coordination",
  "Reduced muscle tension, stiffness and everyday aches and pains",
  "Better sleep and improved energy levels",
  "Reduced stress and greater relaxation",
  "Improved mood and emotional wellbeing",
  "Greater concentration, mental clarity and focus",
  "Increased confidence and self-awareness",
  "Better connection with yourself and others",
  "Greater resilience in both body and mind",
  "More ease and confidence in everyday activities",
];

export default function BenefitsPage() {
  return (
    <>
      {" "}
      <section className="page-hero">
        {" "}
        <svg className="blob blob--a" viewBox="0 0 500 500" aria-hidden="true">
          <path
            fill="currentColor"
            d="M421 316Q387 382 323 413T187 427Q121 381 92 309T79 166Q113 93 186 66T331 74Q402 113 428 181T421 316Z"
          />
        </svg>{" "}
        <svg className="blob blob--b" viewBox="0 0 500 500" aria-hidden="true">
          <path
            fill="currentColor"
            d="M421 316Q387 382 323 413T187 427Q121 381 92 309T79 166Q113 93 186 66T331 74Q402 113 428 181T421 316Z"
          />
        </svg>{" "}
        <div className="container page-hero__grid">
          {" "}
          <Reveal>
            {" "}
            <nav aria-label="Breadcrumb">
              <ol className="crumbs">
                <li>
                  <Link href="/pages/home">Home</Link>
                </li>
                <li>
                  <Link href="/pages/about">About</Link>
                </li>
                <li aria-current="page">Benefits of practice</li>
              </ol>
            </nav>{" "}
            <p className="eyebrow">Benefits of practice</p>{" "}
            <h1>
              Regular practice makes a <em>real difference</em>
            </h1>{" "}
            <p className="lead">
              Regular practice can make a real difference to how you move, feel and live. Whether you’re developing your yoga
              practice, building strength, improving mobility or simply looking to feel better in your body, our classes provide
              the guidance and opportunity to make lasting progress.
            </p>{" "}
            <div className="page-hero__actions">
              <Link className="btn btn--primary" href="/pages/classes">
                Explore classes{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </Link>
              <a className="btn btn--outline" href={OFFER_URL} target="_blank" rel="noopener">
                New student offer<span className="sr-only"> (opens Momence in a new tab)</span>
              </a>
            </div>{" "}
          </Reveal>{" "}
          <Reveal delay={1} className="arch">
            {" "}
            <div className="arch__frame">
              <img
                loading="lazy"
                decoding="async"
                src="/images/gallery/2026/full/yoga-2207.jpg"
                alt="A class lying face down with arms reaching back in a backbend at The Yoga School"
                width="2000"
                height="1234"
              />
            </div>{" "}
            <p className="arch__badge">
              <span>
                <svg aria-hidden="true">
                  <use href="#i-check" />
                </svg>
              </span>
              Progress at your own pace
            </p>{" "}
          </Reveal>{" "}
        </div>{" "}
      </section>{" "}
      <section className="section" aria-label="What you can expect">
        {" "}
        <div className="container">
          {" "}
          <div className="split split--even">
            {" "}
            <Reveal className="prose prose-lg">
              <p>
                You can expect to develop greater strength, flexibility, balance and coordination, while improving posture,
                mobility and body awareness. Over time, everyday movements can become easier, your body more resilient and your
                confidence in what you can achieve can grow.
              </p>{" "}
              <p>
                The benefits extend beyond the physical. Yoga and mindful movement can help improve concentration, reduce stress
                and develop greater awareness of the connection between body and mind.
              </p>{" "}
              <p>
                Everyone starts somewhere, and progress looks different for each person. With experienced teachers, quality
                instruction and a consistent approach, we help you build skills and confidence at your own pace.
              </p>
            </Reveal>{" "}
            <Reveal delay={1} className="arch">
              {" "}
              <div className="arch__frame">
                <img
                  decoding="async"
                  src="/images/gallery/2026/strength-2261.jpg"
                  alt="A student in side plank with her arm raised"
                  width="1000"
                  height="687"
                  loading="lazy"
                />
              </div>{" "}
            </Reveal>{" "}
          </div>{" "}
          {/* Client, 23 Dec 2026: list added underneath the text above */}
          <Reveal className="benefits-list">
            <h2 id="benefits-list-title">With regular practice, you may experience:</h2>
            <ul className="ticks" aria-labelledby="benefits-list-title">
              {BENEFITS.map((b) => (
                <li key={b}>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>{" "}
      </section>{" "}
    </>
  );
}
