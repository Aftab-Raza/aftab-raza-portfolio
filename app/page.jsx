import Trefoil from './Trefoil';
import SkillCards from './SkillCards';

const github = 'https://github.com/Aftab-Raza';
const linkedin = 'https://www.linkedin.com/in/aftabinhustle/';
const projects = [
  ['Paylet', 'Full-stack engineering', 'Track expenses, split shared bills, and keep a record of who owes whom. An AI assistant lets you enter expenses in everyday language.', 'Paylet'],
  ['RAGEval', 'Generative AI', 'Test a retrieval-augmented generation pipeline against your documents. RAGEval uses RAGAS and DeepEval to check what the retriever found and whether the answer follows from that evidence.', 'RAGEvaled'],
  ['WiFi Switcher', 'Campus automation', 'Switch between the NIT Patna network and a personal hotspot automatically, based on which site you open.', 'Wifi_Switcher'],
  ['VisionTrack', 'Multi-object tracking', 'Track objects across video frames with YOLO, ByteTrack, and OpenCV. Persistent IDs make it possible to trace each object’s path.', 'VisionTrack-Multi-Object-Tracking'],
  ['MobileGuard', 'Fraud detection', 'Score mobile money transfers for fraud risk using machine learning and the PaySim dataset.', 'mobileguard-fraud-detection']
];

const otherRepos = [
  ['Post-quantum authentication for healthcare IoT', 'A-Post-Quantum-Compliant-Authentication-Scheme-for-IoT-Healthcare-Systems'],
  ['Lattice-based client authentication', 'Client-Authentication-Protocol-Using-Lattice-Based-Post-Quantum-Cryptography'],
  ['SKEBA', 'SKEBA'], ['SKEBA2', 'SKEBA2'], ['Encrypted Chat', 'Encrypted_chat_app'],
  ['T5 Text Summariser', 'Text_Summariser_using_T5'], ['RAG Pipeline', 'RAG_pipeline'],
  ['LLM Assistant', 'AI-Assistant-with-LLM'], ['Careerly', 'careerly'],
  ['UNiMarker', 'UNiMarker'], ['UniMarker Attendance System', 'unimarker-attendance-system'],
  ['Netflix Data Analysis', 'Netfix-Data-Analysis'], ['Neat Code', 'Neat_code-A-swach-bharat-mission-app'],
  ['Rock Paper Scissors', 'Game---rock-paper-scissor'], ['Calculator', 'Calculator']
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '↓'}</span>;
}
export default function Home() {
  return <main id="top">
    <a className="skip" href="#work">Skip to selected work</a>
    <header><a className="brand" href="#top"><img className="ar-mark" src="/ar-monogram.svg" alt="" width="48" height="30"/> Aftab Raza</a>
      <nav aria-label="Primary"><a href="#work">Work</a><a href="#about">About</a><a className="nav-contact" href="#contact">Contact <Arrow diagonal/></a></nav>
    </header>
    <section className="hero" aria-labelledby="name">
      <svg className="hero-traces" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {['M1000 12 H863 L838 37 H697', 'M0 490 H198 L218 470 H342'].map(path => (
          <g key={path}>
            <path d={path}/>
            <path d={path} className="trace-signal" pathLength="100"/>
          </g>
        ))}
      </svg>
      <div className="intro">
        <p className="mono kicker"><span className="role-reveal"><span>Software Engineer</span></span></p>
        <h1 id="name"><span>Hi, I’m</span><span>Aftab<span className="period">.</span></span></h1>
        <p className="lede">M.Tech student in <strong>Cybersecurity</strong> at <strong>NIT Patna</strong> with a strong foundation in programming, research, software development, and problem-solving using programming skills. Have hands on experience in building practical applications and exploring new technologies, with a keen interest in developing efficient solutions to real world problems.</p>
        <div className="actions"><a className="button" href="#work">Explore my work <Arrow/></a><a className="text-link" href="/Aftab-Raza-Resume.pdf" download>Download résumé <Arrow/></a></div>
      </div>
      <Trefoil/>
    </section>
    <div className="meta mono"><span>Patna, India</span><span>Software <em>/</em> Machine learning <em>/</em> Security</span><a href="#work" aria-label="Scroll to selected work">Scroll ↓</a></div>
    <section id="work" className="section">
      <p className="mono section-label">01 / Work</p>
      <div className="section-head"><h2>Selected work<span>.</span></h2></div>
      {projects.map(([name, type, description, repo], index) => (
        <article className="project" key={repo}>
          <span className="mono num">0{index + 1}</span>
          <div className="project-title"><small className="mono">{type}</small><h3>{name}</h3></div>
          <p>{description}</p>
          <div className="project-links">
            {repo === 'Paylet' && <a href="https://paylet-iota.vercel.app/" aria-label="Open Paylet app">Open app <Arrow diagonal/></a>}
            <a href={github + '/' + repo} aria-label={name + ' on GitHub'}>GitHub <Arrow diagonal/></a>
          </div>
        </article>
      ))}
      <details className="more-work">
        <summary>See more <span className="mono">({otherRepos.length} repositories)</span></summary>
        <ul>{otherRepos.map(([label, repo]) => <li key={repo}><a href={github + '/' + repo}>{label} <Arrow diagonal/></a></li>)}</ul>
      </details>
    </section>
    <section id="skills" className="section skills">
      <p className="mono section-label">02 / Skills</p>
      <h2>Technical skills<span>.</span></h2>
      <SkillCards/>
    </section>
    <section className="section about" id="about"><p className="mono section-label">03 / About</p>
      <div className="about-story"><h2>Beyond the code<span>.</span></h2>
        <p className="about-opening">What happens between asking a question and getting an answer? Sometimes I follow the request through a network. Sometimes I follow an AI answer back to the documents it came from.</p>
        <details className="story-disclosure"><summary><span className="read-story">Read my story</span><span className="close-story">Show less</span></summary><div className="story-body">
        <p>My path into software engineering began at Maulana Azad National Urdu University in Hyderabad, where I earned my B.Tech in Computer Science and Engineering. Writing programs in C, C++, and Python taught me to break a problem into smaller pieces. Studying algorithms, operating systems, networks, and databases helped me see how those pieces work together.</p>
        <p>I’m now pursuing an M.Tech in Cybersecurity at NIT Patna. My research looks at a question behind every connection: how does a server verify who is asking to connect? On campus, a simpler networking problem led me to build WiFi Switcher so I could stop switching connections by hand.</p>
        <p>My interest in AI and machine learning also starts with practical questions. With Paylet, I wanted to log a shared expense simply by describing it. With RAGEval, I wanted to know whether the documents an AI system retrieves actually support the answer it gives.</p>
      </div></details></div>
    </section>
    <section className="section education" id="education">
      <p className="mono section-label">04 / Education</p>
      <h2>Education<span>.</span></h2>
      <div className="degrees">
        <article><img src="/nit-patna.png" width="80" height="80" alt="NIT Patna emblem" loading="lazy"/>
          <div><small className="mono">2025 – Present</small><h3>M.Tech in Cybersecurity</h3><p><a href="https://www.nitp.ac.in/">National Institute of Technology Patna ↗</a></p></div>
        </article>
        <article><img src="/manuu.png" width="80" height="80" alt="MANUU emblem" loading="lazy"/>
          <div><small className="mono">2021 – 2025</small><h3>B.Tech in Computer Science and Engineering</h3><p><a href="https://manuu.edu.in/">Maulana Azad National Urdu University, Hyderabad ↗</a></p></div>
        </article>
      </div>
    </section>
    <section className="section honors" id="achievements"><p className="mono section-label">05 / Recognition</p>
      <h2>Achievements &amp; leadership<span>.</span></h2>
      <dl>
        <div><dt>GATE 2025</dt><dd>Qualified in Computer Science and Information Technology</dd></div>
        <div><dt>Cambridge English Assessment</dt><dd>CEFR A2</dd></div>
        <div><dt>Volunteering Certification</dt><dd>London Metropolitan University</dd></div>
        <div><dt>Campus Ambassador</dt><dd>VIT</dd></div>
      </dl>
    </section>
    <section className="section music-section" id="music" aria-label="My music">
      <p className="mono section-label">06 / Music</p>
      <details className="fold">
        <summary><h2>My music<span>.</span></h2></summary>
        <section aria-label="Music profiles" className="music-panel">
          <p>Outside of engineering, I’m a musician.</p>
          <a href="https://open.spotify.com/artist/2zsijwoHJKhocp9irolQCK?si=G5xJO0GBQO-4zUFfPVtx9Q">Spotify <Arrow diagonal/></a>
          <a href="https://www.youtube.com/@aftabmusic808">YouTube <Arrow diagonal/></a>
        </section>
      </details>
    </section>
    <footer id="contact"><p className="mono section-label">07 / Contact</p>
      <div className="contact-main"><img className="portrait" src="/aftab-raza.jpg" width="150" height="150" alt="Aftab Raza" loading="lazy"/>
        <div><h2>Let’s talk<span>.</span></h2><p>For software engineering roles, research collaborations, or questions about my projects.</p>
        <div className="contact-actions">
          <a className="button email" href="mailto:aftabraza.ark16@gmail.com">aftabraza.ark16@gmail.com <Arrow diagonal/></a>
          <a className="button contact-secondary" href={linkedin}>LinkedIn <Arrow diagonal/></a>
        </div></div>
      </div>
      <div className="foot mono"><span>© Aftab Raza</span><a href="/Aftab-Raza-Resume.pdf" download>Résumé ↓</a><a href={github}>GitHub ↗</a><a href="#top">Back to top ↑</a></div>
    </footer>
  </main>;
}




