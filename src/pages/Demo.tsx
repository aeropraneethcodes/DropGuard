import { sitePath } from '../data'
import { useEffect, useState } from 'react'
import { SectionLink, Kicker } from '../ui'

const key = 'dg-insight-demo'
const samples = { 'DG-P01-DEMO01': 'Fury demo cartridge', 'DG-P01-DEMO02': 'Fury demo spare', 'DG-001': 'Training drone 01', 'DG-002': 'Research drone 02' }
type Sample = keyof typeof samples
type Entry = { asset: string; kind: string; notes: string; date: string; indicator?: string }
function codeOf(input: string): Sample | undefined {
  let value = input.trim().toUpperCase()
  try {
    value = (new URL(input).searchParams.get('asset') || '').toUpperCase()
  } catch {
    /* plain serial */
  }
  return Object.hasOwn(samples, value) ? (value as Sample) : undefined
}

// Preserve labels and locally stored entries from the original company site.
// No shared storage, application code or data connection with Insight v0.2.
export function Demo() {
  const [id, choose] = useState<Sample>('DG-001')
  const [code, write] = useState<string>('DG-001')
  const [message, status] = useState('')
  const [entries, update] = useState<Entry[]>([])
  const [clear, confirmClear] = useState(false)
  useEffect(() => {
    const asset = new URLSearchParams(location.search).get('asset')
    const serial = asset ? codeOf(asset) : undefined
    if (serial) {
      choose(serial)
      write(serial)
    }
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]')
      if (Array.isArray(saved))
        update(
          saved.filter(
            (r) =>
              r &&
              typeof r.asset === 'string' &&
              typeof r.kind === 'string' &&
              typeof r.date === 'string' &&
              typeof r.notes === 'string',
          ),
        )
    } catch {
      status('Stored records could not be read. This demo can still run in memory.')
    }
  }, [])
  function save(rows: Entry[], msg: string) {
    update(rows)
    confirmClear(false)
    try {
      localStorage.setItem(key, JSON.stringify(rows))
      status(msg)
    } catch {
      status('Browser storage unavailable. Changes will last until this page is closed.')
    }
  }
  const visible = entries.filter((e) => e.asset === samples[id])
  return (
    <section className="wrap band demo" id="app">
      <SectionLink href={sitePath('/insight/')}>Back to Insight</SectionLink>
      <div className="demo-intro">
        <div>
          <Kicker>Inspection exercise</Kicker>
          <h1>Sample equipment record</h1>
          <p>
            Imagine the left cartridge moved during a hard landing. Add a fictional note about what still needs inspection. Switch between DG-P01-DEMO01 and the spare DG-P01-DEMO02. The original DG-001 and DG-002 labels also work. This local practice log is separate from Insight.
          </p>
        </div>
        <a href={sitePath('/insight/sample/?asset=DG-001')} aria-label="Open the DG-001 QR sample">
          <img width="132" height="132" src={sitePath('/scan-label.svg')} alt="Original QR label for DG-001" />
        </a>
      </div>
      <form
        className="lookup"
        onSubmit={(e) => {
          e.preventDefault()
          const match = codeOf(code)
          if (match) {
            choose(match)
            write(match)
            confirmClear(false)
            status('Opened ' + match)
          } else status('Use DG-P01-DEMO01, DG-P01-DEMO02, DG-001 or DG-002.')
        }}
      >
        <label>
          Accessory ID or sample URL
          <input value={code} onChange={(e) => write(e.target.value)} maxLength={220} required />
        </label>
        <button className="btn outline">Find record</button>
      </form>
      <div className="feedback" role="status">
        {message}
      </div>
      <div className="two">
        <form
          className="entry"
          onSubmit={(e) => {
            e.preventDefault()
            const f = new FormData(e.currentTarget)
            const row = {
              asset: samples[id],
              kind: String(f.get('kind')),
              indicator: String(f.get('indicator')),
              notes: String(f.get('notes')).trim(),
              date: new Date().toLocaleString(),
            }
            save([...entries, row], 'Added a sample record for ' + id + '.')
            e.currentTarget.reset()
          }}
        >
          <h2>
            {samples[id]} · {id}
          </h2>
          <label>
            Record type
            <select name="kind">
              <option>Observed impact indication</option>
              <option>Inspection documented</option>
              <option>Accessory replacement</option>
            </select>
          </label>
          <label>
            Visible indicator state
            <select name="indicator">
              <option>Not checked</option>
              <option>No visible change</option>
              <option>Visible change observed</option>
              <option>Unclear</option>
            </select>
          </label>
          <label>
            Notes (optional)
            <input name="notes" maxLength={140} />
          </label>
          <button className="btn primary">Add record</button>
        </form>
        <section className="history">
          <h2>Equipment history ({visible.length})</h2>
          {!visible.length && <p>No sample records for this item.</p>}
          {visible
            .slice()
            .reverse()
            .map((e, i) => (
              <div className="entry-row" key={i}>
                <strong>{e.kind}</strong>
                <small>{e.date}</small>
                <p>{[e.indicator, e.notes].filter(Boolean).join(' · ')}</p>
              </div>
            ))}
          {visible.length > 0 &&
            (clear ? (
              <div>
                <p>Remove the demo entries for {id}?</p>
                <button className="btn outline" onClick={() => confirmClear(false)}>
                  Cancel
                </button>
                <button
                  className="btn outline"
                  onClick={() =>
                    save(
                      entries.filter((e) => e.asset !== samples[id]),
                      'Cleared ' + id + ' demo records.',
                    )
                  }
                >
                  Remove entries
                </button>
              </div>
            ) : (
              <button className="text-link" onClick={() => confirmClear(true)}>
                Clear this history
              </button>
            ))}
        </section>
      </div>
    </section>
  )
}
