import { useEffect } from 'react'
import { RouterProvider, useRouter } from './lib/router.jsx'
import { StoreProvider, useStore } from './lib/store.jsx'
import { Header, Footer } from './components/Layout.jsx'
import ProductPanel from './components/ProductPanel.jsx'
import Bag from './components/Bag.jsx'
import Home from './pages/Home.jsx'
import Capsules from './pages/Capsules.jsx'
import Capsule from './pages/Capsule.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'

const TITLES = { '/': 'Loja', '/capsulas': 'Cápsulas', '/sobre-nos': 'Sobre nós' }

function Page() {
  const { path } = useRouter()
  const clean = path.replace(/\/+$/, '') || '/'
  useEffect(() => {
    document.title = `${TITLES[clean] || 'Cápsula'} — Vivra Verra`
  }, [clean])

  if (clean === '/') return <Home />
  if (clean === '/capsulas') return <Capsules />
  if (clean.startsWith('/capsulas/')) return <Capsule key={clean} id={clean.split('/')[2]} />
  if (clean === '/sobre-nos') return <About />
  return <NotFound />
}

function ScrollLock() {
  const { bagOpen, product } = useStore()
  useEffect(() => {
    document.body.classList.toggle('is-locked', !!(bagOpen || product))
  }, [bagOpen, product])
  return null
}

export default function App() {
  return (
    <RouterProvider>
      <StoreProvider>
        <a href="#conteudo" className="skip">Pular para o conteúdo</a>
        <Header />
        <Page />
        <Footer />
        <ProductPanel />
        <Bag />
        <ScrollLock />
      </StoreProvider>
    </RouterProvider>
  )
}
