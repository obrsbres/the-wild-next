import Logo from './components/Logo';
import Navigation from './components/Navigation';

export const metadata = {
  title: 'The Wild Oasis',
  description: 'Welcome to paradise',
  icons: { icon: '/icon.ico' },
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body>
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
