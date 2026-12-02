'use client';

import { Fragment, useState } from 'react';
import './skills.css';

const groups = [
  ['Programming', [
    ['Python', 'python', ['Paylet', 'VisionTrack-Multi-Object-Tracking']], ['C', 'c'], ['C++', 'cplusplus']
  ]],
  ['ML & deep learning', [
    ['NumPy', 'numpy'], ['pandas', 'pandas'], ['PyTorch', 'pytorch'], ['scikit-learn', 'scikitlearn'],
    ['Neural networks', ':network'], ['Model training and evaluation', ':chart']
  ]],
  ['Generative AI', [
    ['LLMs', ':text'], ['Transformers', ':layers'], ['Retrieval-augmented generation (RAG)', ':search', ['RAGEvaled']],
    ['Vector databases (ChromaDB)', 'chroma'], ['MCP', 'modelcontextprotocol'], ['Agentic AI', ':network']
  ]],
  ['Web technologies', [
    ['HTML', 'html5'], ['CSS', 'css'], ['JavaScript', 'javascript'], ['Flask', 'flask'],
    ['MySQL', 'mysql'], ['PostgreSQL', 'postgresql'], ['JWT', 'jsonwebtokens']
  ]],
  ['Cryptography & security', [
    ['Lattice-based post-quantum cryptography', ':grid'], ['Saber KEM', ':key']
  ]],
  ['Developer tools', [['Git', 'git'], ['GitHub', 'github'], ['Docker', 'docker']]],
  ['Core subjects', [
    ['Data structures and algorithms', ':tree'], ['Computer networks', ':network'], ['Operating systems', ':window'],
    ['Database management systems', ':database'], ['Object-oriented programming', ':cube'],
    ['Software engineering', ':code'], ['System design', ':tree']
  ]]
];

const paths = {
  network: 'M5 6h5m4 0h5M5 7l6 10m2 0 6-10 M2 4h5v5H2z M17 4h5v5h-5z M10 16h5v5h-5z',
  chart: 'M3 3v18h18 M7 16l4-6 4 2 6-8',
  text: 'M3 4h18v13H9l-5 4v-4H3z M7 8h10M7 12h7',
  layers: 'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0z M15 15l6 6',
  grid: 'M7 3v18m5-18v18m5-18v18M3 7h18M3 12h18M3 17h18',
  key: 'M12 8a5 5 0 1 1-10 0 5 5 0 0 1 10 0z M11 11l10 10m-4-4 3-3',
  tree: 'M9 2h6v5H9z M12 7v5M5 16v-4h14v4 M2 16h6v5H2z M16 16h6v5h-6z',
  window: 'M2 4h20v16H2z M2 9h20M5 7h2',
  database: 'M20 6c0 4-16 4-16 0s16-4 16 0z M4 6v12c0 4 16 4 16 0V6 M4 12c0 4 16 4 16 0',
  cube: 'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10',
  code: 'M8 6l-6 6 6 6m8-12 6 6-6 6m-3-15-2 18'
};

const repoNames = {Paylet: 'Paylet', 'VisionTrack-Multi-Object-Tracking': 'VisionTrack', RAGEvaled: 'RAGEval'};

function Mark({ icon }) {
  if (!icon.startsWith(':')) return <img src={'/skills/' + icon + '.svg'} alt="" width="30" height="30"/>;
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"><path d={paths[icon.slice(1)]}/></svg>;
}

export default function SkillCards() {
  const [open, setOpen] = useState(null);
  return <div className="skill-browser">
    {Array.from({length: Math.ceil(groups.length / 2)}, (_, row) => (
      <div className="skill-pair" key={row}>
        {groups.slice(row * 2, row * 2 + 2).map(([name, items], column) => {
          const index = row * 2 + column;
          const expanded = open === index;
          return <Fragment key={name}>
            <h3 className="skill-heading">
              <button type="button" id={'category-' + index} aria-expanded={expanded} aria-controls={'skills-' + index} onClick={() => setOpen(expanded ? null : index)}>
                <span>{name}</span><small className="mono">{items.length} skills</small><b aria-hidden="true">{expanded ? '−' : '+'}</b>
              </button>
            </h3>
            <div id={'skills-' + index} className="skill-panel" role="region" aria-labelledby={'category-' + index} hidden={!expanded}>
              <ul>{items.map(([label, icon, repos]) => <li key={label}>
                <Mark icon={icon}/><span>{label}</span>
                {repos && <div className="skill-repos">{repos.map(repo => <a key={repo} href={'https://github.com/Aftab-Raza/' + repo}>{repoNames[repo]} ↗</a>)}</div>}
              </li>)}</ul>
            </div>
          </Fragment>;
        })}
      </div>
    ))}
  </div>;
}
