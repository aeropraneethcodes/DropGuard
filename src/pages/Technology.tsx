import { sitePath } from '../data'
import { useState } from 'react'
import { Hardware } from '../Hardware'
import { Kicker, Picture, Title, SectionLink } from '../ui'

const states = [
  [
    'Before contact',
    'A sliding rod rests on the lower plate. A friction ring sits against a fixed guide near the mount.',
  ],
  [
    'Compression',
    'As the lower plate moves up, the guide holds the ring in place while the rod slides through it.',
  ],
  [
    'After release',
    'If the ring stays where the guide pushed it, the gap left above it could show the maximum travel. Slippage and permanent deformation would affect that reading.',
  ],
]

function Witness() {
  const [step, change] = useState(0)
  const shift = step === 1 ? 55 : 0
  const ring = step === 2 ? 55 : 0
  return (
    <section className="dark">
      <div className="wrap two band witness">
        <div className="copy">
          <Kicker>DropGuard Witness</Kicker>
          <h2>Could a landing leave a readable mark?</h2>
          <p>
            A cartridge can rebound before anyone sees how far it moved. We’re exploring a mechanical
            indicator that could hold that information without a battery.
          </p>
          <div className="steps" role="group" aria-label="Witness sequence">
            {states.map(([label], i) => (
              <button key={label} onClick={() => change(i)} aria-pressed={step === i}>
                {label}
              </button>
            ))}
          </div>
          <p className="explanation" aria-live="polite">
            {states[step][1]}
          </p>
        </div>
        <figure className="witness-diagram" data-reveal="">
          <svg
            role="img"
            viewBox="0 0 530 333"
            aria-label={'Proposed sliding rod and ring during ' + states[step][0].toLowerCase()}
          >
            <g fill="none" stroke="#667072" strokeWidth=".8" strokeDasharray="4 5">
              <path d="M34 84H338M34 279H346M307 16V305M56 56V302" />
            </g>
            <g fill="#495254" stroke="#c5cdcb">
              <rect x="52" y="78" width="280" height="16" rx="2" />
              <rect x="273" y="94" width="20" height="36" />
              <rect x="273" y="121" width="60" height="13" rx="1" />
            </g>
            <g className="diagram-move" style={{ transform: 'translateY(' + -shift + 'px)' }}>
              <rect x="303" y="68" width="8" height="207" rx="1" fill="#a3adaa" stroke="#F5F4EF" />
              <rect x="291" y="263" width="32" height="11" rx="2" fill="#7d8685" />
              <path d="M55 276H331" stroke="#f27241" strokeWidth="9" />
            </g>
            <g
              className="diagram-move"
              style={{ transform: 'translateY(' + ring + 'px)' }}
              fill="#f27540"
              stroke="#ff9f6a"
            >
              <rect x="295" y="135" width="24" height="9" rx="4" />
            </g>
            <g stroke="#f27241" fill="none" strokeWidth="8" strokeLinejoin="round">
              <path d="M55 98H263" />
              {[95, 156, 217].map((x) => (
                <polyline
                  key={x}
                  points={[
                    [x, 100],
                    [x + 14 + shift * 0.15, 143 - shift * 0.25],
                    [x - 15 - shift * 0.22, 186 - shift * 0.5],
                    [x + 14 + shift * 0.15, 229 - shift * 0.75],
                    [x, 273 - shift],
                  ]
                    .map((a) => a.join(','))
                    .join(' ')}
                />
              ))}
            </g>
            <g fill="none" stroke="#adb5b3" strokeWidth="1">
              <path d="M335 87h47M335 127h47" />
              <path d={'M321 ' + (139 + ring) + ' L356 171H382'} />
              <path d={'M310 ' + (237 - shift * 0.65) + ' L365 237h17'} />
            </g>
            <g fill="currentColor" fontSize="15">
              <text x="393" y="92">
                Mount rail
              </text>
              <text x="393" y="132">
                Fixed guide
              </text>
              <text x="393" y="176">
                Friction ring
              </text>
              <text x="393" y="242">
                Sliding rod
              </text>
            </g>
            {step === 2 && (
              <path d="M331 136h9m-5 0v51m-4 0h9" fill="none" stroke="#F98352" strokeWidth="2" />
            )}
          </svg>
          <figcaption>Mechanical concept · Motion is illustrative and uncalibrated.</figcaption>
        </figure>
      </div>
    </section>
  )
}

export function Technology() {
  return (
    <>
      <Title
        label="Technology"
        title={
          <>
            What sits beneath
            <br />
            the aircraft?
          </>
        }
      >
        <p>
          Our design separates the part that attaches to the drone from the part intended to deform. That lets
          us study a new cartridge without redesigning the whole mount.
        </p>
      </Title>
      <section className="wrap two system ruled">
        <Hardware exploded annotate />
        <div className="copy technical-copy">
          <h2>Cartridge and mount</h2>
          <h3>DropGuard Mount</h3>
          <p>
            The proposed rail would attach to an aircraft-specific adapter under the body. It needs to hold
            the cartridge at its upper plate and allow that plate to be released for replacement. We still
            need to verify the latch, screw alignment and load path.
          </p>
          <h3>DropGuard Core</h3>
          <p>
            The ground pushes up on the lower plate. The ribs between the plates are intended to bend as the
            cartridge shortens. If the plates meet too early, the load can spike. Our tests will look for that
            limit.
          </p>
          <small>
            The orange part follows the P01 CAD file. The graphite rail and fasteners illustrate a proposed
            interface.
          </small>
        </div>
      </section>
      <section className="pale">
        <div className="wrap band">
          <Kicker>Reference aircraft</Kicker>
          <h2>Fitting the Sky Viper Fury 01943</h2>
          <div className="aircraft-study two">
            <div className="photo-pair" data-reveal="">
              <figure>
                <Picture
                  name="underside"
                  alt="Upside-down Sky Viper Fury with a small round optical sensor near the red lens."
                />
                <figcaption>Underside · Optical sensor</figcaption>
              </figure>
              <figure>
                <Picture
                  name="measuring"
                  alt="Ruler held along the airframe to check body dimensions and the area around the optical sensor."
                />
                <figcaption>Body measurement</figcaption>
              </figure>
            </div>
            <div className="copy">
              <h3>The sensor needs a clear view.</h3>
              <p>
                The round lens next to the red panel faces the ground. The proposed pair of cartridges sits to
                either side of the centerline. We have to check the entire field of view, including when the
                ribs bend outward.
              </p>
              <p>
                The 24 mm sample would extend about 4 mm below the Fury’s feet if it sat directly against the body at the measured 20 mm clearance. The mount, the drone’s weight and tilt will change how much room it has to compress. Our gauge only checks screw positions.
              </p>
            </div>
          </div>
          <div className="spec-list">
            <table>
              <caption>Prototype specifications</caption>
              <thead>
                <tr>
                  <th scope="col">Parameter</th>
                  <th scope="col">Value</th>
                  <th scope="col">Basis</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Screw centers</th>
                  <td>40 × 35 mm</td>
                  <td>Measured on the body, lengthwise × across</td>
                </tr>
                <tr>
                  <th scope="row">Cartridge envelope</th>
                  <td>40 × 6 × 24 mm</td>
                  <td>CAD dimensions, 24 mm along compression</td>
                </tr>
                <tr>
                  <th scope="row">Material</th>
                  <td>TPU 95A</td>
                  <td>Proposed flexible thermoplastic polyurethane</td>
                </tr>
                <tr>
                  <th scope="row">Single cartridge</th>
                  <td>1.04 g</td>
                  <td>Estimated at a density of 1.20 g/cm³</td>
                </tr>
                <tr>
                  <th scope="row">Two cartridges</th>
                  <td>2.08 g</td>
                  <td>Estimate before mount, fasteners, indicator and labels</td>
                </tr>
              </tbody>
            </table>
            <p className="fine">
              These are bench specimens. Aircraft compatibility and flight performance have yet to be
              verified.
            </p>
          </div>
        </div>
      </section>
      <Witness />
      <section className="wrap band two handoff">
        <div className="copy">
          <Kicker>Bench instruments</Kicker>
          <h2>Measuring the impact</h2>
          <p>
            Witness would preserve a displacement mark. To measure force or acceleration over time, we plan to
            use external instruments on a test fixture. They’ll let us compare the cartridge with foam and a bare fixture.
          </p>
          <SectionLink href={sitePath('/research/')}>See the measurement plan</SectionLink>
        </div>
        <div className="copy">
          <Kicker>DropGuard Insight</Kicker>
          <h2>Keeping a record</h2>
          <p>
            Each QR label identifies a cartridge by serial number. A person can enter a witness reading,
            attach observations and record a replacement. The label carries an identifier, while the records
            stay in the browser.
          </p>
          <SectionLink href={sitePath('/insight/')}>Follow the inspection workflow</SectionLink>
        </div>
      </section>
    </>
  )
}
