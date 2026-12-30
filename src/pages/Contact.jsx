import Reveal from '../components/Reveal'

const CONTACTS = [
  { icon: '@', label: 'email', value: 'ashir0603@gmail.com', href: 'mailto:ashir0603@gmail.com' },
  { icon: 'in', label: 'linkedin', value: 'linkedin.com/in/ashir-ali-kp', href: 'https://linkedin.com/in/ashir-ali-kp/' },
  { icon: '⌂', label: 'github', value: 'github.com/ashir0603', href: 'https://github.com/ashir0603' },
]

export default function Contact() {
  return (
    <section className="page fade-in">
      <Reveal variant="up">
        <header className="page-header">
          <span className="prompt">whoami --contact</span>
          <h1>
            Get In <span className="accent">Touch</span>
          </h1>
          <p>Open to Security Analyst and Junior Penetration Tester opportunities. Let's talk.</p>
        </header>
      </Reveal>

      <div className="contact-grid">
        <div>
          {CONTACTS.map((c, i) => (
            <Reveal key={c.label} variant="left" delay={i * 120}>
              <a className="contact-item" href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <span className="contact-icon">{c.icon}</span>
                <span>
                  <span className="c-label" style={{ display: 'block' }}>{c.label}</span>
                  <span className="c-value">{c.value}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
