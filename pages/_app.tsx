import '../styles/globals.css'
import type { AppProps } from 'next/app'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    // Check if there's any container div here with style props
    <Component {...pageProps} />
  )
}

export default MyApp
