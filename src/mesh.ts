// The source meshes are tiny (84 or 156 facets). Draw them on demand in a
// 2D canvas with a software depth buffer, including on devices without WebGL.
type Point = [number, number, number]
export type Triangle = [Point, Point, Point]
export type View = { yaw: number; tilt: number }

export function parseSTL(ascii: string): Triangle[] {
  const vertices: Point[] = []
  for (const match of ascii.matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)) {
    const [, x, y, z] = match.map(Number)
    if (![x, y, z].every(Number.isFinite)) throw Error('Invalid vertex')
    // The file is flat on the print bed. Stand the 24 mm compression axis upright.
    vertices.push([x - 20, y - 12, z - 3])
  }
  if (!vertices.length || vertices.length % 3) throw Error('Incomplete mesh')
  const result: Triangle[] = []
  for (let i = 0; i < vertices.length; i += 3) result.push([vertices[i], vertices[i + 1], vertices[i + 2]])
  return result
}

export function drawMesh(canvas: HTMLCanvasElement, triangles: Triangle[], { yaw, tilt }: View) {
  const context = canvas.getContext('2d')
  if (!context) throw Error('Missing canvas')
  const width = canvas.width,
    height = canvas.height
  const ca = Math.cos(yaw),
    sa = Math.sin(yaw),
    cb = Math.cos(tilt),
    sb = Math.sin(tilt)
  // Fit the rotated 40 × 24 × 6 mm envelope with clearance on all sides.
  // Tilt mixes the depth of the yawed model into the projected height.
  const xSpan = 40 * Math.abs(ca) + 6 * Math.abs(sa)
  const ySpan = 24 * Math.abs(cb) + Math.abs(sb) * (40 * Math.abs(sa) + 6 * Math.abs(ca))
  const scale = Math.min(width / 50, height / 33, width / (xSpan * 1.1), height / (ySpan * 1.16))
  const project = ([x, y, z]: Point): Point => {
    const rotZ = -sa * x + ca * z
    return [
      width / 2 + scale * (ca * x + sa * z),
      height / 2 - scale * (cb * y - sb * rotZ),
      scale * (sb * y + cb * rotZ),
    ]
  }
  const frame = context.createImageData(width, height)
  const depth = new Float32Array(width * height).fill(-Infinity)
  for (const triangle of triangles) {
    const [[ax, ay, az], [bx, by, bz], [cx, cy, cz]] = triangle.map(project)
    const ux = bx - ax,
      uy = by - ay,
      uz = bz - az,
      vx = cx - ax,
      vy = cy - ay,
      vz = cz - az
    const det = ux * vy - uy * vx
    if (det >= -1e-7) continue
    const nx = uy * vz - uz * vy,
      ny = uz * vx - ux * vz
    const light = (nx * 0.23 + ny * 0.79 - det * 0.55) / Math.hypot(nx, ny, det)
    const shade = 0.7 + 0.42 * light
    const red = 252 * shade,
      green = 87 * shade + Math.max(0, light) * 24,
      blue = 33 * shade + Math.max(0, light) * 18
    const x0 = Math.max(0, Math.floor(Math.min(ax, bx, cx))),
      x1 = Math.min(width - 1, Math.ceil(Math.max(ax, bx, cx)))
    const y0 = Math.max(0, Math.floor(Math.min(ay, by, cy))),
      y1 = Math.min(height - 1, Math.ceil(Math.max(ay, by, cy)))
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const s = ((x - ax) * vy - (y - ay) * vx) / det
        const t = (ux * (y - ay) - uy * (x - ax)) / det
        if (s < -1e-5 || t < -1e-5 || s + t > 1.00001) continue
        const z = az + s * uz + t * vz,
          i = y * width + x
        if (z <= depth[i]) continue
        depth[i] = z
        const k = i * 4
        frame.data[k] = red
        frame.data[k + 1] = green
        frame.data[k + 2] = blue
        frame.data[k + 3] = 255
      }
    }
  }
  context.putImageData(frame, 0, 0)
}
