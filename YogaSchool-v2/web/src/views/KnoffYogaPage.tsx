/* /pages/knoff-yoga: "Knoff Yoga - Steeped in authentic yoga" (split out of the old combined About page, Dec 2026).
   The client's Knoff Yoga introduction, then the Knoff Yoga definition section that was on the About page. */
import { Reveal } from "@/components/Reveal";
import Link from "next/link";
import { Wave } from "@/components/Wave";

export default function KnoffYogaPage() {
  return (
    <>
      {" "}
      <section className="page-hero page-hero--photo-top">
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
                <li aria-current="page">Knoff Yoga</li>
              </ol>
            </nav>{" "}
            <p className="eyebrow">Knoff Yoga</p>{" "}
            <h1>
              Steeped in <em>authentic</em> yoga
            </h1>{" "}
            <p className="lead">
              Our passion is to share the physical, mental and spiritual benefits of yoga, the way it has been taught by Master
              Teachers Nicky Knoff and James Bryan for decades.
            </p>{" "}
            <div className="page-hero__actions">
              <Link className="btn btn--primary" href="/pages/classes">
                Explore classes{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </Link>
              <Link className="btn btn--outline" href="/pages/teachers">
                Meet the teachers
              </Link>
            </div>{" "}
          </Reveal>{" "}
          <Reveal delay={1} className="arch">
            {" "}
            <div className="arch__frame">
              <img
                loading="lazy"
                decoding="async"
                src="/images/gallery/2026/full/yoga-2202.jpg"
                alt="A class lying on their backs with knees bent to one side, beneath The Yoga School logo"
                width="2000"
                height="1334"
                /* Framed so the teacher standing at the back shows in full */
                style={{ objectPosition: "50% 15%" }}
              />
            </div>{" "}
            <p className="arch__badge">
              <span>
                <svg aria-hidden="true">
                  <use href="#i-check" />
                </svg>
              </span>
              Trained by Master Teachers
            </p>{" "}
          </Reveal>{" "}
        </div>{" "}
      </section>{" "}
      <section className="section" aria-labelledby="system-title">
        {" "}
        <div className="container">
          {" "}
          <div className="split split--even">
            {" "}
            <Reveal>
              {" "}
              <p className="eyebrow">The Knoff Yoga system</p>{" "}
              <h2 id="system-title">
                What is <em>Knoff Yoga?</em>
              </h2>{" "}
              <div className="prose prose-lg">
                <p>
                  Knoff Yoga is a unique system developed by Nicky and James Knoff, combining the traditions of Iyengar and
                  Ashtanga Yoga.
                </p>{" "}
                <p>
                  Both Nicky and James studied directly under B.K.S. Iyengar and Pattabhi Jois, two of the most influential yoga
                  masters of the modern era. Drawing on their extensive training and experience, they developed a system that
                  brings together the precision, alignment and attention to detail of Iyengar Yoga with the strength, discipline
                  and flowing sequences of Ashtanga Yoga.
                </p>{" "}
                <p>
                  The result is a comprehensive and intelligent approach to yoga that makes the most of your time on the mat,
                  developing strength, flexibility, stability, awareness and understanding of the practice.
                </p>{" "}
                <p>Our Knoff-trained teachers continue to pass on this knowledge and tradition.</p>
              </div>{" "}
            </Reveal>{" "}
            <Reveal delay={1} className="arch">
              {" "}
              <div className="arch__frame">
                <img
                  decoding="async"
                  src="/images/gallery/2026/yoga-2299-crop.jpg"
                  alt="A teacher guiding a student's arm in a side stretch"
                  width="714"
                  height="1000"
                  loading="lazy"
                />
              </div>{" "}
            </Reveal>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Wave />{" "}
      <section className="section section--tint" style={{ paddingTop: "var(--s-6)" }} aria-labelledby="knoff-title">
        {" "}
        <div className="container">
          {" "}
          <div className="split split--even">
            {" "}
            <Reveal>
              {" "}
              <p className="eyebrow">Knoff Yoga definition</p>{" "}
              <h2 id="knoff-title">
                The body and mind are <em>two sides of the same coin</em>
              </h2>{" "}
              <div className="prose prose-lg">
                <p>
                  Knoff Yoga is a traditional style of Hatha Yoga, which utilises the body as a vehicle/tool to increase
                  awareness. All of the techniques—meditation, breath-work, postures, relaxation and philosophy—are designed to
                  turn the mind inwards. The idea is to be in the present moment, not thinking about the past or projecting into
                  the future
                </p>{" "}
                <p>
                  Being aware of our body and breath is a fantastic way to gain insight into our particular emotional and mental
                  states. Using the techniques of Knoff Yoga, we then have the option to make changes in our physical health and
                  mind-states, if we wish.
                </p>
              </div>{" "}
            </Reveal>{" "}
            <Reveal delay={1} className="arch">
              {" "}
              <div className="arch__frame">
                <img
                  decoding="async"
                  src="/images/gallery/2026/yin-2341.jpg"
                  alt="A teacher kneeling in meditation at the front of the class"
                  width="1000"
                  height="641"
                  loading="lazy"
                />
              </div>{" "}
            </Reveal>{" "}
          </div>{" "}
          <Reveal as="p" className="statement">
            Knoff Yoga is designed to enhance our wellbeing on every level. More strength, more flexibility, more clarity, more
            energy—and all from a centre of emotional balance.
          </Reveal>{" "}
          <div className="split split--even">
            {" "}
            <Reveal className="prose prose-lg">
              <p>
                The concepts behind Knoff Yoga are simple and easy to understand. The body and mind are two sides of the same
                coin. What we do with one affects the other. You cannot have a thought without it affecting the body and you
                cannot activate the body without it impacting on the mind. They are one.
              </p>{" "}
              <p>
                Increased awareness, combined with increased mobility and vitality, gives you the opportunity to make the most of
                your precious life.
              </p>{" "}
              <p>
                Most people come into Yoga with a physical issue they wish to resolve, e.g. bad back, high levels of stress, or
                starting to feel old, etc. The goal of Knoff Yoga is to give you the tools and encouragement to make positive
                changes in the direction you choose.
              </p>
            </Reveal>{" "}
            <Reveal delay={1}>
              <blockquote className="pull" style={{ margin: 0 }}>
                Life has provided you with a vehicle. Knoff Yoga is the owner’s manual.<cite>The Knoff Yoga philosophy</cite>
              </blockquote>
            </Reveal>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
    </>
  );
}
