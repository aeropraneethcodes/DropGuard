import { useState } from 'react'
import { Icon, Picture } from './ui'
import { specimens, type SpecimenId } from './data'
import { ModelDialog } from './ModelDialog'

export function Hardware({ exploded = false, annotate = false }: { exploded?: boolean; annotate?: boolean }) {
  const [separate, setSeparate] = useState(exploded)
  return (
    <figure className={'hardware' + (annotate ? ' annotated' : '')}>
      <div className="drawing">
        <i />
        <i />
        <i />
        <i />
        <div className="render-box">
          <Picture
            key={String(separate)}
            name={separate ? 'separated' : 'assembly'}
            alt={
              'Orange P01 folded cartridge ' +
              (separate ? 'separated from' : 'beneath') +
              ' an illustrative graphite mounting rail.'
            }
            priority={!annotate}
            sizes="(max-width: 760px) 110vw, (max-width: 1560px) 55vw, 848px"
          />
          {annotate && (
            <div className={'leaders ' + (separate ? 'apart' : '')} aria-hidden="true">
              <div className="lead mount-lead">Mount</div>
              <div className="lead core-lead">Core</div>
            </div>
          )}
        </div>
      </div>
      <figcaption>
        <span className="fig-marker">
          <Icon name="cube" size={17} /> <span>DG-P01</span>
          <span className="sep">/</span> CAD concept
        </span>
        <button
          type="button"
          className="action"
          data-expanded={separate}
          onClick={() => setSeparate(!separate)}
        >
          <Icon name="layers" size={17} />
          {separate ? 'Assembled view' : 'Exploded view'}
        </button>
        <span aria-live="polite" className="sr">
          {separate ? 'Mount separated from cartridge' : 'Mount shown on cartridge'}
        </span>
      </figcaption>
    </figure>
  )
}

export function Specimens({ full = false }: { full?: boolean }) {
  const [show, open] = useState<SpecimenId | null>(null)
  return (
    <>
      <div className={'specimens' + (full ? ' long' : '')}>
        {specimens.map((item) => (
          <div className="specimen" key={item.id}>
            <button
              className="inspect"
              aria-haspopup="dialog"
              aria-label={'Inspect ' + item.id + ' in 3D'}
              onClick={() => open(item.id)}
            >
              <span className="spec-id">{item.id}</span>
              <Picture name={item.id} alt={item.name} sizes="(max-width: 680px) 91vw, 32vw" priority={full} />
              <span className="view-icon">
                <Icon name="cube" size={17} />
                3D
              </span>
            </button>
            <h3>{item.name}</h3>
            {full && (
              <>
                <span className="micro">{item.width}</span>
                <p>{item.copy}</p>
              </>
            )}
          </div>
        ))}
      </div>
      {show && <ModelDialog initial={show} onClose={() => open(null)} />}
    </>
  )
}
