import HandArrow from '../components/HandArrow.jsx'

export default function NotFound() {
  return (
    <section className="band page-head">
      <div className="wrap">
        <p className="hand note-blue">ops…</p>
        <h1 className="h1">Esta página esgotou.</h1>
        <p className="lead">Ou talvez nunca tenha existido. Qui vivra verra.</p>
        <a href="#inicio" className="text-link">
          Voltar ao perchero <HandArrow dir="right" />
        </a>
      </div>
    </section>
  )
}
