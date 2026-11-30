const github = 'https://github.com/Aftab-Raza';
const linkedin = 'https://www.linkedin.com/in/aftabinhustle/';
const projects = [
  ['MobileGuard', 'Machine learning', 'A Python engine that scores mobile money transfers for fraud risk using the PaySim dataset.', 'mobileguard-fraud-detection'],
  ['WiFi Switcher', 'Automation', 'A utility I built around campus life. It switches between the NIT Patna network and a personal hotspot according to the site being browsed.', 'Wifi_Switcher'],
  ['IoT authentication', 'Cryptography', 'A notebook exploring post-quantum authentication for connected healthcare devices.', 'A-Post-Quantum-Compliant-Authentication-Scheme-for-IoT-Healthcare-Systems'],
  ['Encrypted Chat', 'Software development', 'A Python chat application for exchanging encrypted messages in real time.', 'Encrypted_chat_app']
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '↓'}</span>;
}
export default function Home() {
  return <main id="top">
    <a className="skip" href="#work">Skip to selected work</a>
    <header><a className="brand" href="#top"><i aria-hidden="true">a/r</i> Aftab Raza</a>
      <nav aria-label="Primary"><a href="#work">Work</a><a href="#about">About</a><a className="nav-contact" href="#contact">Contact <Arrow diagonal/></a></nav>
    </header>
    <section className="hero" aria-labelledby="name">
      <div className="intro">
        <p className="mono kicker"><b/> Software developer</p>
        <h1 id="name" aria-label="Aftab Raza"><span>Aftab</span><span>Raza<span className="period">.</span></span></h1>
        <p className="lede">I build software with machine learning and research how connected systems establish trust.</p>
        <div className="actions"><a className="button" href="#work">Explore my work <Arrow/></a><a className="text-link" href={github}>GitHub <Arrow diagonal/></a></div>
      </div>
      <figure className="plate"><div className="art"><img src="/silver-knot.webp" width="960" height="960" alt="A ribbed silver trefoil knot reflecting a streak of electric blue"/><span className="register tl"/><span className="register tr"/><span className="register bl"/><span className="register br"/></div><figcaption><span>Fig. 01</span><span>Trefoil study</span></figcaption></figure>
    </section>
    <div className="meta mono"><span>Patna, India</span><span>Software <em>/</em> Machine learning <em>/</em> Security</span><a href="#work" aria-label="Scroll to selected work">Scroll ↓</a></div>
    <section id="work" className="section"><p className="mono section-label">01 / Work</p><div className="section-head"><h2>Selected work<span>.</span></h2><a className="text-link" href={github+'?tab=repositories'}>All repositories <Arrow diagonal/></a></div>
      {projects.map(([name, type, desc, repo], i) => <a className="project" key={repo} href={github+'/'+repo}><span className="mono num">0{i+1}</span><div className="project-title"><small className="mono">{type}</small><h3>{name}</h3></div><p>{desc}</p><span className="circle"><Arrow diagonal/></span></a>)}
    </section>
    <section className="section about" id="about"><p className="mono section-label">02 / About</p><div><h2>Beyond the code<span>.</span></h2><p>I’m Aftab, an M.Tech student in cybersecurity at NIT Patna. A practical problem on campus led me to build WiFi Switcher. A different question drives my research: how can a server verify who is asking to connect?</p><p>My M.Tech work studies SKEBA and proposes a client authentication step for the protocol. Alongside that research, I build machine learning tools for problems like spotting risky mobile payments.</p></div></section>
    <footer id="contact"><p className="mono section-label">03 / Contact</p><h2>Let’s talk<span>.</span></h2><p>For software roles, research collaborations, or a question about my work.</p><a className="button" href={linkedin}>Connect on LinkedIn <Arrow diagonal/></a><div className="foot mono"><span>© Aftab Raza</span><a href={github}>GitHub ↗</a><a href="#top">Back to top ↑</a></div></footer>
  </main>;
}
