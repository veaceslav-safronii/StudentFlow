import { Poppins } from 'next/font/google'
import { Agbalumo } from 'next/font/google'
 
export const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '700'],
  style: 'normal'
})

export const agbalumo = Agbalumo({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400'],
  style: 'normal'
})
