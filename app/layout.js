import { Bebas_Neue, Barlow, Barlow_Condensed } from 'next/font/google'
import './globals.css'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})

const barlow = Barlow({
  weight: ['300', '400', '500', '600', '700', '900'],
  subsets: ['latin'],
  variable: '--font-barlow',
  display: 'swap',
})

const barlowCondensed = Barlow_Condensed({
  weight: ['400', '600', '700', '900'],
  subsets: ['latin'],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

export const metadata = {
  title: 'Muhammad Junaid Nazir – Full Stack AI Developer',
  description:
    'Full Stack AI Developer specializing in Next.js, Python, AI/ML, and cloud deployments. Building innovative web and AI solutions.',
  keywords: ['Full Stack Developer', 'AI Developer', 'Next.js', 'Python', 'React', 'Pakistan'],
  authors: [{ name: 'Muhammad Junaid Nazir' }],
  openGraph: {
    title: 'Muhammad Junaid Nazir – Full Stack AI Developer',
    description: 'Passionate about creating intuitive and engaging user experiences.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${barlow.variable} ${barlowCondensed.variable}`}>
      <body>{children}</body>
    </html>
  )
}