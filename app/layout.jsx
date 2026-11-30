import './style.css';

export const metadata = {
  title: 'Aftab Raza — Software Developer',
  description: 'Software, machine learning and cybersecurity research by Aftab Raza, M.Tech student at NIT Patna.'
};

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
