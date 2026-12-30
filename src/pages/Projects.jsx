import Reveal from '../components/Reveal'

const ASCII = `
  ┌─────────────────────────────┐
  │  ██████╗ ██████╗  ██████╗██╗  ██╗██╗   ██╗███╗   ███╗ │
  │  ██╔══██╗██╔══██╗██╔════╝██║ ██╔╝██║   ██║████╗ ████║ │
  │  ██████╔╝██████╔╝██║     █████╔╝ ██║   ██║██╔████╔██║ │
  │  ██╔═══╝ ██╔══██╗██║     ██╔═██╗ ██║   ██║██║╚██╔╝██║ │
  │  ██║     ██║  ██║╚██████╗██║  ██╗╚██████╔╝██║ ╚═╝ ██║ │
  │  ╚═╝     ╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝ ╚═════╝ ╚═╝     ╚═╝ │
  └─────────────────────────────┘`

export default function Projects() {
  return (
    <section className="page fade-in">
      <Reveal variant="up">
        <header className="page-header">
          <span className="prompt">cd ./projects &amp;&amp; ls -la</span>
          <h1>
            Projects &amp; <span className="accent">Work</span>
          </h1>
          <p>Lab work, CTF write-ups, and security research — currently under construction.</p>
        </header>
      </Reveal>

      <Reveal variant="scale" delay={150} threshold={0.1}>
        <div className="card project-empty">
          <span className="soon-badge">● under construction</span>
          <div className="ascii">{ASCII}</div>
          <h2>New projects incoming…</h2>
          <p>
            I'm currently working on a project. This section will be populated with
            write-ups, tooling, and hands-on security work very soon — check back later.
          </p>
          <div className="terminal" style={{ maxWidth: 520, margin: '0 auto', textAlign: 'left' }}>
            <div className="terminal-bar">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span className="title">projects.sh</span>
            </div>
            <div className="terminal-body">
              <div className="cmd">ls ./projects</div>
              <div className="line">
                total 0<span className="cursor" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
