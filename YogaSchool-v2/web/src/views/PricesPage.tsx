/* Converted from the static page; interactive parts are React components. */
import { MembershipCards, PassesList } from "@/components/Prices";
import { TileIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Wave } from "@/components/Wave";
import { seo } from "@/lib/seo";
import { getMemberships, getPasses } from "@/lib/data";
import { MEMBERSHIP_TERMS_PDF } from "@/lib/site";
import { importantInformation } from "@/data/important-information";

export default async function PricesPage() {
  const [memberships, passes] = await Promise.all([getMemberships(), getPasses()]);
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
                <li aria-current="page">Pricing</li>
              </ol>
            </nav>{" "}
            <p className="eyebrow">Pricing</p>{" "}
            <h1>
              Affordable, <em>unlimited</em> yoga
            </h1>{" "}
            <p className="lead">
              Cairns’ most affordable and friendly studio for yoga, strength and mobility. Memberships, class passes, casual drop-ins
              and private sessions.
            </p>{" "}
            <div className="page-hero__actions">
              <a
                className="btn btn--primary"
                href="https://momence.com/The-Yoga-School/membership/30-days-$99-NS-intro-offer-special!/113989"
                target="_blank"
                rel="noopener"
              >
                New student offer{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>{" "}
          </Reveal>{" "}
          <Reveal delay={1} className="arch">
            {" "}
            <div className="arch__frame">
              <img loading="lazy"
                decoding="async"
                src="/images/gallery/2026/full/yoga-2191.jpg"
                alt="A class in downward dog with a teacher walking between the mats"
                width="2000"
                height="1374"
                /* Client, 24 Dec 2026: show more of the class and the teacher's head */
                style={{ objectPosition: "55% 4%" }}
              />
            </div>{" "}
            <p className="arch__badge">
              <span>
                <svg aria-hidden="true">
                  <use href="#i-check" />
                </svg>
              </span>
              30 days for $99
            </p>{" "}
          </Reveal>{" "}
        </div>{" "}
      </section>{" "}
      <section id="memberships" className="section" aria-labelledby="mem-title">
        {" "}
        <div className="container">
          {" "}
          <Reveal className="section-head section-head--center">
            <p className="eyebrow">Memberships</p>
            <h2 id="mem-title">
              Unlimited classes, <em>one simple price</em>
            </h2>
            <p className="lead">Fortnightly direct debit with a minimum 12-week commitment.</p>
          </Reveal>{" "}
          <MembershipCards plans={memberships} />{" "}
          <div className="promo">
            {" "}
            <Reveal className="promo__card">
              {" "}
              {/* Same photo and $99 badge as the new-student popup on the home page */}
              <div className="promo__photo">
                <img
                  decoding="async"
                  src="/images/gallery/2026/strength-2318.jpg"
                  alt="A mixed class working through a floor sequence on their mats"
                  width="1000"
                  height="528"
                  loading="lazy"
                />
                <p className="offer__badge" aria-label="30 days for $99">
                  <b>$99</b>
                  <span>30 days</span>
                </p>
              </div>{" "}
              <div>
                {" "}
                <h3>New to The Yoga School?</h3>{" "}
                <p>
                  30 days of unlimited classes for $99 across Knoff Yoga, General Yoga, Yin Yoga, Chair Yoga, Strength &amp;
                  Mobility. Conditions apply.
                </p>{" "}
                <a
                  className="btn btn--primary btn--sm"
                  href="https://momence.com/The-Yoga-School/membership/30-days-$99-NS-intro-offer-special!/113989"
                  target="_blank"
                  rel="noopener"
                >
                  Claim offer{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
              </div>{" "}
            </Reveal>{" "}
            <Reveal delay={1} className="promo__card promo__benefits">
              {" "}
              <span className="gift-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                    d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8L12 3Z"
                  />
                </svg>
              </span>{" "}
              <div>
                {" "}
                <h3>Membership Benefits</h3>{" "}
                <ul className="promo__list">
                  <li>10% off retail shop</li>
                  <li>1 free guest pass per month</li>
                  <li>$10 kids class passes</li>
                </ul>
              </div>{" "}
            </Reveal>{" "}
            <Reveal delay={2} className="promo__card promo__gift">
              {" "}
              <span className="gift-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="8" width="18" height="13" rx="2" />
                    <path d="M12 8v13M3 12h18M12 8S10.5 3 8 3.8C5.8 4.5 7 8 12 8Zm0 0s1.5-5 4-4.2C18.2 4.5 17 8 12 8Z" />
                  </g>
                </svg>
              </span>{" "}
              <div>
                {" "}
                <h3>Gift vouchers</h3>{" "}
                <p>
                  Give the gift of yoga. Buy online or at the studio in Piccones Village, diagonally opposite the Edge Hill Post
                  Office.
                </p>{" "}
                <a className="btn btn--outline btn--sm" href="https://momence.com/gcc/23652" target="_blank" rel="noopener">
                  Buy a gift voucher
                </a>{" "}
              </div>{" "}
            </Reveal>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Wave />{" "}
      <section id="passes" className="section section--tint" style={{ paddingTop: "var(--s-6)" }} aria-labelledby="passes-title">
        {" "}
        <div className="container">
          {" "}
          <Reveal className="section-head section-head--center">
            <p className="eyebrow">Passes</p>
            <h2 id="passes-title">
              Class passes, casual & <em>private sessions</em>
            </h2>
          </Reveal>{" "}
          <PassesList groups={passes}>
            <Reveal className="pass-terms">
              <header className="pass-terms__head" id="important-information">
                <TileIcon className="pass-terms__ic" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 8v5m0-8h.01" />
                <h3>Important Information</h3>
              </header>
              <ul className="pass-terms__list">
                {importantInformation.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="pass-terms">
              <header className="pass-terms__head">
                <TileIcon className="pass-terms__ic" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 8v5m0-8h.01" />
                <h3>Terms &amp; Conditions</h3>
              </header>
              <div className="pass-terms__groups">
                <div className="pass-terms__group">
                  <h4>Passes &amp; fees</h4>
                  <ul>
                    <li>
                      Class Passes start from date of first use, they cannot be shared but may be transferred to another student
                      (admin fee of $35 per transfer).
                    </li>
                    <li>All fees are non-refundable.</li>
                  </ul>
                </div>
                <div className="pass-terms__group">
                  <h4>Memberships</h4>
                  <ul>
                    <li>
                      12 and 6 monthly memberships can only be renewed within 2&nbsp;months of their expiration date to ensure
                      fair access for all students. Thank you for your understanding.
                    </li>
                    <li>
                      Memberships are subject to our{" "}
                      <a href={MEMBERSHIP_TERMS_PDF} target="_blank" rel="noopener">
                        Terms &amp; Conditions<span className="sr-only"> (PDF, opens in a new tab)</span>
                      </a>
                      .
                    </li>
                  </ul>
                </div>
                <div className="pass-terms__group">
                  <h4>Classes</h4>
                  <ul>
                    <li>
                      All students must sign the TYS&nbsp;Waiver form and inform us of any health issues or injuries before
                      attending class.
                    </li>
                    <li>TYS reserves the right to make changes to the public class timetables as necessary.</li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </PassesList>{" "}
        </div>{" "}
      </section>{" "}
      <JsonLd data={seo("prices").jsonLd} />
    </>
  );
}
