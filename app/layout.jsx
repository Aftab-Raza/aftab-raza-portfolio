import './style.css';

export const metadata = {
  icons: { icon: '/ar-monogram.svg' },
  title: 'Aftab Raza — Software Engineer',
  description: 'Software, machine learning and cybersecurity research by Aftab Raza, M.Tech student at NIT Patna.'
};

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
