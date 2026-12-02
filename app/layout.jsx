import './style.css';
import PointerEffects from './PointerEffects';
import BinaryIntro, { IntroSetup } from './BinaryIntro';

export const metadata = {
  icons: { icon: '/ar-monogram.svg' },
  title: 'AR portfolio',
  description: 'Software, machine learning and cybersecurity research by Aftab Raza, M.Tech student at NIT Patna.'
};

export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning><head><IntroSetup/></head><body><BinaryIntro/>{children}<PointerEffects/></body></html>;
}


