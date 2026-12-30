import Reveal from '../components/Reveal'

const FACTS = [
  { k: 'name:', v: 'Ashir Ali KP' },
  { k: 'role:', v: 'Cybersecurity Researcher' },
  { k: 'focus:', v: 'SecOps · Penetration Testing' },
  { k: 'location:', v: 'Malappuram, Kerala, India' },
  { k: 'degree:', v: 'BSc Computer Science' },
  { k: 'status:', v: 'Open to opportunities' },
]

export default function About() {
  return (
    <section className="page fade-in">
      <Reveal variant="up">
        <header className="page-header">
          <span className="prompt">cat about.md</span>
          <h1>
            About <span className="accent">Me</span>
          </h1>
          <p>Cybersecurity professional driven by curiosity, powered by coffee, secured by defense-in-depth.</p>
        </header>
      </Reveal>

      <div className="about-grid">
        <Reveal variant="left" delay={120}>
          <div className="card about-body">
            <div className="section-label">whoami</div>
            <p>
              I'm a <strong>cybersecurity researcher</strong> with a BSc in Computer Science and
              hands-on training in <strong>Security Operations</strong> and{' '}
              <strong>Penetration Testing</strong>. My work centers on vulnerability assessment,
              web application security, network scanning, security monitoring, SIEM, and
              incident response.
            </p>
            <p>
              I'm proficient in <strong>Kali Linux</strong> and a wide arsenal of security tools —
              including Nmap, Wireshark, Metasploit, Burp Suite, SQLMap, Hydra, Wazuh, and Splunk —
              and I keep my skills sharp through <strong>CTFs, Hack The Box, and TryHackMe</strong>,
              with solid knowledge of the <strong>OWASP Top 10</strong> and{' '}
              <strong>Active Directory</strong>.
            </p>
            <p>
              I'm currently seeking a <strong>Security Analyst</strong> or{' '}
              <strong>Junior Penetration Tester</strong> role where I can apply practical
              cybersecurity skills, keep learning, and contribute to a team that takes
              defense seriously.
            </p>
          </div>
        </Reveal>

        <Reveal variant="right" delay={280}>
          <div className="card">
            <div className="section-label">quick facts</div>
            <ul className="fact-list">
              {FACTS.map(({ k, v }) => (
                <li key={k}>
                  <span className="k">{k}</span>
                  <span className="v">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
