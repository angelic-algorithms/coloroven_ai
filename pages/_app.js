import localFont from 'next/font/local';
import '../styles/globals.css';

// Kept in the project so builds never depend on Google Fonts. Both are variable
// fonts (Latin characters only), so one file covers every weight in its range.
const display = localFont({
  src: [
    { path: '../public/fonts/fraunces-latin.woff2', weight: '500 700', style: 'normal' },
    { path: '../public/fonts/fraunces-italic-latin.woff2', weight: '500 700', style: 'italic' },
  ],
  variable: '--font-display',
  adjustFontFallback: 'Times New Roman',
});

const body = localFont({
  src: '../public/fonts/plus-jakarta-sans-latin.woff2',
  weight: '400 700',
  style: 'normal',
  variable: '--font-body',
});

export default function App({ Component, pageProps }) {
  return (
    <main className={`${display.variable} ${body.variable}`}>
      <Component {...pageProps} />
    </main>
  );
}
