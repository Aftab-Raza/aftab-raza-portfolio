import './style.css';
import BinaryIntro from './BinaryIntro';

export const metadata = {
  icons: { icon: '/ar-monogram.svg' },
  title: 'AR portfolio',
  description: 'Software, machine learning and cybersecurity research by Aftab Raza, M.Tech student at NIT Patna.'
};

export default function Layout({ children }) {
  return <html lang="en"><body><BinaryIntro/>{children}</body></html>;
}
