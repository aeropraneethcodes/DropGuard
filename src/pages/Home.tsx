import { sitePath } from '../data'
import { Hardware, Specimens } from '../Hardware'
import { Kicker, Picture, SectionLink } from '../ui'

export function Home() {
  return (
    <>
      <section className="wrap hero">
        <div className="hero-copy">
          <Kicker>
            Conrad Challenge <span className="slash">/</span> Aerospace &amp; Aviation
          </Kicker>
          <h1>
            Could a drone<span className="line"> remember a</span>
            <span className="line"> hard landing?</span>
          </h1>
          <p>
            We’re designing two replaceable cartridges to cushion a small drone. A sliding marker would show the next pilot how far each one compressed.
          </p>
          <div className="actions">
            <a className="btn primary" href={sitePath('/technology/')}>
              See how it works
            </a>
            <a className="btn outline" href={sitePath('/lab/')}>
              Try the simulation
            </a>
          </div>
        </div>
        <Hardware />
      </section>
      <section className="problem dark">
        <div className="wrap problem-in">
          <div className="copy">
            <Kicker>The problem</Kicker>
            <h2>How much protection can a small drone carry?</h2>
            <p>
              On a hard landing, the aircraft can come to a stop in just a few millimeters. A structure that
              deforms can give it more room to slow down. The trade-off is the mass the drone has to carry on
              every flight.
            </p>
            <p>
              When an instructor hands the drone to the next crew, the cushioning may already have sprung back. We want that crew to see which part moved, how far, and what still needs inspection.
            </p>
          </div>
          <figure className="blueprint" data-reveal="">
            <img
              src={sitePath('/images/airframe.svg')}
              width="720"
              height="704"
              alt="Underside drawing based on the Sky Viper Fury, showing two proposed cartridge positions in orange."
            />
            <figcaption>
              Sky Viper Fury 01943 <span>/</span> Placement concept
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="wrap band two tech-block">
        <div data-reveal="">
          <Hardware exploded annotate />
        </div>
        <div className="copy">
          <Kicker>Our technology</Kicker>
          <h2>A replaceable part beneath the aircraft.</h2>
          <p>
            The orange cartridge is designed to compress when the drone hits the ground. We want the mount to
            stay on the body so a worn cartridge can be swapped without replacing the whole assembly.
          </p>
          <p>
            A mechanical indicator could keep a mark of the deepest compression. A pilot could then add that
            observation to the part’s record.
          </p>
          <SectionLink href={sitePath('/technology/')}>See how the parts fit together</SectionLink>
        </div>
      </section>
      <section className="pale">
        <div className="wrap band">
          <div className="section-head">
            <div>
              <Kicker>Research</Kicker>
              <h2>Same material. Different folds.</h2>
            </div>
            <SectionLink href={sitePath('/research/')}>Read the test plan</SectionLink>
          </div>
          <p className="body-intro">
            Each model uses about a gram of flexible plastic. In our simulation, a 0.05 mm change in rib width reversed which folded part was stiffer. Select a model to rotate it and see what we’ll measure on the prints.
          </p>
          <Specimens />
          <div className="actions"><a className="btn outline" href={sitePath('/lab/')}>Compare rib widths</a></div>
        </div>
      </section>
      <section className="wrap band two insight-block">
        <div className="copy">
          <Kicker>DropGuard Insight</Kicker>
          <h2>What happened to this cartridge?</h2>
          <p>
            Scan the QR label or enter the serial number to open a component’s record. Log a hard landing, add
            inspection notes and see when the part was replaced.
          </p>
          <p>The pilot can export the record for another crew. A person still has to assess the aircraft.</p>
          <SectionLink href={sitePath('/insight/')}>Explore Insight</SectionLink>
        </div>
        <figure data-reveal="" className="screen">
          <a href={sitePath('/insight/')} aria-label="See the Insight workflow">
            <Picture
              name="insight-dashboard"
              alt="DropGuard Insight v0.2 dashboard with the Fury demo aircraft."
            />
          </a>
          <figcaption>Insight v0.2 · Demonstration workspace</figcaption>
        </figure>
      </section>
      <section className="wrap band two story-block ruled">
        <figure data-reveal="">
          <Picture name="fury" alt="The green and black Sky Viper Fury resting on its original box." />
          <figcaption>Our reference aircraft · Sky Viper Fury 01943</figcaption>
        </figure>
        <div className="copy">
          <Kicker>Our story</Kicker>
          <h2>It started with a gift.</h2>
          <p>
            When Praneeth was around 14, his aunt gave him a drone because she knew how much he loved
            aviation. Learning to fly it was harder than he expected. Each crash left a little more damage.
          </p>
          <p>
            One question stuck with him. Could a small drone take a harder landing without having to carry
            much extra weight?
          </p>
          <SectionLink href={sitePath('/about/')}>Meet the founders</SectionLink>
        </div>
      </section>
    </>
  )
}
