import { sitePath } from '../data'
import { Kicker, Picture, SectionLink } from '../ui'

export function About() {
  return (
    <>
      <section className="wrap band two about-lead">
        <div className="copy">
          <Kicker>About DropGuard</Kicker>
          <h1>Praneeth’s drone took a few hard landings.</h1>
          <p>When Praneeth was around 14, his aunt gave him a drone. She knew how much he loved aviation.</p>
          <p>
            Learning to fly was hard. The crashes added up, and so did the damage. Praneeth started wondering
            how much of that damage a small, lightweight part could prevent.
          </p>
          <p>
            That question eventually became DropGuard. Today we’re comparing three ways to shape a replaceable
            cartridge and building a record of what happens after a hard landing.
          </p>
        </div>
        <figure>
          <Picture
            priority
            name="fury"
            alt="Sky Viper Fury with its green and black propellers, resting on the box."
          />
          <figcaption>Sky Viper Fury 01943 · Our current reference aircraft</figcaption>
        </figure>
      </section>
      <section className="pale">
        <div className="wrap band two founders">
          <div>
            <Kicker>Who we are</Kicker>
            <h2>A student-led aerospace venture.</h2>
            <p>
              We’re entering DropGuard in the 2026–2027 Conrad Challenge, in the Aerospace &amp; Aviation
              category.
            </p>
          </div>
          <dl>
            <div>
              <dt>Praneeth Aravelli</dt>
              <dd>Co-founder · CAD and software</dd>
            </div>
            <div>
              <dt>Salem Safadi</dt>
              <dd>Co-founder · Prototyping</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="wrap band two team-story">
        <figure data-reveal="">
          <Picture name="profile" alt="Side view of the Fury showing the space available beneath the body." />
          <figcaption>Reference photo · Ground clearance</figcaption>
        </figure>
        <div className="copy">
          <Kicker>Who we’re designing for</Kicker>
          <h2>One aircraft, several pilots.</h2>
          <p>
            Our first customer would be a flight training fleet that uses the same drone for several lessons a day. An inspection or mapping crew faces a similar problem when a pilot in the field hands a damaged aircraft to someone back at the office.
          </p>
          <p>
            We’d ask five operators to walk us through their last hard landing. What did they check? How much time did they lose? Would a $29 starter kit and $9 replacement pair make sense for their fleet? Those are proposed prices for a pilot study.
          </p>
          <SectionLink href={sitePath('/insight/')}>See the record a pilot can keep</SectionLink>
        </div>
      </section>
      <section className="wrap band ruled principle">
        <Kicker>Our approach</Kicker>
        <h2>The first part to beat is a piece of foam.</h2>
        <p>
          We want to reduce avoidable repairs and give the next pilot a clear record. If equal-mass foam cushions the landing just as well, we’ll rethink the ribs and test whether the marker alone is useful. We’ll report failed trials alongside successful ones.
        </p>
        <SectionLink href={sitePath('/research/')}>Read our research plan</SectionLink>
      </section>
    </>
  )
}
