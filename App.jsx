import { useEffect, useState } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import Scene from './Scene.jsx'
import { EMAIL, GITHUB, LINKEDIN, PROJECTS, STACK } from './data.js'

const Section = ({ id, title, children }) => (
  <motion.section id={id} className="mx-auto max-w-5xl px-5 py-20"
    initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
    <h2 className="mb-10 text-center text-4xl font-extrabold">{title}</h2>
    {children}
  </motion.section>
)

export default function App() {
  const [n, setN] = useState(0)
  const [photo, setPhoto] = useState(true)
  useEffect(() => {
    if (n >= 100) return
    const t = setTimeout(() => setN(n + 2), 25)
    return () => clearTimeout(t)
  }, [n])

  const send = (e) => {
    e.preventDefault()
    const f = new FormData(e.target)
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Hello from ' + f.get('name'))}&body=${encodeURIComponent(f.get('msg'))}`
  }
  const field = 'w-full rounded-lg border border-white/15 bg-black/50 p-3 outline-none focus:border-rose-500'

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {n < 100 && (
          <motion.div key="load" exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-black">
            <span className="text-7xl font-extrabold text-rose-500">{n}</span>
          </motion.div>
        )}
      </AnimatePresence>
      <Scene />
      <nav className="sticky top-0 z-20 flex justify-between gap-3 bg-black/60 px-5 py-3 text-sm backdrop-blur">
        <a href="#top" className="font-extrabold">AJAY S</a>
        <div className="flex gap-4">
          {['projects', 'about', 'contact'].map((x) => <a key={x} href={'#' + x} className="capitalize hover:text-rose-400">{x}</a>)}
        </div>
      </nav>

      <header id="top" className="mx-auto grid min-h-[85vh] max-w-5xl items-center gap-10 px-5 md:grid-cols-2">
        <div>
          <h1 className="text-7xl font-extrabold md:text-8xl">Ajay S</h1>
          <p className="mt-4 text-xl text-rose-400">Aspiring full-stack developer</p>
          <p className="mt-2 text-white/70">I build for the web and I’m curious about AI.</p>
          <a href="#projects" className="glow mt-8 inline-block rounded-full bg-rose-600 px-7 py-3 font-medium">See my projects</a>
        </div>
        <motion.div whileHover={{ rotateY: 12, rotateX: -8 }} style={{ transformPerspective: 800 }}
          className="glass glow mx-auto grid aspect-[3/4] w-64 place-items-center overflow-hidden">
          {photo
            ? <img src="/photo.jpg" alt="Ajay S" onError={() => setPhoto(false)} className="h-full w-full object-cover" />
            : <span className="text-7xl font-extrabold text-rose-500">AS</span>}
        </motion.div>
      </header>

      <Section id="projects" title="Projects">
        <div className="grid gap-5 md:grid-cols-3">
          {PROJECTS.map((p) => (
            <motion.article key={p.name} whileHover={{ y: -8, rotateX: 8 }} style={{ transformPerspective: 700 }} className="glass p-6">
              <h3 className="text-2xl font-extrabold">{p.name}</h3>
              <p className="mt-3 text-white/70">{p.text}</p>
              {p.link && <a href={p.link} className="mt-4 inline-block text-rose-400">Open project</a>}
            </motion.article>
          ))}
        </div>
      </Section>

      <Section id="about" title="About me">
        <div className="glass p-6 text-lg text-white/80">
          I’m a 2nd-year B.E. Computer Science and Engineering student at Mahendra College of Engineering, Salem (2025–2029), working towards becoming a full-stack developer.
        </div>
        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {STACK.map((s) => <li key={s} className="glass px-4 py-2">{s}</li>)}
        </ul>
      </Section>

      <Section id="contact" title="Contact">
        <form onSubmit={send} className="glass mx-auto max-w-lg space-y-3 p-6">
          <input name="name" required placeholder="Your name" className={field} />
          <textarea name="msg" required rows="4" placeholder="Your message" className={field} />
          <button disabled={!EMAIL} className="w-full rounded-lg bg-rose-600 p-3 font-medium disabled:opacity-50">
            {EMAIL ? 'Open email app' : 'Email not added yet'}
          </button>
        </form>
        <div className="mt-6 flex justify-center gap-6 text-rose-400">
          {GITHUB && <a href={GITHUB}>GitHub</a>}
          {LINKEDIN && <a href={LINKEDIN}>LinkedIn</a>}
        </div>
      </Section>
    </MotionConfig>
  )
}
