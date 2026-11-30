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

const skills = [
  ['Programming', 'Python, C, C++'],
  ['ML & deep learning', 'NumPy, pandas, PyTorch, scikit-learn, neural networks, model training and evaluation'],
  ['Generative AI', 'LLMs, transformers, retrieval-augmented generation (RAG), vector databases (ChromaDB), MCP, agentic AI'],
  ['Web technologies', 'HTML, CSS, JavaScript, Flask, MySQL, PostgreSQL, JWT'],
  ['Cryptography & security', 'Lattice-based post-quantum cryptography, Saber KEM'],
  ['Developer tools', 'Git, GitHub, Docker'],
  ['Core subjects', 'Data structures and algorithms, computer networks, operating systems, database management systems, object-oriented programming, software engineering, system design']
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
        <p className="mono kicker"><b/> Software engineer</p>
        <h1 id="name" aria-label="Aftab Raza"><span>Aftab</span><span>Raza<span className="period">.</span></span></h1>
        <p className="lede">I’m a software engineer pursuing an M.Tech in Cybersecurity at NIT Patna. I use Python, data structures, and machine learning to build tools for everyday problems.</p>
        <div className="actions"><a className="button" href="#work">Explore my work <Arrow/></a><a className="text-link" href={github}>GitHub <Arrow diagonal/></a></div>
      </div>
      <figure className="plate"><div className="art"><img src="/silver-knot.webp" width="960" height="960" alt="A ribbed silver trefoil knot reflecting a streak of electric blue"/><span className="register tl"/><span className="register tr"/><span className="register bl"/><span className="register br"/></div><figcaption><span>Fig. 01</span><span>Trefoil study</span></figcaption></figure>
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
      <dl>{skills.map(([category, items]) => <div key={category}><dt>{category}</dt><dd>{items}</dd></div>)}</dl>
    </section>
    <section className="section about" id="about"><p className="mono section-label">03 / About</p>
      <div><h2>Beyond the code<span>.</span></h2>
        <p>I’m Aftab Raza. I earned my B.Tech in Computer Science and Engineering at Maulana Azad National Urdu University, Hyderabad, in 2025. I’m now pursuing my M.Tech in Cybersecurity at NIT Patna, where I study how connected devices authenticate users.</p>
        <p>Some of my projects start with a small frustration. After a shared expense, the total on a receipt tells you very little about who still owes what. I built Paylet to record the expense, split it, and keep track of the balance.</p>
        <p>WiFi Switcher started on campus. I wanted to use college Wi-Fi for YouTube and my hotspot for other sites. Once I could describe when I needed each connection, I could write a tool to make that switch for me.</p>
      </div>
    </section>
    <footer id="contact"><p className="mono section-label">04 / Contact</p><h2>Let’s talk<span>.</span></h2><p>For software roles, research collaborations, or a question about my work.</p><a className="button" href={linkedin}>Connect on LinkedIn <Arrow diagonal/></a><div className="foot mono"><span>© Aftab Raza</span><a href={github}>GitHub ↗</a><a href="#top">Back to top ↑</a></div></footer>
  </main>;
}
