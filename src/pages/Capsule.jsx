import Polaroid from '../components/Polaroid.jsx'
import { ImageSlot } from '../components/Layout.jsx'
import { Link } from '../lib/router.jsx'
import { CAPSULES } from '../data/catalog.js'
import { capsulePath, getArtist, getCapsule, longestWord, modelsOf } from '../lib/catalog.js'
import { CapsuleCover } from './Capsules.jsx'
import NotFound from './NotFound.jsx'

/* Página de cápsula — mesma estrutura para todas:
   1. A história   2. O artista   3. Os modelos (polaroids) */
export default function Capsule({ id }) {
  const c = getCapsule(id)
  if (!c) return <NotFound />
  const artist = getArtist(c.artistId)
  const models = modelsOf(c.id)
  const i = CAPSULES.indexOf(c)
  const next = CAPSULES[(i + 1) % CAPSULES.length]
  const special = c.type === 'edicao-especial'

  return (
    <main className="page capsule" id="conteudo" style={{ '--accent': c.theme.accent, '--cap-sky': c.theme.sky }}>
      {/* 1 — A história */}
      <section className="cap-block cap-story" aria-labelledby="historia">
        <div className="cap-hero">
          <div className="cap-hero-text">
            <Link to="/capsulas" className="back">← Cápsulas</Link>
            <p className="cap-number">
              {special ? `Edição especial ${c.number}` : `Cápsula #${c.number}`}
              {special && c.partner ? ` · com ${c.partner.name}` : ''}
            </p>
            <h1 className="cap-title" style={{ '--len': longestWord(c.name) }}>{c.name}</h1>
            <p className="cap-concept">{c.concept}</p>
          </div>
          <CapsuleCover capsule={c} className="cap-hero-cover" />
        </div>
        <div className="cap-story-body">
          <h2 className="eyebrow" id="historia">A história</h2>
          <div className="cap-story-text">
            {c.story.map((p, k) => (
              <p key={k} className={k === 0 ? 'statement' : ''}>
                {p}
              </p>
            ))}
          </div>
          <div className="cap-story-images">
            {c.images.map((img, k) => (
              <ImageSlot key={k} {...img} ratio={k % 2 ? '1/1' : '4/5'} />
            ))}
          </div>
        </div>
      </section>

      {/* 2 — O artista */}
      <section className="cap-block cap-artist" aria-labelledby="artista">
        <ImageSlot src={artist.photo} caption={null} ratio="3/4" className="artist-photo" />
        <div className="artist-text">
          <h2 className="eyebrow" id="artista">O artista</h2>
          <p className="artist-name">{artist.name}</p>
          <p>{artist.bio}</p>
          <p className="muted">{artist.universe}</p>
          {artist.instagram && (
            <a className="text-link" href={artist.instagram.url} target="_blank" rel="noreferrer">
              {artist.instagram.handle} no Instagram ↗
            </a>
          )}
        </div>
      </section>

      {/* 3 — Os modelos */}
      <section className="cap-block cap-models" aria-labelledby="modelos">
        <div className="models-head">
          <h2 className="eyebrow" id="modelos">Os modelos</h2>
          <span className="muted">
            {models.length} {models.length === 1 ? 'modelo' : 'modelos'} · edição limitada
          </span>
        </div>
        <div className={`polaroids n-${Math.min(models.length, 3)}`}>
          {models.map((m) => (
            <Polaroid key={m.id} model={m} capsule={c} />
          ))}
        </div>
      </section>

      {next && next.id !== c.id && (
        <Link to={capsulePath(next)} className="next-cap">
          <span className="muted">Próxima cápsula</span>
          <span className="next-name" style={{ '--len': longestWord(next.name) }}>
            {next.name}
            <sup>{next.number}</sup>
          </span>
        </Link>
      )}
    </main>
  )
}
