import { RouterProvider, useRoute } from './lib/router.jsx'
import { CartProvider } from './lib/cart.jsx'
import { Header, Footer } from './components/Layout.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import { Home, Shop } from './pages/Shop.jsx'
import { Capsules, Editions, CollectionPage } from './pages/Collections.jsx'
import Product from './pages/Product.jsx'
import About from './pages/About.jsx'
import Checkout from './pages/Checkout.jsx'
import NotFound from './pages/NotFound.jsx'

function Page() {
  const { name, param } = useRoute()
  let view
  switch (name) {
    case 'inicio': view = <Home />; break
    case 'loja': view = <Shop />; break
    case 'capsulas': view = <Capsules />; break
    case 'capsula': view = <CollectionPage type="capsula" id={param} />; break
    case 'edicoes': view = <Editions />; break
    case 'edicao': view = <CollectionPage type="edicao" id={param} />; break
    case 'produto': view = <Product id={param} />; break
    case 'sobre': view = <About />; break
    case 'checkout': view = <Checkout />; break
    default: view = <NotFound />
  }
  return (
    <main className="page" key={`${name}-${param || ''}`}>
      {view}
    </main>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <Header />
        <Page />
        <Footer />
        <CartDrawer />
      </CartProvider>
    </RouterProvider>
  )
}
