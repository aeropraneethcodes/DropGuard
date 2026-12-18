import { sitePath } from '../data'
import { useState } from 'react'
import { Title, Modal, Picture, Kicker, Disclosure, SectionLink, Icon } from '../ui'

const steps = [
  [
    'scan',
    'Scan the label',
    'Use the camera on a supported browser, choose a QR image or enter the serial number. The code identifies a part in the local registry.',
  ],
  [
    'component',
    'Identify the cartridge',
    'Check the serial number, rib geometry and aircraft before adding a record. A spare component has its own history.',
  ],
  [
    'event',
    'Document the impact',
    'Record what happened and when. Attach a photo or enter a witness reading if available. Leave unknown measurements blank.',
  ],
  [
    'inspect',
    'Record an inspection',
    'A person checks the part, records observations and selects a follow-up. Photos document what was seen.',
  ],
  [
    'replace',
    'Track replacement',
    'Select the replacement serial number. The old cartridge keeps its history, and later events can be linked to the new one.',
  ],
] as const
export function Insight() {
  const [index, setIndex] = useState(1)
  const [zoom, expand] = useState(false)
  const step = steps[index]
  return (
    <>
      <Title label="DropGuard Insight" title="A record for each cartridge.">
        <p>
          After a hard landing, the next person handling the drone needs to know which part took the impact.
          Insight connects a QR label to the inspection and maintenance history of that specific cartridge.
        </p>
              <div className="actions"><a href={sitePath('/insight/sample/?asset=DG-P01-DEMO01')} className="btn outline">Try a sample record</a></div>
      </Title>
      <section className="wrap workflow" aria-label="Explore the application workflow">
        <div className="workflow-buttons" role="group" aria-label="Inspection workflow">
          {steps.map(([key, title, copy], i) => (
            <button
              key={key}
              aria-pressed={index === i}
              aria-controls="screenshot"
              onClick={() => setIndex(i)}
            >
              <span>{title}</span>
              <Icon name={index === i ? 'check' : 'plus'} size={18} />
              {index === i ? <span className="step-description">{copy}</span> : null}
            </button>
          ))}
        </div>
        <figure className="workflow-shot" id="screenshot">
          <button
            type="button"
            className="enlarge"
            onClick={() => expand(true)}
            aria-label="Enlarge screenshot"
            aria-haspopup="dialog"
          >
            <Picture
              key={step[0]}
              name={'insight-' + step[0]}
              alt={'Insight v0.2 demonstration workspace. ' + step[1] + '.'}
              priority
            />
            <span>
              <Icon name="expand" size={20} />
            </span>
          </button>
          <figcaption aria-live="polite">
            <span>{step[1]}</span>Insight v0.2 · Sample records
          </figcaption>
        </figure>
      </section>
      {zoom && (
        <Modal
          title={step[1] + ' · Insight v0.2 demo'}
          onClose={() => expand(false)}
          className="screen-dialog"
        >
          <div
            className="zoom-scroll"
            tabIndex={0}
            role="region"
            aria-label="Enlarged screenshot"
            onLoadCapture={(e) => {
              const node = e.currentTarget
              node.scrollLeft = (node.scrollWidth - node.clientWidth) / 2
            }}
          >
            <Picture name={'insight-' + step[0]} alt={step[2]} priority />
          </div>
          <p>{step[2]}</p>
        </Modal>
      )}
      <section className="dark">
        <div className="wrap two band app-info">
          <div>
            <Kicker>Human review</Kicker>
            <h2>An observation still needs a person.</h2>
          </div>
          <div className="copy">
            <p>
              Insight records what an operator enters. It doesn’t diagnose damage from a photo, measure a
              crash by scanning the label or determine whether the aircraft is safe to fly.
            </p>
            <p>A record marked “No visible issue” only describes what the inspector could see.</p>
          </div>
        </div>
      </section>
      <section className="wrap two band file-access">
        <div className="copy">
          <Kicker>Data and maintenance</Kicker>
          <h2>Where the records live</h2>
          <p>
            The prototype stores data in the browser on the device you use. If a teammate needs a copy, export
            the history before handing off the aircraft.
          </p>
        </div>
        <div>
          <Disclosure title="Local storage and backups" initial>
            <p>
              Insight uses IndexedDB, a database built into the browser. Demo data stays separate from real
              records. There’s no automatic cloud sync. Clearing site data can erase local records, so use the
              JSON backup and restore tools.
            </p>
          </Disclosure>
          <Disclosure title="Research CSV imports">
            <p>
              Import time and three-axis acceleration, or load force and displacement readings from separate
              loading and unloading files. Check units, sensor calibration and sampling before interpreting
              the measurements.
            </p>
          </Disclosure>
          <Disclosure title="Maintenance exports">
            <p>
              Filter records by aircraft or component, export a CSV event history or print an inspection
              record. A replacement keeps the retired part’s previous events intact.
            </p>
          </Disclosure>
        </div>
      </section>
      <section className="wrap ruled sample-cta">
        <div>
          <h3>What will the next pilot read?</h3>
          <p>
            Open the sample, record a simulated landing and leave a note for the next person. The website demo runs separately from the full Insight app.
          </p>
        </div>
        <SectionLink href={sitePath('/insight/sample/?asset=DG-P01-DEMO01')}>Open sample record</SectionLink>
      </section>
    </>
  )
}
