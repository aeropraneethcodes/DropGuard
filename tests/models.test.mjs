import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { parseSTL, drawMesh } from '../src/mesh.ts'
import { specimens } from '../src/data.ts'

for (const { id } of specimens) {
  const file = '/models/DG-' + id + '.stl'
  const src = readFileSync('public' + file, 'utf8')
  const faces = parseSTL(src)
  test(id + ' matches the source mesh, envelope, material volume and mass estimate', () => {
    assert.equal(readFileSync('docs' + file, 'utf8'), src)
    const edges = new Map()
    let volume = 0
    for (const face of faces) {
      const [[a, b, c], [d, e, f], [g, h, i]] = face
      volume += (a * (e * i - f * h) + b * (f * g - d * i) + c * (d * h - e * g)) / 6
      for (let j = 0; j < 3; j++) {
        const from = face[j].join(','),
          to = face[(j + 1) % 3].join(',')
        const key = from + '>' + to
        assert.ok(!edges.has(key))
        edges.set(key, to + '>' + from)
      }
    }
    for (const reverse of edges.values()) assert.ok(edges.has(reverse))
    const spans = [0, 1, 2].map((axis) => {
      const values = faces.flat().map((p) => p[axis])
      return Math.max(...values) - Math.min(...values)
    })
    assert.deepEqual(spans, [40, 24, 6])
    assert.equal(volume.toFixed(2), '867.84')
    assert.equal(((volume / 1000) * 1.2).toFixed(2), '1.04')
  })
  test(id + ' stays visible in the 3D viewer at normal and steep angles', () => {
    const width = 200,
      height = 128
    let image
    const context = {
      createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
      putImageData: (frame) => {
        image = frame.data
      },
    }
    for (const yaw of [0, -0.57, 1.1, Math.PI / 2, 3.2, 4.85]) {
      for (const tilt of [-1.55, -1.06, 0, 0.31, 1.06, 1.55]) {
        drawMesh({ width, height, getContext: () => context }, faces, { yaw, tilt })
        let count = 0
        for (let i = 0; i < width * height; i++)
          if (image[4 * i + 3]) {
            count++
            assert.ok(
              i % width > 1 && i % width < width - 2 && i >= 2 * width && i < (height - 2) * width,
              'clipped frame',
            )
          }
        assert.ok(count > 100, 'empty frame')
      }
    }
  })
}
test('Malformed meshes trigger the viewer fallback', () => {
  for (const s of ['<html>Not found</html>', 'vertex 2 0 1', 'vertex bad 1 2'])
    assert.throws(() => parseSTL(s))
})
