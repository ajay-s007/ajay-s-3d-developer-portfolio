import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Scene() {
  const ref = useRef(null)
  useEffect(() => {
    let renderer
    try { renderer = new THREE.WebGLRenderer({ canvas: ref.current, alpha: true }) } catch { return }
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100)
    camera.position.z = 12
    const pos = new Float32Array(1500 * 3).map(() => (Math.random() - 0.5) * 30)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const dots = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xff1e50, size: 0.07 }))
    const shape = new THREE.Mesh(new THREE.IcosahedronGeometry(4, 1),
      new THREE.MeshBasicMaterial({ color: 0xff1e50, wireframe: true, transparent: true, opacity: 0.18 }))
    scene.add(dots, shape)
    const resize = () => {
      renderer.setSize(innerWidth, innerHeight, false)
      camera.aspect = innerWidth / innerHeight
      camera.updateProjectionMatrix()
    }
    resize()
    addEventListener('resize', resize)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setAnimationLoop((t) => {
      if (!still) {
        dots.rotation.y = t * 0.00003 + scrollY * 0.0003
        shape.rotation.set(t * 0.0001, t * 0.00015 + scrollY * 0.001, 0)
      }
      renderer.render(scene, camera)
    })
    return () => { renderer.setAnimationLoop(null); removeEventListener('resize', resize); renderer.dispose() }
  }, [])
  return <canvas ref={ref} className="fixed inset-0 -z-10 h-full w-full" />
}
