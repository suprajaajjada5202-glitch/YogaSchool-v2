/* /pages/about: "The Yoga School - about us" (client copy, Dec 2026), then "Why students choose us" (moved here from the
   old combined About page) and the studio. Knoff Yoga has its own page (KnoffYogaPage), as does Benefits of practice. */
import { Reveal } from "@/components/Reveal";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Wave } from "@/components/Wave";
import { seo } from "@/lib/seo";

export default function AboutPage() {
  return (
    <>
      {" "}
      <section className="page-hero page-hero--portrait">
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
                <li aria-current="page">About us</li>
              </ol>
            </nav>{" "}
            <p className="eyebrow">The Yoga School: about us</p>{" "}
            <h1>
              Experience, tradition and <em>a practice for life</em>
            </h1>{" "}
            <p className="lead">
              The Yoga School is Cairns’ longest-running yoga school, with a long history of teaching, learning and sharing the
              practice of yoga.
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
                src="/images/gallery/2026/full/yoga-2299-crop.jpg"
                alt="A teacher guiding a student's arm in a side stretch at The Yoga School"
                width="1086"
                height="1899"
              />
            </div>{" "}
            <p className="arch__badge">
              <span>
                <svg aria-hidden="true">
                  <use href="#i-check" />
                </svg>
              </span>
              Cairns’ longest-running yoga school
            </p>{" "}
          </Reveal>{" "}
        </div>{" "}
      </section>{" "}
      <section className="section" aria-label="Our story">
        {" "}
        <div className="container">
          {" "}
          <div className="split split--even">
            {" "}
            <Reveal className="prose prose-lg">
              <p>
                Over the years, we’ve built a strong community of dedicated teachers and students. Some of our teachers and
                students have been part of the school for more than a decade, bringing continuity, experience and a genuine
                sense of community to everything we do.
              </p>{" "}
              <p>
                Yoga remains at the heart of The Yoga School, with a diverse range of classes including Knoff Yoga, General
                Yoga, Yin Yoga and Chair Yoga. Our program also includes Strength and Mobility, offering different ways to build
                strength, improve movement and support overall wellbeing.
              </p>{" "}
              <p>
                Whether you’re new to yoga or have been practising for years, our experienced teaching team offers a welcoming
                place to learn, develop and maintain your practice.
              </p>
            </Reveal>{" "}
            <Reveal delay={1} className="arch">
              {" "}
              <div className="arch__frame">
                <img
                  decoding="async"
                  src="/images/gallery/2026/yoga-2305.jpg"
                  alt="Two students in seated forward bends in front of the studio logo"
                  width="1000"
                  height="751"
                  loading="lazy"
                />
              </div>{" "}
            </Reveal>{" "}
          </div>{" "}
          <Reveal as="p" className="statement">
            One Studio. Four Approaches. More Ways to Move Better.
          </Reveal>{" "}
        </div>{" "}
      </section>{" "}
      <Wave />{" "}
      <section className="section section--tint" style={{ paddingTop: "var(--s-6)" }} aria-labelledby="did-title">
        {" "}
        <div className="container">
          {" "}
          <Reveal className="section-head section-head--center">
            <p className="eyebrow">Did you know…</p>
            <h2 id="did-title">
              Why students <em>choose us</em>
            </h2>
          </Reveal>{" "}
          <ul className="did">
            <Reveal as="li">
              <p>
                The Yoga School has a strong foundation in traditional yoga, with experienced teachers who bring a depth of
                knowledge to their teaching.
              </p>
            </Reveal>
            <Reveal as="li">
              <p>
                Our Knoff-trained teachers were taught by Master Teachers Nicky and James Knoff, carrying forward the knowledge
                and traditions developed through their many years of teaching.
              </p>
            </Reveal>
            <Reveal as="li">
              <p>
                We offer a range of yoga styles and classes, with an emphasis on quality teaching, sound principles and
                practices that have stood the test of time.
              </p>
            </Reveal>
          </ul>{" "}
          <ul className="did" style={{ marginTop: "var(--s-3)", counterReset: "did 3" }}>
            <Reveal as="li">
              <strong>We are the only yoga school in Cairns to have true Master Teachers</strong>
              <p>Our school is steeped in authenticity and knowledge of traditional yoga.</p>
            </Reveal>
            <Reveal as="li">
              <strong>Our Knoff teachers are trained exclusively by these world renowned Master Teachers</strong>
              <p>You are in safe hands</p>
            </Reveal>
            <Reveal as="li">
              <strong>We teach authentic yoga</strong>
              <p>
                You can be confident that the yoga you learn at our school has been tried and tested for decades and is not a fad.
              </p>
            </Reveal>
            <Reveal as="li">
              <strong>We run and host regular workshops and events</strong>
              <p>So you can continue with your education.</p>
            </Reveal>
            <Reveal as="li">
              <strong>We use top of the range mats and props during practice</strong>
              <p>No need to bring anything but yourself and a towel.</p>
            </Reveal>
            <Reveal as="li">
              <p>
                Our Strength &amp; Mobility classes build functional strength, flexibility and balance, helping you move better
                and feel stronger in everyday life.
              </p>
            </Reveal>
          </ul>{" "}
          <div className="stats-row stats-row--3">
            {" "}
            <Reveal className="tile stat stat--navy">
              <p className="stat__value">24</p>
              <p className="stat__label">Classes every week</p>
            </Reveal>{" "}
            <Reveal delay={1} className="tile stat stat--teal">
              <p className="stat__value">3</p>
              <p className="stat__label">Levels of Knoff Yoga, plus General, Yin, Chair, Strength &amp; Mobility</p>
            </Reveal>{" "}
            <Reveal delay={2} className="tile stat stat--pink">
              <p className="stat__value">
                80<small>+ yrs</small>
              </p>
              <p className="stat__label">Combined teaching experience of our Master Teachers</p>
            </Reveal>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="section" aria-labelledby="studio-title">
        {" "}
        <div className="container split split--rev">
          {" "}
          <Reveal className="media-stack">
            {" "}
            <div className="main">
              <img
                decoding="async"
                src="/images/gallery/2026/yoga-a2625.jpg"
                alt="Students moving through the studio, with the shop shelves behind"
                width="1000"
                height="572"
                loading="lazy"
              />
            </div>{" "}
            <div className="float">
              <img
                decoding="async"
                src="/images/gallery/2026/yoga-2200.jpg"
                alt="Students moving through plank and downward dog"
                width="1000"
                height="644"
                loading="lazy"
              />
            </div>{" "}
          </Reveal>{" "}
          <Reveal delay={1}>
            {" "}
            <p className="eyebrow">Visit us</p>{" "}
            <h2 id="studio-title">
              Our <em>studio</em>
            </h2>{" "}
            <ul className="ticks">
              {" "}
              <li>
                <svg aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                <span>Top-of-the-range mats and props provided. Just bring a towel and water.</span>
              </li>{" "}
              <li>
                <svg aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                <span>Street-level and fully wheelchair accessible.</span>
              </li>{" "}
              <li>
                <svg aria-hidden="true">
                  <use href="#i-check" />
                </svg>
                <span>Free parking at Piccones Shopping Village, some undercover.</span>
              </li>{" "}
            </ul>{" "}
            <div className="row-actions" style={{ justifyContent: "flex-start" }}>
              <Link className="btn btn--primary" href="/pages/contact-us">
                Visit the studio{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </Link>
              <Link className="btn btn--outline" href="/pages/knoff-yoga">
                About Knoff Yoga
              </Link>
            </div>{" "}
          </Reveal>{" "}
        </div>{" "}
      </section>{" "}
      <JsonLd data={seo("about").jsonLd} />
    </>
  );
}
