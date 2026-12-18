import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Modal, Picture } from './ui'
import { sitePath, specimens, type SpecimenId } from './data'
import { parseSTL, drawMesh, type View, type Triangle } from './mesh'

const start = { yaw: -0.57, tilt: 0.31 }
const clamp = (n: number) => Math.max(-1.55, Math.min(1.55, n))
export function ModelDialog({ initial, onClose }: { initial: SpecimenId; onClose: () => void }) {
  const [id, select] = useState(initial)
  const [view, rotate] = useState<View>(start)
  const [mesh, setMesh] = useState<Triangle[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, retry] = useState(0)
  const canvas = useRef<HTMLCanvasElement>(null)
  const drag = useRef<{ x: number; y: number; from: View } | null>(null)
  const selected = specimens.find((s) => s.id === id)!
  useEffect(() => {
    const controller = new AbortController()
    setMesh(null)
    setFailed(false)
    fetch(sitePath('/models/DG-') + id + '.stl', { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error()
        return r.text()
      })
      .then(parseSTL)
      .then((m) => {
        if (!controller.signal.aborted) setMesh(m)
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true)
      })
    return () => controller.abort()
  }, [id, attempt])
  useEffect(() => {
    if (!mesh || !canvas.current || failed) return
    const frame = requestAnimationFrame(() => {
      try {
        if (canvas.current) drawMesh(canvas.current, mesh, view)
      } catch {
        setFailed(true)
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [mesh, view, failed])
  function key(e: KeyboardEvent) {
    const axes: Record<string, number[]> = {
      ArrowLeft: [-0.18, 0],
      ArrowRight: [0.18, 0],
      ArrowUp: [0, 0.15],
      ArrowDown: [0, -0.15],
    }
    if (e.key === 'Home') {
      e.preventDefault()
      rotate(start)
      return
    }
    if (!axes[e.key]) return
    e.preventDefault()
    const [dx, dy] = axes[e.key]
    rotate({ yaw: view.yaw + dx, tilt: clamp(view.tilt + dy) })
  }
  return (
    <Modal title="Cartridge models" onClose={onClose} className="viewer">
      <div className="model-options">
        <div className="segmented" role="group" aria-label="Specimen">
          {specimens.map((s) => (
            <button key={s.id} aria-pressed={s.id === id} onClick={() => select(s.id)}>
              {s.id}
            </button>
          ))}
        </div>
        <span aria-live="polite">{selected.name}</span>
      </div>
      <div className="viewer-stage">
        {failed ? (
          <>
            <Picture name={id} alt={selected.name} />
            <p role="alert">
              3D model unavailable.{' '}
              <button className="text-link" onClick={() => retry(attempt + 1)}>
                Try again
              </button>
            </p>
          </>
        ) : (
          <>
            {!mesh && <p role="status">Loading {id} geometry…</p>}
            <canvas
              ref={canvas}
              width="1200"
              height="768"
              tabIndex={0}
              aria-label={id + ' model. Drag or use arrow keys to rotate. Home resets the view.'}
              onKeyDown={key}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId)
                drag.current = { x: e.clientX, y: e.clientY, from: view }
              }}
              onPointerMove={(e) => {
                const d = drag.current
                if (!d || !e.currentTarget.hasPointerCapture(e.pointerId)) return
                rotate({
                  yaw: d.from.yaw + (e.clientX - d.x) * 0.013,
                  tilt: clamp(d.from.tilt + (e.clientY - d.y) * 0.012),
                })
              }}
              onLostPointerCapture={() => {
                drag.current = null
              }}
            />
          </>
        )}
      </div>
      <div className="viewer-foot">
        <span>Drag or use arrow keys to rotate</span>
        <div>
          <button onClick={() => rotate({ yaw: 0, tilt: 0 })}>Front</button>
          <button onClick={() => rotate({ yaw: Math.PI / 2, tilt: 0 })}>Side</button>
          <button onClick={() => rotate(start)}>Reset view</button>
        </div>
      </div>
      <p className="fine">
        CAD dimensions · 40 × 6 × 24 mm. Projected rib width · {selected.width.toLowerCase()}.
      </p>
    </Modal>
  )
}
