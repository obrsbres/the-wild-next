import '@/app/_styles/globals.css';

import Header from '@/app/_components/Header';

import { Josefin_Sans } from 'next/font/google';

const josefin = Josefin_Sans({ subsets: ['latin'], display: 'swap' });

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
      <body
        className={`${josefin.className} bg-primary-950 text-primary-100 min-h-screen flex flex-col `}
      >
        <Header />
        <div className='flex-1  px-8 py-12 grid'>
          <main className='max-w-7xl  mx-auto  mt-24 w-full'>{children}</main>
        </div>
        <footer>
          <p>© 2027 The Wild Oasis.</p>
        </footer>
      </body>
    </html>
  );
}
