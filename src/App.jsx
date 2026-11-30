import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Atom, Award, BriefcaseBusiness, Check, ChevronRight, Code2, Download, ExternalLink, Github, GraduationCap, Instagram, Layers3, Mail, Menu, MessageCircle, Moon, Rocket, Send, Sparkles, Sun, X } from 'lucide-react'

const roles = ['Junior Developer', 'Tech Enthusiast', 'Creative Problem Solver']
const tabs = [{ id: 'Projects', label: 'Proyek' }, { id: 'Certificates', label: 'Sertifikat' }, { id: 'Tech Stack', label: 'Teknologi' }]
const projects = [
  { title: 'Pencegahan dan Penanganan Kekerasan di Perguruan Tinggi', kind: 'Sistem Penanganan Cepat', image: 'images/fast-response-app.svg', description: 'Konsep aplikasi untuk mendukung pencegahan, pelaporan, dan penanganan awal kekerasan di lingkungan perguruan tinggi.', tags: ['Kampus Berdampak', 'Sistem Informasi'], link: '#kontak' },
  { title: 'Sistem Monitoring Presensi Siswa Berbasis Web Responsif', kind: 'Notifikasi WhatsApp Real-Time', image: 'images/presensi-monitoring.svg', description: 'Konsep sistem responsif untuk memantau presensi siswa dan mengirim notifikasi WhatsApp secara real-time. Studi kasus: Sekolah Menengah Kejuruan.', tags: ['Web Responsif', 'Monitoring', 'WhatsApp'], link: '#kontak' },
]
const certificates = [
  { title: 'Panitia Kuliah Umum: IoT — Challenge, Careers, and Modern Impact', issuer: 'Universitas Teknologi Digital Indonesia · 20 Desember 2024', image: `${import.meta.env.BASE_URL}images/sertifikat-kuliah-umum-iot.png` },
  { title: 'Ketua Panitia Latihan Kader ke-XXI', issuer: 'HIMA Forka · Sertifikat Penghargaan', image: `${import.meta.env.BASE_URL}images/sertifikat-penghargaan-latihan-kader.png` },
]
const technologies = [
  { name: 'React', type: 'Frontend', icon: '⚛' }, { name: 'JavaScript', type: 'Language', icon: 'JS' }, { name: 'Tailwind CSS', type: 'Styling', icon: '✳' }, { name: 'Framer Motion', type: 'Animation', icon: '◈' }, { name: 'Git & GitHub', type: 'Collaboration', icon: '⌘' }, { name: 'Figma', type: 'Design', icon: '◉' },
]
const education = [
  { date: '2024 — Sekarang', title: 'Informatika', place: 'Universitas Teknologi Digital Indonesia', icon: GraduationCap },
  { date: '2021 — 2024', title: 'SMA Negeri 1 Malinau', place: 'Sekolah Menengah Atas', icon: Layers3 },
]
const experience = [
  { date: '2025 — 2026', title: 'Anggota Internal', place: 'Himpunan Mahasiswa Informatika · UTDI', icon: Sparkles },
]

function Reveal({ children, className = '', delay = 0, id }) {
  return <motion.div id={id} className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}
function SectionTitle({ eyebrow, title, note }) {
  return <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mono mb-3 text-[10px] uppercase tracking-[.28em] text-blue-300">{eyebrow}</p><h2 className="text-3xl font-extrabold tracking-[-.05em] text-white sm:text-4xl">{title}</h2></div>{note && <p className="max-w-sm text-sm leading-6 text-slate-400">{note}</p>}</div>
}
function App() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [tab, setTab] = useState('Projects')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [starsCollected, setStarsCollected] = useState(0)
  const [activeSection, setActiveSection] = useState('home')
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark')
  const { scrollYProgress } = useScroll()
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: .001 })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const role = roles[roleIndex]
    let index = 0
    const timer = setInterval(() => {
      index += 1
      setTyped(role.slice(0, index))
      if (index >= role.length) {
        clearInterval(timer)
        setTimeout(() => setRoleIndex((current) => (current + 1) % roles.length), 1700)
      }
    }, 85)
    return () => clearInterval(timer)
  }, [roleIndex])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id) }), { rootMargin: '-35% 0px -55% 0px' })
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const nav = [['home', 'Beranda'], ['tentang', 'Tentang'], ['portfolio', 'Portofolio'], ['kontak', 'Kontak']]
  const closeMenu = () => setMobileOpen(false)
  const starMessage = starsCollected >= 5
    ? 'Misi selesai! Kamu penjelajah galaksi. ✨'
    : ['Klik bintang untuk mulai misi kecil.', 'Bintang pertama masuk orbit!', 'Sinyalmu makin kuat!', 'Galaksinya makin terang ✨', 'Tinggal satu bintang lagi...'][starsCollected]
  const handleSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Pesan portofolio dari ${form.get('name')}`)
    const body = encodeURIComponent(`Nama: ${form.get('name')}\nEmail: ${form.get('email')}\n\n${form.get('message')}`)
    setSent(true)
    window.location.href = `mailto:khoirulnugrahsaputra15@gmail.com?subject=${subject}&body=${body}`
  }

  return <>
    <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: scrollProgress }} />
    <div className="space-bg"><div className="nebula-orb nebula-one"/><div className="nebula-orb nebula-two"/><div className="grid-floor" /></div>
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 sm:bottom-7 sm:right-7">
      <AnimatePresence mode="wait">
        <motion.p key={starMessage} initial={{ opacity: 0, y: 8, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -5 }} className="glass max-w-[230px] rounded-2xl px-4 py-2.5 text-right text-[11px] text-slate-300 shadow-xl">
          {starMessage}
        </motion.p>
      </AnimatePresence>
      <motion.button type="button" whileHover={{ y: -3, scale: 1.035 }} whileTap={{ scale: .96 }} onClick={() => setStarsCollected((count) => Math.min(count + 1, 5))} aria-label={`Mini misi: ${starsCollected} dari 5 bintang terkumpul, klik untuk menangkap bintang`} className="glass blue-glow flex items-center gap-3 rounded-full border border-blue-300/20 px-3 py-2.5 text-left text-white">
        <motion.span key={starsCollected} initial={{ rotate: -35, scale: .7 }} animate={{ rotate: 0, scale: 1 }} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-500/15 text-amber-200"><Sparkles size={17}/></motion.span>
        <span className="hidden sm:block"><span className="block text-[9px] uppercase tracking-[.18em] text-slate-400">Mini misi</span><span className="block text-xs font-bold">Tangkap 5 bintang</span></span>
        <span className="mono min-w-10 rounded-full border border-white/10 px-2.5 py-1 text-center text-[11px] font-bold text-blue-200">{Math.min(starsCollected, 5)}/5</span>
      </motion.button>
    </div>
    <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2">
      <nav className="nav-glow flex items-center justify-between rounded-full border border-blue-300/15 bg-[#0a1020]/80 px-4 py-2.5 backdrop-blur-2xl sm:px-5" aria-label="Navigasi utama">
        <a href="#home" onClick={closeMenu} className="flex items-center gap-2 text-sm font-extrabold tracking-tight text-white"><span className="grid h-8 w-8 place-items-center rounded-full bg-blue-500/15 text-blue-300"><Atom size={17} /></span><span>khoirul<span className="text-blue-400">.dev</span></span></a>
        <div className="hidden items-center gap-1 md:flex">{nav.map(([id, label]) => <a key={id} href={`#${id}`} className={`rounded-full px-4 py-2 text-xs transition ${activeSection === id ? 'bg-blue-500/15 text-blue-200' : 'text-slate-400 hover:text-white'}`}>{label}</a>)}</div>
        <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'} title={theme === 'dark' ? 'Mode terang' : 'Mode gelap'} className="theme-toggle grid h-10 w-10 shrink-0 place-items-center rounded-full border border-blue-300/20 bg-blue-500/10 text-blue-200 transition hover:scale-105 hover:bg-blue-500/20"><AnimatePresence mode="wait" initial={false}><motion.span key={theme} initial={{ opacity: 0, rotate: -45, scale: .6 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 45, scale: .6 }} transition={{ duration: .2 }}>{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</motion.span></AnimatePresence></button>
        <a className="hidden items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-[0_0_25px_rgba(44,103,237,.32)] transition hover:bg-blue-500 sm:flex" href="#kontak">Mari terhubung <ArrowUpRight size={14} /></a>
        <button className="grid h-9 w-9 place-items-center rounded-full text-slate-200 md:hidden" aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={19} /> : <Menu size={19} />}</button>
      </nav>
      <AnimatePresence>{mobileOpen && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="glass mt-2 rounded-2xl p-2 md:hidden">{nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={closeMenu} className="block rounded-xl px-4 py-3 text-sm text-slate-200 hover:bg-white/5">{label}</a>)}</motion.div>}</AnimatePresence>
    </header>

    <main>
      <section id="home" className="relative mx-auto flex min-h-[760px] max-w-6xl scroll-mt-24 items-center justify-center overflow-hidden px-6 pb-24 pt-32 sm:min-h-[850px]">
        <div className="hero-contours" aria-hidden="true"><img src={`${import.meta.env.BASE_URL}images/topographic-hero.svg`} alt=""/></div>
        <div className="relative z-10 grid w-full items-center gap-8 text-center md:grid-cols-[1fr_.85fr_1fr] md:gap-5 md:text-left">
          <motion.div className="hero-intro" initial={{ opacity: 0, x: -22 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8 }}>
            <div className="hero-pill mx-auto mb-7 flex w-fit items-center gap-2 rounded-full border border-blue-300/20 bg-blue-500/[.08] px-4 py-2.5 text-[9px] uppercase tracking-[.2em] text-blue-100 backdrop-blur-md md:mx-0"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-300 opacity-60"/><span className="relative inline-flex h-2 w-2 rounded-full bg-blue-300"/></span>Portofolio · Informatika UTDI</div>
            <p className="hero-eyebrow mono mb-3 text-[10px] tracking-[.35em] text-blue-100/80">HALO, SAYA</p>
            <h1 className="hero-title glow-text text-4xl font-black leading-[.98] tracking-[-.06em] text-white sm:text-6xl md:text-[clamp(2.5rem,4vw,4.25rem)]">Khoirul<br/><span className="hero-title-accent">Nugrah Saputra</span></h1>
            <div className="mt-5 flex h-8 items-center justify-center text-base font-semibold text-blue-100 sm:text-xl md:justify-start"><span>{typed}</span><span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-blue-300"/></div>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start"><a href="#portfolio" className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-xs font-bold text-white shadow-[0_0_32px_rgba(44,103,237,.4)] transition hover:-translate-y-0.5 hover:bg-blue-500">Lihat karya <ArrowDownRight size={15} className="transition group-hover:translate-x-0.5 group-hover:translate-y-0.5"/></a><a href="#kontak" className="rounded-full border border-white/20 bg-slate-950/20 px-5 py-3 text-xs font-semibold text-white backdrop-blur-sm transition hover:border-blue-300/50 hover:bg-blue-500/10">Hubungi saya</a></div>
          </motion.div>
          <motion.div className="hero-portrait-wrap relative mx-auto w-[min(60vw,265px)] md:w-full md:max-w-[300px]" initial={{ opacity: 0, y: 30, scale: .95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .9, delay: .16, ease: [.22, 1, .36, 1] }}>
            <div className="hero-portrait-aura"/><div className="hero-portrait-frame relative overflow-hidden rounded-[48%_48%_2rem_2rem] border border-blue-200/30 p-2.5"><img src={`${import.meta.env.BASE_URL}images/khoirul-nugrah-saputra.jpg`} alt="Potret Khoirul Nugrah Saputra" className="hero-portrait-image aspect-[4/5] w-full rounded-[46%_46%_1.5rem_1.5rem] object-cover object-top"/><div className="absolute inset-x-2.5 bottom-2.5 rounded-b-[1.4rem] bg-gradient-to-t from-[#070a12]/95 via-[#070a12]/75 to-transparent px-5 pb-5 pt-16 text-center"><p className="mono text-[9px] uppercase tracking-[.24em] text-blue-200">Informatika · UTDI</p><p className="mt-1 text-sm font-extrabold text-white">Berkarya dari Indonesia</p></div></div>
            <div className="hero-portrait-status absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-blue-200/20 bg-[#0a1020]/90 px-4 py-3 text-[10px] font-semibold text-blue-100 shadow-xl backdrop-blur-lg"><span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]"/>Terbuka untuk kolaborasi</div>
          </motion.div>
          <motion.div className="hero-bio glass relative mx-auto max-w-sm rounded-3xl p-6 text-left md:mx-0 md:max-w-none" initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .28 }}>
            <p className="mono mb-3 text-[9px] uppercase tracking-[.23em] text-blue-300">01 / Tentang saya</p><h2 className="text-lg font-extrabold leading-snug text-white">Membangun hal digital yang terasa berguna.</h2><p className="mt-3 text-xs leading-6 text-slate-400">Mahasiswa Informatika yang senang menjelajahi pengembangan web, merancang antarmuka, dan mengubah ide menjadi pengalaman digital.</p><a href="#tentang" className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-blue-300 transition hover:text-blue-200">Kenali perjalanan saya <ArrowRight size={14}/></a><div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-2xl border border-white/[.07] bg-white/[.025] p-3"><p className="text-xl font-black text-white">02<span className="text-blue-400">+</span></p><p className="mono mt-1 text-[8px] uppercase tracking-[.15em] text-slate-500">Proyek</p></div><div className="rounded-2xl border border-white/[.07] bg-white/[.025] p-3"><p className="text-xl font-black text-white">06<span className="text-blue-400">+</span></p><p className="mono mt-1 text-[8px] uppercase tracking-[.15em] text-slate-500">Teknologi</p></div></div><div className="mt-5 border-t border-white/[.08] pt-4"><p className="mono mb-3 text-[8px] uppercase tracking-[.18em] text-slate-500">Sedang dipelajari</p><div className="flex flex-wrap gap-2"><span className="rounded-full border border-blue-300/15 bg-blue-500/[.08] px-3 py-1.5 text-[9px] font-semibold text-blue-200">React</span><span className="rounded-full border border-blue-300/15 bg-blue-500/[.08] px-3 py-1.5 text-[9px] font-semibold text-blue-200">UI responsif</span><span className="rounded-full border border-blue-300/15 bg-blue-500/[.08] px-3 py-1.5 text-[9px] font-semibold text-blue-200">Sistem web</span></div></div>
          </motion.div>
        </div>
        <motion.div className="absolute bottom-12 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[.28em] text-slate-500" animate={{ y: [0, 7, 0] }} transition={{ duration: 2, repeat: Infinity }}>Gulir untuk menjelajah <ArrowDown size={14} /></motion.div>
        <div className="mono absolute bottom-12 right-7 hidden text-[9px] tracking-[.15em] text-slate-600 lg:block">01 / 04</div>
      </section>

      <section id="tentang" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24 sm:py-32">
        <Reveal><SectionTitle eyebrow="01 — Tentang saya" title="Sedikit tentang saya" note="Sedang bertumbuh, terus belajar, dan senang mengubah ide menjadi sesuatu yang bisa digunakan." /></Reveal>
        <div className="grid gap-6 lg:grid-cols-[.78fr_1.22fr]">
          <Reveal className="glass blue-glow relative overflow-hidden rounded-3xl p-5 sm:p-7">
            <div className="absolute -right-14 -top-14 h-48 w-48 rounded-full bg-blue-500/15 blur-3xl" />
            <div className="relative mx-auto aspect-[4/4.2] max-w-[330px] overflow-hidden rounded-2xl sm:aspect-[4/4.6]">
              <img src={`${import.meta.env.BASE_URL}images/khoirul-nugrah-saputra.jpg`} alt="Foto profil Khoirul Nugrah Saputra" loading="lazy" className="h-full w-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080c16]/95 via-transparent to-blue-950/10" />
              <div className="profile-caption absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-[#080c16]/70 p-4 backdrop-blur-lg"><p className="text-xl font-extrabold text-white">Khoirul Nugrah Saputra</p><p className="mt-1 text-xs text-slate-300">Mahasiswa · Calon Developer</p><div className="mt-3 flex items-center gap-2 text-[10px] text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Siap berkolaborasi</div></div>
            </div>
            <div className="mt-5 flex items-center justify-between px-1"><span className="mono text-[9px] uppercase tracking-[.18em] text-slate-500">Berkarya dari Indonesia</span><span className="flex gap-2"><a aria-label="GitHub" className="rounded-full border border-white/10 p-2 text-slate-400 transition hover:border-blue-400/40 hover:text-white" href="https://github.com/khoirulnugrahsaputra15-sys" target="_blank" rel="noreferrer"><Github size={15} /></a><a aria-label="WhatsApp" className="rounded-full border border-white/10 p-2 text-slate-400 transition hover:border-blue-400/40 hover:text-white" href="https://wa.me/6281251100510" target="_blank" rel="noreferrer"><MessageCircle size={15} /></a><a aria-label="Instagram" className="rounded-full border border-white/10 p-2 text-slate-400 transition hover:border-blue-400/40 hover:text-white" href="https://www.instagram.com/khoirul_putra5?knvt=MWMwaHJrNDRibmE1NA%3D%3D&utm_source=qr" target="_blank" rel="noreferrer"><Instagram size={15} /></a></span></div>
          </Reveal>
          <div className="flex flex-col gap-6">
            <Reveal delay={.08} className="glass rounded-3xl p-6 sm:p-8"><p className="mb-3 text-sm font-bold text-blue-200">Merancang. Mencoba. Bertumbuh.</p><p className="text-sm leading-7 text-slate-400">Saya tertarik pada pengembangan web, desain antarmuka, dan teknologi yang membantu menyelesaikan masalah nyata. Saat ini saya mengembangkan kemampuan melalui proyek, pembelajaran mandiri, dan kolaborasi.</p><p className="mt-3 text-sm leading-7 text-slate-400">Sebagai mahasiswa Informatika, saya aktif belajar dan mengikuti kegiatan organisasi untuk mengembangkan kemampuan teknis maupun kerja sama tim.</p></Reveal>
            <div className="grid gap-6 sm:grid-cols-2">
              <Reveal delay={.12} className="glass rounded-3xl p-5 sm:p-6"><div className="mb-5 flex items-center gap-2"><GraduationCap size={17} className="text-blue-300"/><h3 className="text-sm font-bold text-white">Pendidikan</h3></div><div className="space-y-5">{education.map(({ date, title, place }) => <div key={title} className="border-l border-blue-400/25 pl-3"><p className="mono text-[9px] text-blue-300">{date}</p><p className="mt-1 text-xs font-bold text-slate-200">{title}</p><p className="mt-1 text-[10px] leading-5 text-slate-500">{place}</p></div>)}</div></Reveal>
              <Reveal delay={.18} className="glass rounded-3xl p-5 sm:p-6"><div className="mb-5 flex items-center gap-2"><BriefcaseBusiness size={16} className="text-blue-300"/><h3 className="text-sm font-bold text-white">Pengalaman</h3></div><div className="space-y-5">{experience.map(({ date, title, place }) => <div key={title} className="border-l border-blue-400/25 pl-3"><p className="mono text-[9px] text-blue-300">{date}</p><p className="mt-1 text-xs font-bold text-slate-200">{title}</p><p className="mt-1 text-[10px] leading-5 text-slate-500">{place}</p></div>)}</div></Reveal>
            </div>
            <Reveal delay={.2} className="grid grid-cols-3 gap-3"><div className="glass rounded-2xl p-4 text-center"><p className="text-2xl font-extrabold text-white">{String(projects.length).padStart(2, '0')}<span className="text-blue-400">+</span></p><p className="mt-1 text-[9px] uppercase tracking-[.13em] text-slate-500">Project</p></div><div className="glass rounded-2xl p-4 text-center"><p className="text-2xl font-extrabold text-white">06<span className="text-blue-400">+</span></p><p className="mt-1 text-[9px] uppercase tracking-[.13em] text-slate-500">Teknologi</p></div><div className="glass rounded-2xl p-4 text-center"><p className="text-2xl font-extrabold text-white">100<span className="text-blue-400">%</span></p><p className="mt-1 text-[9px] uppercase tracking-[.13em] text-slate-500">Semangat</p></div></Reveal>
          </div>
        </div>
      </section>

      <section id="portfolio" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24 sm:py-32">
        <Reveal><SectionTitle eyebrow="02 — Portofolio" title="Ruang untuk berkarya" note="Proyek, sertifikat, dan teknologi yang saya pelajari. Tautkan setiap bukti agar mudah ditinjau." /></Reveal>
        <Reveal delay={.06} className="mb-7 flex w-fit flex-wrap gap-1 rounded-full border border-white/[.08] bg-white/[.025] p-1.5">{tabs.map((item) => <button key={item.id} onClick={() => setTab(item.id)} className={`rounded-full px-4 py-2.5 text-xs font-semibold transition ${tab === item.id ? 'bg-blue-600 text-white shadow-[0_0_22px_rgba(44,103,237,.24)]' : 'text-slate-400 hover:text-white'}`}>{item.label}</button>)}</Reveal>
        <AnimatePresence mode="wait"><motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}>
          {tab === 'Projects' && <div className="grid gap-5 md:grid-cols-2">{projects.map((project, index) => <motion.article key={project.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .08 }} className="glass group overflow-hidden rounded-3xl"><div className="relative h-48 overflow-hidden"><img src={`${import.meta.env.BASE_URL}${project.image}`} alt={`Ilustrasi ${project.title}`} className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-95"/><div className="absolute inset-0 bg-gradient-to-t from-[#0b0f1b] to-transparent"/><span className="media-label absolute right-4 top-4 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[9px] text-white backdrop-blur">0{index + 1} / Project</span></div><div className="p-5"><p className="mono text-[9px] uppercase tracking-[.15em] text-blue-300">{project.kind}</p><div className="mt-2 flex items-center justify-between"><h3 className="text-lg font-bold text-white">{project.title}</h3><a aria-label={`Tanyakan tentang ${project.title}`} href={project.link} className="rounded-full border border-white/10 p-2 text-slate-400 transition hover:border-blue-400/40 hover:text-blue-200"><ArrowUpRight size={15}/></a></div><p className="mt-2 min-h-[44px] text-xs leading-5 text-slate-400">{project.description}</p><div className="mt-4 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full bg-white/[.05] px-2.5 py-1.5 text-[9px] text-slate-400">{tag}</span>)}</div></div></motion.article>)}</div>}
          {tab === 'Certificates' && <div className="grid gap-5 md:grid-cols-2">{certificates.map(({ title, issuer, image }, index) => <a key={title} href={image} target="_blank" rel="noreferrer" className="glass group overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:border-blue-300/25"><div className="relative grid h-56 place-items-center overflow-hidden bg-[#080b13] p-3 sm:h-64"><img src={image} alt={title} loading="lazy" className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.02]"/><span className="mono absolute right-3 top-3 rounded-full border border-white/10 bg-black/60 px-2.5 py-1 text-[9px] text-white">0{index + 1}</span></div><div className="p-5"><h3 className="text-sm font-bold leading-6 text-white">{title}</h3><p className="mt-2 text-xs leading-5 text-slate-500">{issuer}</p><div className="mt-4 flex items-center gap-2 text-[10px] font-semibold text-blue-300">Lihat sertifikat <ArrowUpRight size={13} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></div></div></a>)}</div>}
          {tab === 'Tech Stack' && <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{technologies.map((technology, index) => <motion.div key={technology.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .05 }} className="glass flex items-center gap-4 rounded-2xl p-4"><span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-500/10 font-bold text-blue-200">{technology.icon}</span><span><span className="block text-sm font-bold text-white">{technology.name}</span><span className="mt-1 block text-[10px] text-slate-500">{technology.type}</span></span><Check size={14} className="ml-auto text-blue-400/60"/></motion.div>)}</div>}
        </motion.div></AnimatePresence>
        <Reveal delay={.12} className="mt-7 flex flex-col items-start justify-between gap-4 rounded-3xl border border-blue-300/10 bg-blue-500/[.045] p-5 sm:flex-row sm:items-center sm:p-6"><div className="flex gap-3"><div className="mt-0.5 text-blue-300"><Github size={19}/></div><div><h3 className="text-sm font-bold text-white">Bukti karya & kegiatan</h3><p className="mt-1 max-w-xl text-xs leading-5 text-slate-400">Lihat proyek dan aktivitas saya di GitHub.</p></div></div><a href="https://github.com/khoirulnugrahsaputra15-sys" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-blue-300/20 px-4 py-2.5 text-[10px] font-bold text-blue-200 transition hover:bg-blue-500/10">Buka GitHub <ExternalLink size={12}/></a></Reveal>
      </section>

      <section id="kontak" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24 sm:py-32">
        <Reveal><SectionTitle eyebrow="03 — Kontak" title="Punya ide? Mari bicara." note="Terbuka untuk kolaborasi, kegiatan, dan kesempatan belajar bersama." /></Reveal>
        <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <Reveal className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8"><div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-blue-500/15 blur-3xl"/><div className="relative"><div className="mb-7 grid h-12 w-12 place-items-center rounded-2xl border border-blue-300/20 bg-blue-500/10 text-blue-300"><Mail size={21}/></div><h3 className="text-xl font-extrabold text-white">Mari mulai percakapan</h3><p className="mt-3 text-sm leading-6 text-slate-400">Kirim pesan atau temukan saya di media sosial. Saya akan berusaha membalas secepatnya.</p><a href="mailto:khoirulnugrahsaputra15@gmail.com" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-blue-200">khoirulnugrahsaputra15@gmail.com <ArrowUpRight size={14}/></a><a href="https://wa.me/6281251100510" target="_blank" rel="noreferrer" className="mt-3 flex w-fit items-center gap-2 text-sm font-semibold text-emerald-400 transition hover:text-emerald-300"><MessageCircle size={16}/>WhatsApp · 0812 5110 0510 <ArrowUpRight size={13}/></a><div className="my-7 h-px bg-white/[.08]"/><p className="mono mb-4 text-[9px] uppercase tracking-[.2em] text-slate-500">Temukan saya di</p><div className="flex gap-2"><a aria-label="GitHub" href="https://github.com/khoirulnugrahsaputra15-sys" target="_blank" rel="noreferrer" className="rounded-xl border border-white/10 p-3 text-slate-400 transition hover:border-blue-400/30 hover:text-white"><Github size={17}/></a><a aria-label="WhatsApp" href="https://wa.me/6281251100510" target="_blank" rel="noreferrer" className="rounded-xl border border-white/10 p-3 text-slate-400 transition hover:border-blue-400/30 hover:text-white"><MessageCircle size={17}/></a><a aria-label="Instagram" href="https://www.instagram.com/khoirul_putra5?knvt=MWMwaHJrNDRibmE1NA%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="rounded-xl border border-white/10 p-3 text-slate-400 transition hover:border-blue-400/30 hover:text-white"><Instagram size={17}/></a></div></div></Reveal>
          <Reveal delay={.08} className="glass rounded-3xl p-6 sm:p-8"><form className="space-y-5" onSubmit={handleSubmit}><div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-xs font-semibold text-slate-300">Nama</span><input required name="name" className="input-dark text-sm" placeholder="Nama kamu"/></label><label className="block"><span className="mb-2 block text-xs font-semibold text-slate-300">Email</span><input required name="email" type="email" className="input-dark text-sm" placeholder="nama@email.com"/></label></div><label className="block"><span className="mb-2 block text-xs font-semibold text-slate-300">Pesan</span><textarea required name="message" rows="5" className="input-dark resize-none text-sm" placeholder="Ceritakan ide atau rencana kolaborasimu..."/></label><div className="flex flex-wrap items-center justify-between gap-3"><p className="text-[10px] leading-5 text-slate-500">Form akan membuka aplikasi email di perangkatmu.</p><button type="submit" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-xs font-bold text-white shadow-[0_0_22px_rgba(44,103,237,.23)] transition hover:bg-blue-500">{sent ? 'Email disiapkan' : 'Kirim pesan'}{sent ? <Check size={14}/> : <Send size={14}/>}</button></div></form></Reveal>
        </div>
      </section>
    </main>

    <footer className="mx-auto max-w-6xl px-6 pb-8"><div className="flex flex-col items-center justify-between gap-4 border-t border-white/[.07] pt-6 sm:flex-row"><a href="#home" className="flex items-center gap-2 text-xs font-bold text-slate-400"><Atom size={15} className="text-blue-400"/>Dibuat dengan rasa ingin tahu<span className="text-blue-400">✦</span></a><p className="mono text-[9px] tracking-[.1em] text-slate-600">© {new Date().getFullYear()} KHOIRUL NUGRAH SAPUTRA · ALL SYSTEMS NOMINAL</p><a href="#home" aria-label="Kembali ke atas" className="rounded-full border border-white/10 p-2 text-slate-400 transition hover:border-blue-400/30 hover:text-white"><ArrowDown className="rotate-180" size={14}/></a></div></footer>
  </>
}

export default App



