import { Link } from '../lib/router.jsx'

export default function NotFound() {
  return (
    <main className="page" id="conteudo">
      <header className="page-intro">
        <h1 className="eyebrow">Página não encontrada</h1>
        <p className="statement">Esta página esgotou — ou nunca existiu.</p>
        <Link to="/" className="text-link">Voltar à loja →</Link>
      </header>
    </main>
  )
}
