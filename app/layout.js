import Logo from './_components/Logo';
import Navigation from './_components/Navigation';
import '@/app/_styles/globals.css';

export const metadata = {
  title: {
    template: '%s | The Wild Oasis',
    default: 'Welcome / The Wild Oasis',
  },
  description:
    'Luxurious cabin hotel, located in the heart of the Italian Dolomites, surronded by beautiful mountains nad dar forests',
  icons: { icon: '/icon.ico' },
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body className='bg-primary-950 text-primary-100 min-h-screen flex flex-col'>
        <header>
          <Logo />
        </header>
        <Navigation /> <main>{children}</main>
        <footer>
          <p>© 2027 The Wild Oasis.</p>
        </footer>
      </body>
    </html>
  );
}
