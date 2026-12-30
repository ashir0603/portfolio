import Reveal from '../components/Reveal'

const SKILL_GROUPS = [
  {
    title: 'Offensive Security',
    skills: ['Penetration Testing', 'Web Application Security', 'Network Reconnaissance', 'Vulnerability Assessment', 'OWASP Top 10', 'Active Directory'],
  },
  {
    title: 'Defensive Security',
    skills: ['Security Monitoring', 'Incident Response', 'Threat Detection', 'SIEM / SOC Operations', 'Network Traffic Analysis', 'Security Analysis'],
  },
  {
    title: 'Foundations',
    skills: ['TCP/IP Networking', 'Linux / Kali Linux', 'Network Security', 'Linux-based Security Testing'],
  },
]

const TOOLS = [
  { name: 'Nmap', icon: '🔍' },
  { name: 'Metasploit', icon: '💥' },
  { name: 'Burp Suite', icon: '🕷️' },
  { name: 'Wireshark', icon: '🦈' },
  { name: 'SQLMap', icon: '🗄️' },
  { name: 'Netcat', icon: '📮' },
  { name: 'Hydra', icon: '🐍' },
  { name: 'Gobuster', icon: '🚪' },
  { name: 'Nikto', icon: '🦉' },
  { name: 'Wpscan', icon: '📝' },
  { name: 'Wazuh', icon: '🛡️' },
  { name: 'Splunk', icon: '📊' },
  { name: 'Kali Linux', icon: '🐉' },
]

export default function Skills() {
  return (
    <section className="page fade-in">
      <Reveal variant="up">
        <header className="page-header">
          <span className="prompt">ls ./skills --group-by category</span>
          <h1>
            Skills &amp; <span className="accent">Services</span>
          </h1>
          <p>The capabilities I bring to a security team, and the tools I use to get the job done.</p>
        </header>
      </Reveal>

      <div className="skills-grid" style={{ marginBottom: 28 }}>
        {SKILL_GROUPS.map((group, i) => (
          <Reveal key={group.title} variant="up" delay={i * 160}>
            <div className="card">
              <div className="section-label">{group.title}</div>
              <div className="skill-chips">
                {group.skills.map((s) => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal variant="up" delay={200}>
        <div className="card">
          <div className="section-label">toolbelt</div>
          <div className="tools-grid">
            {TOOLS.map((t, i) => (
              <Reveal key={t.name} variant="scale" delay={i * 60} threshold={0.2}>
                <div className="tool">
                  <span className="tool-icon">{t.icon}</span>
                  {t.name}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
