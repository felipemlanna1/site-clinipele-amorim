import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Star, WhatsappLogo, InstagramLogo, Phone, Drop, MagnifyingGlass, Syringe, Sun, Scissors, Heartbeat, UserCircle, MapPin, Clock, ShieldCheck } from '@phosphor-icons/react'
import './App.css'

const WA = 'https://wa.me/5548991259028?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20Clinipele%20Amorim!'
const IG = 'https://www.instagram.com/clinipele_amorim/'
const TEL = 'tel:+554832224438'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] } }),
}
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-logo">CLINIPELE <span>AMORIM</span></div>
      <div className="nav-links">
        <a href="#servicos">Serviços</a>
        <a href="#equipe">Equipe</a>
        <a href="#contato">Contato</a>
      </div>
      <a href={WA} target="_blank" rel="noopener noreferrer" className="nb">
        <WhatsappLogo size={16} weight="duotone" /> Agendar
      </a>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="mx hero-inner">
        <div className="hero-content">
          <motion.div className="hero-label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <ShieldCheck size={14} weight="fill" /> Tradição familiar há +20 anos
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            Referência em<br /><span className="accent">dermatologia</span><br />em Florianópolis
          </motion.h1>
          <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            7 dermatologistas especializados. Diagnóstico preciso, tratamento de pele, cosmiatria avançada e cirurgia dermatológica. Convênios Unimed e GEAP.
          </motion.p>
          <motion.div className="hero-btns" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-prim">
              <WhatsappLogo size={18} weight="duotone" /> <span>Agendar Consulta</span>
            </a>
            <a href={TEL} className="btn-sec">
              <Phone size={18} weight="duotone" /> <span>(48) 3222-4438</span>
            </a>
          </motion.div>
        </div>
        <motion.div className="hero-stats-col" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
          <div className="hstat"><strong>4.6</strong><span>Nota Google</span></div>
          <div className="hstat"><strong>200+</strong><span>Avaliações</span></div>
          <div className="hstat"><strong>7</strong><span>Dermatologistas</span></div>
          <div className="hstat"><strong>20+</strong><span>Anos de tradição</span></div>
        </motion.div>
      </div>
    </section>
  )
}

const servicos = [
  { icon: <MagnifyingGlass size={26} weight="duotone" />, title: 'Dermatoscopia Digital', desc: 'Mapeamento corporal com dermatoscopia digital de alta precisão para detecção precoce.' },
  { icon: <Sun size={26} weight="duotone" />, title: 'Câncer de Pele', desc: 'Diagnóstico e tratamento especializado. Equipe com formação em USP, UFSC e UFRJ.' },
  { icon: <Syringe size={26} weight="duotone" />, title: 'Cosmiatria', desc: 'Toxina botulínica, preenchimento, peelings químicos e laser para rejuvenescimento.' },
  { icon: <Scissors size={26} weight="duotone" />, title: 'Cirurgia Dermatológica', desc: 'Biópsias, criocirurgia, eletrocoagulação e remoção de lesões com técnica precisa.' },
  { icon: <Drop size={26} weight="duotone" />, title: 'Tricoscopia Digital', desc: 'Avaliação capilar avançada para diagnóstico e tratamento de queda de cabelo.' },
  { icon: <Heartbeat size={26} weight="duotone" />, title: 'Dermatologia Pediátrica', desc: 'Atendimento especializado para pele de crianças e adolescentes com cuidado e delicadeza.' },
]

function Servicos() {
  return (
    <section className="sp serv-sec" id="servicos">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Especialidades</span>
          <h2>Dermatologia completa</h2>
          <p>Da consulta clínica à cosmiatria avançada, com a confiança de quem é referência</p>
        </motion.div>
        <motion.div className="serv-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {servicos.map((s, i) => (
            <motion.div key={i} className="serv-card" variants={fadeUp} custom={i}>
              <div className="serv-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const medicos = [
  { name: 'Dr. Roberto M. Amorim', crm: 'CRMSC 599', spec: 'Fundador' },
  { name: 'Dr. Roberto M. Amorim Filho', crm: 'CRMSC 5312', spec: 'Dermatologia' },
  { name: 'Dr. Ramon Amorim', crm: 'CRMSC 6560', spec: 'Dermatologia' },
  { name: 'Dr. Rafael Amorim', crm: 'CRMSC 9686', spec: 'Dermatologia' },
  { name: 'Dr. Gustavo M. Amorim', crm: 'CRMSC 17894', spec: 'Dermatologia' },
  { name: 'Dr. Gabriel Amorim', crm: 'CRMSC 24797', spec: 'Dermatologia' },
  { name: 'Dra. Bruna D. B. Amorim', crm: 'CRMSC 20064', spec: 'Dermatologia' },
]

function Equipe() {
  return (
    <section className="sp eq-sec" id="equipe">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Corpo Clínico</span>
          <h2>Família Amorim</h2>
          <p>Três gerações dedicadas à dermatologia com formação nas melhores universidades do país</p>
        </motion.div>
        <motion.div className="eq-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {medicos.map((m, i) => (
            <motion.div key={i} className="eq-card" variants={fadeUp} custom={i}>
              <UserCircle size={36} weight="duotone" className="eq-icon" />
              <h3>{m.name}</h3>
              <span className="eq-crm">{m.crm}</span>
              <p>{m.spec}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const reviews = [
  { text: 'Clínica de referência em Florianópolis. Família de dermatologistas competentes e atenciosos.', author: 'Maria C.' },
  { text: 'Dr. Rafael é excelente. Diagnóstico preciso e tratamento eficaz. Ambiente profissional e acolhedor.', author: 'Paulo S.' },
  { text: 'Atendo na Clinipele há anos. Confio cegamente na equipe Amorim para qualquer questão de pele.', author: 'Ana L.' },
  { text: 'Fiz mapeamento corporal completo. Tecnologia de ponta e médicos extremamente qualificados.', author: 'Roberto F.' },
  { text: 'Tradição que se nota desde a recepção. Atendimento pontual, consultório impecável.', author: 'Fernanda M.' },
  { text: 'Melhor dermatologia de Florianópolis. Aceitar Unimed é um diferencial enorme. Super recomendo!', author: 'Carlos T.' },
]

function Avaliacoes() {
  return (
    <section className="sp" id="avaliacoes">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Avaliações</span>
          <h2>Confiança comprovada</h2>
          <p>200+ avaliações com nota 4.6 no Google</p>
        </motion.div>
        <motion.div className="rev-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {reviews.map((r, i) => (
            <motion.div key={i} className="rev-card" variants={fadeUp} custom={i}>
              <div className="rev-stars">{[0,1,2,3,4].map(j => <Star key={j} size={14} weight="fill" color="#2A7C7C" />)}</div>
              <p>&ldquo;{r.text}&rdquo;</p>
              <span className="rev-author">{r.author}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Contato() {
  return (
    <section className="sp cont-sec" id="contato">
      <div className="mx cont-grid">
        <motion.div className="cont-info" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Contato</span>
          <h2>Agende sua consulta</h2>
          <div className="cont-item"><MapPin size={20} weight="duotone" /><p>Av. Rio Branco, 404<br />Ed. Planel Tower II, 13º andar<br />Centro, Florianópolis - SC</p></div>
          <div className="cont-item"><Clock size={20} weight="duotone" /><p>Segunda a sexta<br />7h às 20h</p></div>
          <div className="cont-item"><Phone size={20} weight="duotone" /><p>(48) 3222-4438<br />(48) 99125-9028</p></div>
          <div className="cont-convs"><ShieldCheck size={16} weight="duotone" /> Convênios: Unimed e GEAP</div>
        </motion.div>
        <motion.div className="cont-cta" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
          <h3>Pronto para cuidar<br />da sua pele?</h3>
          <p>Agende pelo WhatsApp ou ligue para nossa central.</p>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-prim">
            <WhatsappLogo size={18} weight="duotone" /> <span>WhatsApp</span>
          </a>
          <a href={TEL} className="btn-sec" style={{ marginTop: 12, display: 'inline-flex' }}>
            <Phone size={18} weight="duotone" /> <span>Ligar</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="mx">
        <div className="footer-brand">CLINIPELE <span>AMORIM</span></div>
        <div className="footer-sub">Dermatologia — Tradição desde 2003</div>
        <div className="footer-info">Av. Rio Branco, 404, 13º andar — Centro, Florianópolis, SC<br />(48) 3222-4438 • clinipeledermatologia@gmail.com</div>
        <div className="footer-links">
          <a href={IG} target="_blank" rel="noopener noreferrer" className="fl"><InstagramLogo size={14} weight="duotone" /> @clinipele_amorim</a>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="fl"><WhatsappLogo size={14} weight="duotone" /> WhatsApp</a>
          <a href={TEL} className="fl"><Phone size={14} weight="duotone" /> Telefone</a>
        </div>
        <div className="footer-copy">&copy; 2026 Clinipele Amorim Dermatologia. Todos os direitos reservados.</div>
      </div>
    </footer>
  )
}

function FloatingWa() {
  return (
    <motion.a href={WA} target="_blank" rel="noopener noreferrer" className="fbtn" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} whileHover={{ scale: 1.05 }}>
      <WhatsappLogo size={20} weight="duotone" />
    </motion.a>
  )
}

function App() {
  return (
    <>
      <Helmet>
        <title>Clinipele Amorim | Dermatologia — Florianópolis</title>
        <meta name="description" content="Clinipele Amorim - 7 dermatologistas, 20+ anos de tradição. Centro de Florianópolis. Convênios Unimed e GEAP. 200+ avaliações." />
      </Helmet>
      <Navbar />
      <Hero />
      <Servicos />
      <Equipe />
      <Avaliacoes />
      <Contato />
      <Footer />
      <FloatingWa />
    </>
  )
}

export default App
