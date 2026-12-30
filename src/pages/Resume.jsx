import Reveal from '../components/Reveal'

const EXPERIENCE = [
  {
    role: 'Cybersecurity Student Trainee',
    org: 'Offenso — Kozhikode, Kerala',
    period: 'Training',
    points: [
      'Performed hands-on web penetration testing and vulnerability assessment using industry-standard methodologies in controlled environments.',
      'Conducted network reconnaissance, port scanning, and service enumeration using Nmap; analyzed network traffic with Wireshark.',
      'Tested web applications against OWASP Top 10 vulnerabilities using Burp Suite and related security tools.',
      'Practiced penetration testing with Metasploit, SQLMap, Hydra, and Kali Linux.',
      'Gained practical exposure to SOC and SIEM operations using Splunk and Wazuh for monitoring, alert analysis, and investigation.',
      'Worked with Active Directory security labs and participated in incident-response and cybersecurity scenarios.',
    ],
  },
]

const PRACTICAL = [
  {
    role: 'Capture The Flag (CTF) Challenges',
    org: 'Independent',
    period: 'Ongoing',
    points: [
      'Solved hands-on challenges involving reconnaissance, web application security, network security, vulnerability exploitation, Linux, and privilege escalation in controlled environments.',
    ],
  },
  {
    role: 'Hack The Box',
    org: 'Independent',
    period: 'Ongoing',
    points: [
      'Practiced penetration-testing methodologies on vulnerable machines: enumeration, exploitation, privilege escalation, and post-exploitation.',
    ],
  },
  {
    role: 'TryHackMe',
    org: 'Independent',
    period: 'Ongoing',
    points: [
      'Completed practical labs covering SOC fundamentals, network security, web application security, Linux, reconnaissance, vulnerability assessment, and penetration testing.',
    ],
  },
]

const CERTS = [
  { name: 'Security+ (CompTIA)', status: 'In Progress', cls: 'status-progress' },
  { name: 'Offenso Certified Security Professional (OCSP)', status: 'Expected 2026', cls: 'status-expected' },
]

function Timeline({ items, startIndex = 0 }) {
  return (
    <div className="timeline">
      {items.map((item, i) => (
        <Reveal key={item.role} variant="left" delay={(i + startIndex) * 140}>
          <div className="timeline-item">
            <h3>{item.role}</h3>
            <div className="meta">
              <span className="org">{item.org}</span> · {item.period}
            </div>
            <ul>
              {item.points.map((p, idx) => (
                <li key={idx}>{p}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

export default function Resume() {
  return (
    <section className="page fade-in">
      <Reveal variant="up">
        <header className="page-header">
          <span className="prompt">cat resume.json | jq .</span>
          <h1>
            Resume &amp; <span className="accent">Experience</span>
          </h1>
          <p>Experience, practical training, education, and certifications at a glance.</p>
          <div className="hero-actions" style={{ marginTop: 22 }}>
            <a
              className="btn"
              href="/Ashir_Ali_GEN.pdf"
              target="_blank"
              rel="noreferrer"
            >
              &gt; view_full_resume
            </a>
            <a className="btn ghost" href="/Ashir_Ali_GEN.pdf" download="Ashir_Ali_GEN.pdf">
              $ download_pdf
            </a>
          </div>
        </header>
      </Reveal>

      <Reveal variant="up" delay={80}>
        <div className="section-label">professional experience</div>
      </Reveal>
      <Timeline items={EXPERIENCE} />

      <Reveal variant="up" delay={80}>
        <div className="section-label">practical experience</div>
      </Reveal>
      <Timeline items={PRACTICAL} startIndex={1} />

      <div className="resume-cols" style={{ marginTop: 44 }}>
        <Reveal variant="left">
          <div className="card">
            <div className="section-label">education</div>
            <div className="edu-degree">BSc Computer Science</div>
            <div className="edu-meta">University of West London</div>
            <div className="edu-meta">Sep 2023 — May 2025 · Graduated May 2025</div>
          </div>
        </Reveal>

        <Reveal variant="right" delay={160}>
          <div className="card">
            <div className="section-label">certifications</div>
            {CERTS.map((c) => (
              <div className="cert" key={c.name}>
                <span className="cert-name">{c.name}</span>
                <span className={`cert-status ${c.cls}`}>{c.status}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
