import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, Check, Code2, ExternalLink, Github, GraduationCap, Instagram, Layers3, Mail, Menu, MessageCircle, Moon, Rocket, Send, Sparkles, Sun, X } from 'lucide-react'

const roles = ['Junior Developer', 'Tech Enthusiast', 'Creative Problem Solver']
const nav = [['home', 'Beranda'], ['tentang', 'Tentang'], ['portfolio', 'Portofolio'], ['kontak', 'Kontak']]
const tabs = [
  { id: 'Projects', label: 'Proyek', icon: Code2 },
  { id: 'Certificates', label: 'Sertifikat', icon: Layers3 },
  { id: 'Awards', label: 'Penghargaan', icon: Award },
  { id: 'Activities', label: 'Aktivitas', icon: Sparkles },
]
const projects = [
  { title: 'Aplikasi Pencegahan dan Penanganan Kekerasan di Perguruan Tinggi', kind: 'Sistem Penanganan Cepat', image: 'images/fast-response-app.svg', description: 'Konsep aplikasi untuk mendukung pencegahan, pelaporan, dan penanganan awal kekerasan di lingkungan perguruan tinggi.', tags: ['Kampus Berdampak', 'Sistem Informasi'], link: '#kontak' },
  { title: 'Sistem Monitoring Presensi Siswa Berbasis Web Responsif', kind: 'Notifikasi WhatsApp Real-Time', image: 'images/presensi-monitoring.svg', description: 'Sistem responsif untuk memantau presensi siswa dan mengirim notifikasi WhatsApp secara real-time. Studi kasus: Sekolah Menengah Kejuruan.', tags: ['Web Responsif', 'Monitoring', 'WhatsApp'], link: '#kontak' },
]
const certificates = [
  { title: 'Panitia Kuliah Umum: IoT — Challenge, Careers, and Modern Impact', issuer: 'Universitas Teknologi Digital Indonesia · 20 Desember 2024', image: `${import.meta.env.BASE_URL}images/sertifikat-kuliah-umum-iot.png` },
]
const awards = [
  { title: 'Ketua Panitia Latihan Kader ke-XXI', issuer: 'HIMA Forka · Sertifikat Penghargaan', image: `${import.meta.env.BASE_URL}images/sertifikat-penghargaan-latihan-kader.png` },
]
const activities = [
  { name: 'Membuat website', type: 'Pengembangan web', icon: '</>', description: 'Mengembangkan antarmuka menggunakan React dan merapikan detail tampilannya.' },
  { name: 'Menyusun UI responsif', type: 'Tampilan web', icon: 'UI', description: 'Mengatur layout agar nyaman dipakai lewat layar laptop maupun ponsel.' },
  { name: 'Mengerjakan ide sistem web', type: 'Proyek informatika', icon: 'WEB', description: 'Menyusun konsep sistem presensi siswa dan penanganan cepat di kampus.' },
  { name: 'Belajar teknologi web', type: 'Pembelajaran mandiri', icon: 'JS', description: 'Mempraktikkan JavaScript, React, dan CSS melalui proyek yang dikerjakan.' },
  { name: 'Mengelola proyek di GitHub', type: 'Dokumentasi kode', icon: 'GH', description: 'Menyimpan source code portofolio dan mengikuti perkembangan perubahan proyek.' },
  { name: 'Aktif di organisasi kampus', type: 'Organisasi & kepanitiaan', icon: 'HM', description: 'Mengikuti kegiatan internal Himpunan Mahasiswa Informatika dan kepanitiaan.' },
]
const education = [
  { date: '2024 — Sekarang', title: 'Informatika', place: 'Universitas Teknologi Digital Indonesia', icon: GraduationCap },
  { date: '2021 — 2024', title: 'SMA Negeri 1 Malinau', place: 'Sekolah Menengah Atas', icon: Layers3 },
]
const experience = [{ date: '2025 — 2026', title: 'Anggota Internal', place: 'Himpunan Mahasiswa Informatika · UTDI', icon: Sparkles }]

function Reveal({ children, className = '', delay = 0, id }) {
  return <motion.div id={id} className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.13 }} transition={{ duration: .58, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
}

function SectionHeading({ number, eyebrow, title, note }) {
  return <div className="section-heading"><div className="section-heading-title"><span className="section-number">{number}</span><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div></div>{note && <p className="section-note">{note}</p>}</div>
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
        setTimeout(() => setRoleIndex((current) => (current + 1) % roles.length), 1650)
      }
    }, 78)
    return () => clearInterval(timer)
  }, [roleIndex])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id) }), { rootMargin: '-35% 0px -55% 0px' })
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Pesan portofolio dari ${form.get('name')}`)
    const body = encodeURIComponent(`Nama: ${form.get('name')}\nEmail: ${form.get('email')}\n\n${form.get('message')}`)
    setSent(true)
    window.location.href = `mailto:khoirulnugrahsaputra15@gmail.com?subject=${subject}&body=${body}`
  }

  const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/khoirulnugrahsaputra15-sys', icon: Github },
    { label: 'WhatsApp', href: 'https://wa.me/6281251100510', icon: MessageCircle },
    { label: 'Instagram', href: 'https://www.instagram.com/khoirul_putra5?knvt=MWMwaHJrNDRibmE1NA%3D%3D&utm_source=qr', icon: Instagram },
  ]

  return <>
    <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: scrollProgress }} />
    <div className="space-bg" aria-hidden="true"><div className="nebula nebula-a"/><div className="nebula nebula-b"/><span className="shooting-star shooting-one"/><span className="shooting-star shooting-two"/><div className="grid-floor"/></div>

    <header className="floating-nav-wrap">
      <nav className="floating-nav" aria-label="Navigasi utama">
        <a href="#home" onClick={() => setMobileOpen(false)} className="nav-mark" aria-label="Kembali ke beranda"><span>K</span><i>.</i></a>
        <div className="nav-links">{nav.map(([id, label]) => <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} onClick={() => setMobileOpen(false)}>{label}</a>)}</div>
        <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'} title={theme === 'dark' ? 'Mode terang' : 'Mode gelap'} className="theme-toggle"><AnimatePresence mode="wait" initial={false}><motion.span key={theme} initial={{ opacity: 0, rotate: -45, scale: .6 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 45, scale: .6 }} transition={{ duration: .2 }}>{theme === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}</motion.span></AnimatePresence></button>
        <button className="nav-menu" aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={18}/> : <Menu size={18}/>}</button>
      </nav>
      <AnimatePresence>{mobileOpen && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mobile-nav">{nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMobileOpen(false)}>{label}<ArrowUpRight size={14}/></a>)}</motion.div>}</AnimatePresence>
    </header>

    <main>
      <section id="home" className="hero-section">
        <div className="hero-scanline" aria-hidden="true"/>
        <div className="hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .75 }}>
            <p className="eyebrow hero-kicker"><span className="status-dot"/>PORTOFOLIO · INFORMATIKA UTDI</p>
            <p className="hero-greeting">Halo, saya</p>
            <h1>Khoirul<br/><span>Nugrah Saputra</span></h1>
            <p className="hero-role"><span>{typed}</span><span className="typing-caret"/></p>
            <div className="hero-actions"><a className="button-primary" href="#portfolio">Jelajahi karya <ArrowDownRight size={15}/></a><a className="button-quiet" href="#kontak">Hubungi saya <ArrowUpRight size={14}/></a></div>
            <div className="hero-socials">{socialLinks.map(({ label, href, icon: Icon }) => <a key={label} aria-label={label} href={href} target="_blank" rel="noreferrer"><Icon size={15}/></a>)}<span>BERKARYA DARI INDONESIA</span></div>
          </motion.div>

          <motion.div className="portrait-stage" initial={{ opacity: 0, y: 26, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .85, delay: .1, ease: [.22, 1, .36, 1] }}>
            <div className="portrait-orbit orbit-one"/><div className="portrait-orbit orbit-two"/><div className="portrait-glow"/>
            <div className="portrait-frame"><img src={`${import.meta.env.BASE_URL}images/khoirul-nugrah-saputra.jpg`} alt="Foto Khoirul Nugrah Saputra" fetchPriority="high"/><div className="portrait-shade"/></div>
            <div className="portrait-index"><span>01</span><i/> INFORMATIKA · UTDI</div>
            <motion.span className="float-chip chip-location" animate={{ y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity }}>✦ Yogyakarta, Indonesia</motion.span>
            <motion.span className="float-chip chip-status" animate={{ y: [0, 6, 0] }} transition={{ duration: 4.5, repeat: Infinity }}>● Terbuka untuk kolaborasi</motion.span>
          </motion.div>

          <motion.aside className="hero-aside" initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .75, delay: .2 }}>
            <span className="aside-index">01 / PROFIL SINGKAT</span>
            <h2>Membangun hal digital yang terasa berguna.</h2>
            <p>Mahasiswa Informatika yang senang menjelajahi pengembangan web, merancang antarmuka, dan mengubah ide menjadi pengalaman digital.</p>
            <a href="#tentang" className="text-link">Lihat perjalanan saya <ArrowRight size={14}/></a>
            <div className="aside-stats"><div><strong>02<span>+</span></strong><small>PROYEK</small></div><div><strong>08<span>+</span></strong><small>TEKNOLOGI</small></div></div>
            <div className="aside-orbit" aria-hidden="true"><Rocket size={15}/><span>BUILDING MY OWN ORBIT</span></div>
          </motion.aside>
        </div>
        <a href="#tentang" className="scroll-cue"><span>GULIR UNTUK MENJELAJAH</span><ArrowDown size={14}/></a>
        <span className="hero-coordinate">03°35' S&nbsp; 119°10' E</span>
      </section>

      <section id="tentang" className="content-section about-section">
        <Reveal><SectionHeading number="01" eyebrow="TENTANG SAYA" title="Sedikit tentang saya" note="Sedang bertumbuh, terus belajar, dan senang mengubah ide menjadi sesuatu yang bisa digunakan."/></Reveal>
        <div className="about-layout">
          <Reveal className="about-story glass-panel">
            <div className="story-top"><span className="story-icon"><Sparkles size={16}/></span><span className="eyebrow">MERANCANG · MENCOBA · BERTUMBUH</span></div>
            <h3>Saya tertarik pada teknologi yang membantu menyelesaikan masalah nyata.</h3>
            <p>Saat ini saya mengembangkan kemampuan melalui proyek, pembelajaran mandiri, dan kolaborasi. Sebagai mahasiswa Informatika, saya aktif belajar dan mengikuti kegiatan organisasi untuk mengembangkan kemampuan teknis maupun kerja sama tim.</p>
            <div className="story-footer"><span><i className="status-dot"/> Siap belajar hal baru</span><span>UTDI · 2024 — SEKARANG</span></div>
          </Reveal>
          <Reveal delay={.08} className="timeline-card glass-panel"><div className="card-heading"><GraduationCap size={17}/><h3>Pendidikan</h3><span>01</span></div><div className="timeline-list">{education.map(({ date, title, place }) => <div className="timeline-item" key={title}><span className="timeline-point"/><p className="timeline-date">{date}</p><h4>{title}</h4><p className="timeline-place">{place}</p></div>)}</div></Reveal>
          <Reveal delay={.15} className="timeline-card glass-panel"><div className="card-heading"><BriefcaseBusiness size={16}/><h3>Pengalaman</h3><span>02</span></div><div className="timeline-list">{experience.map(({ date, title, place }) => <div className="timeline-item" key={title}><span className="timeline-point"/><p className="timeline-date">{date}</p><h4>{title}</h4><p className="timeline-place">{place}</p></div>)}</div><a className="org-link" href="https://github.com/khoirulnugrahsaputra15-sys" target="_blank" rel="noreferrer">Kegiatan & organisasi <ArrowUpRight size={13}/></a></Reveal>
          <Reveal delay={.2} className="stats-strip"><div className="stat-cell"><span className="stat-number">02<span>+</span></span><span className="stat-label">PROJECT DI PORTOFOLIO</span></div><div className="stat-cell"><span className="stat-number">02</span><span className="stat-label">SERTIFIKAT & APRESIASI</span></div><div className="stat-cell"><span className="stat-number">100<span>%</span></span><span className="stat-label">SEMANGAT BERTUMBUH</span></div></Reveal>
        </div>
      </section>

      <section id="portfolio" className="content-section portfolio-section">
        <Reveal><SectionHeading number="02" eyebrow="RUANG UNTUK BERKARYA" title="Portofolio" note="Proyek, sertifikat, penghargaan, dan aktivitas yang saya jalani dalam pembelajaran serta kegiatan kampus."/></Reveal>
        <Reveal delay={.06} className="portfolio-tabs" role="tablist" aria-label="Kategori portofolio">{tabs.map(({ id, label, icon: Icon }) => <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={tab === id ? 'selected' : ''}><Icon size={14}/><span>{label}</span>{tab === id && <i/>}</button>)}</Reveal>
        <AnimatePresence mode="wait"><motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .24 }} className="portfolio-content">
          {tab === 'Projects' && <div className="project-grid">{projects.map((project, index) => <motion.article key={project.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .07 }} className="project-card glass-panel"><div className="project-image"><img src={`${import.meta.env.BASE_URL}${project.image}`} alt={`Ilustrasi ${project.title}`} loading="lazy"/><span className="project-counter">0{index + 1} / 0{projects.length}</span><span className="project-open"><ArrowUpRight size={17}/></span></div><div className="project-details"><p className="eyebrow">{project.kind}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a href={project.link} className="project-ask">Tanyakan tentang proyek <ArrowRight size={13}/></a></div></motion.article>)}</div>}
          {(tab === 'Certificates' || tab === 'Awards') && <div className="credential-grid">{(tab === 'Certificates' ? certificates : awards).map(({ title, issuer, image }, index) => <a key={title} href={image} target="_blank" rel="noreferrer" className="credential-card glass-panel"><div className="credential-image"><img src={image} alt={title} loading="lazy"/><span className="credential-number">0{index + 1}</span><span className="credential-view">Lihat bukti <ArrowUpRight size={13}/></span></div><div className="credential-details"><span className="eyebrow">{tab === 'Certificates' ? 'SERTIFIKAT KEGIATAN' : 'PENGHARGAAN ORGANISASI'}</span><h3>{title}</h3><p>{issuer}</p></div></a>)}</div>}
          {tab === 'Activities' && <div className="activity-grid">{activities.map(({ name, type, icon, description }, index) => <motion.article key={name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .04 }} className="activity-card glass-panel"><span className={`activity-icon activity-icon-${index}`}>{icon}</span><div className="activity-copy"><small>{type}</small><h3>{name}</h3><p>{description}</p></div><ArrowUpRight size={14} className="activity-arrow"/></motion.article>)}</div>}
        </motion.div></AnimatePresence>
        <Reveal delay={.12} className="github-banner"><div className="github-banner-icon"><Github size={19}/></div><div><h3>Lihat aktivitas terbaru saya</h3><p>Ikuti perkembangan proyek dan kegiatan melalui GitHub.</p></div><a href="https://github.com/khoirulnugrahsaputra15-sys" target="_blank" rel="noreferrer">Kunjungi GitHub <ExternalLink size={13}/></a></Reveal>
      </section>

      <section id="kontak" className="content-section contact-section">
        <Reveal><SectionHeading number="03" eyebrow="HUBUNGI SAYA" title="Mari mulai percakapan" note="Terbuka untuk kolaborasi, kegiatan, dan kesempatan belajar bersama."/></Reveal>
        <div className="contact-layout">
          <Reveal className="contact-card glass-panel"><span className="contact-icon"><Mail size={19}/></span><p className="eyebrow">PUNYA IDE ATAU PERTANYAAN?</p><h3>Selalu ada ruang untuk ide baru.</h3><p className="contact-copy">Kirim pesan atau temukan saya di media sosial. Saya akan berusaha membalas secepatnya.</p><a className="email-link" href="mailto:khoirulnugrahsaputra15@gmail.com">khoirulnugrahsaputra15@gmail.com <ArrowUpRight size={14}/></a><a className="whatsapp-link" href="https://wa.me/6281251100510" target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp · 0812 5110 0510 <ArrowUpRight size={13}/></a><div className="social-divider"/><p className="eyebrow social-caption">TEMUKAN SAYA DI</p><div className="contact-socials">{socialLinks.map(({ label, href, icon: Icon }) => <a key={label} aria-label={label} href={href} target="_blank" rel="noreferrer"><Icon size={16}/><span>{label}</span></a>)}</div></Reveal>
          <Reveal delay={.08} className="contact-form-card glass-panel"><div className="form-topline"><span className="eyebrow">KIRIM PESAN</span><span><i className="status-dot"/> BIASANYA MEMBALAS SECEPATNYA</span></div><form onSubmit={handleSubmit}><div className="form-row"><label><span>Nama</span><input required name="name" placeholder="Nama kamu"/></label><label><span>Email</span><input required name="email" type="email" placeholder="nama@email.com"/></label></div><label><span>Pesan</span><textarea required name="message" rows="5" placeholder="Ceritakan ide atau rencana kolaborasimu..."/></label><div className="form-bottom"><p>Form akan membuka aplikasi email di perangkatmu.</p><button type="submit" className="button-primary">{sent ? 'Email disiapkan' : 'Kirim pesan'}{sent ? <Check size={14}/> : <Send size={14}/>}</button></div></form></Reveal>
        </div>
      </section>
    </main>

    <footer className="site-footer"><a href="#home" className="footer-mark"><span>K</span><i>.</i> Khoirul Nugrah Saputra</a><p>© {new Date().getFullYear()} · DIBUAT DENGAN RASA INGIN TAHU <Sparkles size={11}/></p><a href="#home" aria-label="Kembali ke atas" className="to-top"><ArrowDown size={14}/></a></footer>

    <div className="star-hunt" aria-live="polite"><button title={starsCollected >= 5 ? 'Misi selesai!' : 'Klik untuk mengumpulkan 5 bintang'} onClick={() => setStarsCollected((count) => Math.min(count + 1, 5))} aria-label={`Mini misi bintang: ${starsCollected} dari 5`}><Sparkles size={16}/><strong>{starsCollected}/5</strong></button></div>
  </>
}

export default App
