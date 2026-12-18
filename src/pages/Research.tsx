import { Specimens } from '../Hardware'
import { Title, Kicker, SectionLink, PrintButton, Disclosure } from '../ui'
import { sitePath, reading } from '../data'

function Literature() {
  return (
    <div className="reading-list">
      {reading.map(([source, title, url, summary]) => (
        <div key={url}>
          <span className="micro">{source}</span>
          <div>
            <a href={url}>{title}</a>
            <p>{summary}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
const metrics = [
  {
    title: 'Impact energy',
    math: (
      <>
        <var>E</var> = <var>mgh</var>
      </>
    ),
    spoken: 'E equals m g h',
    text: 'For a fixture released from rest, mass times gravitational acceleration times drop height estimates the energy available at first contact if losses are negligible. This alone cannot tell us the peak force.',
  },
  {
    title: 'Work during compression',
    math: (
      <>
        <var>W</var> = ∫ <var>F</var> d<var>x</var>
      </>
    ),
    spoken: 'Work equals the integral of force with respect to displacement',
    text: 'Plot force against displacement and integrate the loading curve. We’ll use newtons and meters so the area gives work in joules. We’ll also look for a sharp force rise as the cartridge runs out of travel.',
  },
  {
    title: 'Energy dissipated per cycle',
    math: (
      <>
        <var>E</var>
        <sub>dissipated</sub> = <var>W</var>
        <sub>loading</sub> − <var>W</var>
        <sub>unloading</sub>
      </>
    ),
    spoken: 'Energy dissipated equals loading work minus energy returned on unloading',
    text: 'Some of the energy goes back into rebound. We’ll subtract the positive area under the unloading curve from the loading area over the same displacement range. The area between the curves is the energy lost in the cycle.',
  },
  {
    title: 'Specific energy dissipation',
    math: (
      <>
        SEA ={' '}
        <span className="fraction">
          <span>
            <var>E</var>
            <sub>dissipated</sub>
          </span>
          <span>
            <var>m</var>
            <sub>cartridge</sub>
          </span>
        </span>
      </>
    ),
    spoken: 'S E A equals dissipated energy divided by measured cartridge mass',
    text: 'Dividing by the measured cartridge mass in kilograms gives joules dissipated per kilogram. This lets us ask what each gram buys us. We still need to check peak force and rebound separately.',
  },
]

export function Research() {
  return (
    <>
      <Title label="Research" title="Does rib shape change the load at impact?">
        <p>
          We’re comparing three cartridges that fit the same space and use the same volume of material. The
          question is whether grading the ribs can lower peak transmitted acceleration at the same impact
          energy.
        </p>
      </Title>
      <section className="wrap research-models">
        <Specimens full />
        <p className="fine">
          Select any model to rotate it. Widths are projected rib widths in the CAD profile. All three
          specimens are 40 × 6 × 24 mm.
        </p>
      </section>
      <section className="pale">
        <div className="wrap two band">
          <div className="copy">
            <Kicker>Simulation result</Kicker>
            <h2>Five hundredths of a millimeter flipped the result.</h2>
            <p>At their drawn widths, P01 was about 3.5% less stiff than C03 in our model. Adding 0.05 mm to every P01 rib made it about 9.1% stiffer than C03. We’ll measure the printed ribs before we compare them.</p>
            <p>We modeled only the first 0.020 mm of motion. The results say nothing yet about which part absorbs more energy in a landing.</p>
            <div className="actions"><a className="btn primary" href={sitePath('/lab/')}>Try the simulation</a></div>
          </div>
          <div>
            <Kicker>Initial stiffness · N/mm</Kicker>
            <div className="stiff-chart">
              {[['C03', 'Uniform', 0.803], ['P01', '−0.05 mm', 0.682], ['P01', 'As drawn', 0.775], ['P01', '+0.05 mm', 0.876]].map(([id, label, n]) =>
                <div key={label}><div><strong>{id} · {label}</strong><span>{n}</span></div>
                  <div className="track"><i style={{width: (Number(n)*100) + '%',background:id==='C03'?'#22292b':'#df5526'}} /></div>
                </div>)}
            </div>
            <p className="fine">Linear model with rigid plates and an assumed 15 MPa modulus. Width offsets are hypothetical. The modified ribs also change the part’s mass.</p>
          </div>
        </div>
      </section>
      <section className="dark">
        <div className="wrap two band hypothesis">
          <div>
            <Kicker>Engineering hypothesis</Kicker>
            <h2>Will the thin end fold first?</h2>
          </div>
          <div className="copy">
            <p>
              We expect the thinner end of P01 to start bending under a smaller load. The thicker end could
              resist more as compression continues, spreading the stop over a longer time.
            </p>
            <p>
              The key comparison is P01 against C03. If P01 runs out of travel sooner or passes a higher peak
              acceleration to the fixture, grading the ribs may offer no benefit.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap band methodology">
        <div className="section-head">
          <div>
            <Kicker>Analysis</Kicker>
            <h2>What we’ll measure</h2>
          </div>
          <SectionLink href={sitePath('/research/prospectus/')}>Read the prospectus</SectionLink>
        </div>
        <p className="body-intro">
          We’ll start with slow compression to understand how the ribs deform. A separate impact test will
          measure what reaches the body of an inert test fixture.
        </p>
        <div className="equations">
          {metrics.map((m) => (
            <div className="equation" key={m.title}>
              <div className="math" role="math" aria-label={m.spoken}>
                {m.math}
              </div>
              <div>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="pale">
        <div className="wrap band two control-layout">
          <div>
            <Kicker>Experimental controls</Kicker>
            <h2>Keeping the comparison fair</h2>
            <p>
              The CAD files each contain approximately 867.84 mm³ of material. Even with matching models,
              printed parts can vary in mass and thickness. We’ll check both before testing.
            </p>
          </div>
          <div>
            <Disclosure title="Print and weigh independent samples" initial>
              <p>
                Use the same TPU 95A batch, orientation and printer settings. After pilot checks, prepare at
                least three independently printed specimens per geometry. Measure each one and check that the
                thinnest ribs are continuous.
              </p>
            </Disclosure>
            <Disclosure title="Control loading and rebound">
              <p>
                Keep the compression speed, alignment and travel limits consistent. Record loading and
                unloading separately. Check residual deformation after the same recovery time. Repeated cycles
                on one part don’t count as independent specimens.
              </p>
            </Disclosure>
            <Disclosure title="Match impact conditions">
              <p>
                Use supervised bench equipment with an inert fixture. Keep total moving mass, center of
                gravity, impact orientation, surface and release height the same. Randomize trial order.
                Compare a bare fixture, a rigid spacer, equal-mass foam and the selected cartridge. Adjust ballast to match the total moving mass. Replace permanently deformed samples.
              </p>
            </Disclosure>
            <Disclosure title="Check the instruments">
              <p>
                Calibrate the force, displacement and acceleration sensors. Keep sensor position and sample
                rate fixed within each comparison. Check for clipping, offsets and time alignment. Verify the
                witness separately against known travel and check whether its friction affects the result.
              </p>
            </Disclosure>
            <Disclosure title="Account for the whole assembly">
              <p>
                A pair of cartridges would weigh an estimated 2.08 g. That’s about 5.6% of the Fury’s
                reported 37 g mass without its battery. To find the actual percentage increase in takeoff
                mass, we’ll need to weigh the complete aircraft with its battery, first without protection
                and then with the entire assembly installed.
              </p>
            </Disclosure>
            <Disclosure title="Report uncertainty">
              <p>
                Show trial counts, individual values, means, standard deviations and instrument uncertainty.
                Flag failed trials with reasons. Compare peak transmitted acceleration alongside total
                installed mass, including the adapter, indicator, labels and fasteners.
              </p>
            </Disclosure>
          </div>
        </div>
      </section>
      <section className="wrap band two progress">
        <div>
          <Kicker>Validation status</Kicker>
          <h2>Where the work stands</h2>
        </div>
        <div className="copy">
          <h3>Available now</h3>
          <p>
            Three checked CAD profiles, a screw alignment gauge, a linear stiffness study and an Insight prototype that passed 15 automated checks. We still need printed masses and camera tests on our phones.
          </p>
          <h3>Next on the bench</h3>
          <p>
            We’re aiming for 20% lower peak acceleration than the bare fixture and a swap in under a minute. Both are goals. An equal-mass foam pad will show whether the extra design work pays off.
          </p>
          <SectionLink href={sitePath('/insight/')}>See how we’ll keep the test records</SectionLink>
        </div>
      </section>
      <section className="wrap band ruled references">
        <Kicker>Background</Kicker>
        <h2>Related work</h2>
        <p>
          These independent studies and existing products inform the comparison. Their findings apply to their
          own designs.
        </p>
        <Literature />
      </section>
    </>
  )
}

export function Prospectus() {
  return (
    <article className="wrap prospectus">
      <div className="paper-tools">
        <SectionLink href={sitePath('/research/')}>All research</SectionLink>
        <PrintButton />
      </div>
      <Kicker>Study proposal · December 2026</Kicker>
      <h1>Evaluating integrated passive protection and impact indication for small uncrewed aircraft</h1>
      <p className="fine">DropGuard · Research prospectus · Adapted from version 0.1</p>
      <p className="standfirst">This is a proposed study. It has no experimental results or peer review.</p>
      <h2>Abstract</h2>
      <p>
        Small aircraft have competing requirements for low mass and mechanical resilience. We propose a
        controlled comparison of impact response with and without a replaceable protective accessory. We will
        also evaluate a visible impact indicator and a companion maintenance record.
      </p>
      <h2>Motivation and questions</h2>
      <p>
        The central question is whether a useful trade-off exists between the mass of an accessory and the
        protection it provides in a defined landing condition. A second question is whether the combination of
        a physical indicator and a component history can make an incident easier to document.
      </p>
      <h2>Hypothesis</h2>
      <p>
        A passive structure may lower the peak response transmitted to the aircraft compared with an
        unprotected baseline. An indicator may help a pilot record an event consistently. Both claims remain
        open to a null or adverse result.
      </p>
      <h2>Proposed evaluation</h2>
      <p>
        In supervised, non-flight tests, compare an inert test fixture with and without protection. Control
        the moving mass and impact conditions. Measure peak response, rebound and the mass added by the
        complete assembly. Compare the indicator’s record against known travel and document both false and
        missed indications.
      </p>
      <h2>Analysis and reporting</h2>
      <p>
        Report trial counts, measurement uncertainty, variation between samples and baseline differences.
        Retain failed tests and negative results. Compare the proposed inspection workflow with recording an
        event without an indicator.
      </p>
      <h2>Limits of the study</h2>
      <p>
        Bench results may not transfer to a different aircraft, surface or impact angle. Tests cannot
        establish flight safety, product demand or commercial readiness. We still need to evaluate cost,
        usability and the value of combining existing approaches.
      </p>
      <h2>Model update</h2><p>Our linear calculation compares only the initial slope for three rib profiles. Its predictions need physical checks. <a href={sitePath('/lab/')}>Explore the model assumptions and sensitivity.</a></p><h2>Independent literature and alternatives</h2>
      <Literature />
    </article>
  )
}
