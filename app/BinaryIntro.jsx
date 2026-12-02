const introSetup = `
try {
  if (!location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches && !sessionStorage.getItem('ar-intro')) {
    sessionStorage.setItem('ar-intro', 'seen');
    document.documentElement.classList.add('play-intro');
  }
} catch {}
`;

export function IntroSetup() {
  return <script dangerouslySetInnerHTML={{ __html: introSetup }} />;
}

export default function BinaryIntro() {
  return <div className="binary-intro" aria-hidden="true">
    <img src="/ar-monogram.svg" alt="" width="82" height="50"/>
    <span className="intro-name"/>
  </div>;
}
