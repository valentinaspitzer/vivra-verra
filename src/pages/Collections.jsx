import Rack from '../components/Rack.jsx'
import HandArrow from '../components/HandArrow.jsx'
import { ImageSlot, LimitedBadge, Stamp } from '../components/Brand.jsx'
import { PieceIndex } from './Shop.jsx'
import { CAPSULES, EDITIONS } from '../data/catalog.js'
import { collectionRemaining, getArtist, getCapsule, getEdition, productsOf } from '../lib/catalog.js'
import NotFound from './NotFound.jsx'

/* Índice de cápsulas / edições — composição editorial em linhas */
function CollectionIndex({ type, items, title, intro, hand }) {
  const prefix = type === 'edicao' ? 'edicao' : 'capsula'
  return (
    <>
      <section className="band page-head">
        <div className="wrap">
          <p className="hand note-blue">{hand}</p>
          <h1 className="h1">{title}</h1>
          <p className="lead">{intro}</p>
        </div>
      </section>
      <section className="band pt0">
        <div className="wrap col-index">
          {items.map((c, i) => {
            const artist = getArtist(c.artist)
            const left = collectionRemaining(type, c.id)
            return (
              <a key={c.id} href={`#${prefix}-${c.id}`} className={`col-row${i % 2 ? ' is-flip' : ''}`}>
                <ImageSlot src={c.hero.src} caption={null} ratio="5/4" tone={c.id} />
                <div className="col-row-text">
                  <span className="col-number" style={{ color: c.accent }}>
                    {type === 'edicao' ? c.number : `#${c.number}`}
                  </span>
                  <h2 className="h2">{c.name}</h2>
                  <p className="col-tagline">{c.tagline}</p>
                  <dl className="col-meta">
                    {type === 'edicao' && (
                      <>
                        <dt>Em colaboração com</dt>
                        <dd>{c.partner}</dd>
                      </>
                    )}
                    <dt>Artista</dt>
                    <dd>{artist.handle || artist.name}</dd>
                    <dt>Status</dt>
                    <dd>{c.status}</dd>
                  </dl>
                  <LimitedBadge total={c.editionSize} left={left} compact />
                  <span className="text-link">
                    {type === 'edicao' ? 'Ver edição' : 'Entrar na cápsula'} <HandArrow dir="right" />
                  </span>
                </div>
              </a>
            )
          })}
        </div>
      </section>
    </>
  )
}

export function Capsules() {
  return (
    <CollectionIndex
      type="capsula"
      items={CAPSULES}
      title="Cápsulas"
      hand="uma artista, uma história, uma edição"
      intro="Cada cápsula é criada junto a um artista diferente e produzida em quantidade limitada. A marca é o fio condutor; o estilo de cada coleção é do artista."
    />
  )
}

export function Editions() {
  return (
    <CollectionIndex
      type="edicao"
      items={EDITIONS}
      title="Edições especiais"
      hand="quando duas marcas se encontram"
      intro="Colaborações com outras marcas e projetos, desenvolvidas junto a artistas. Edições ainda mais curtas, pensadas para uma causa ou um encontro específico."
    />
  )
}

/* Página individual — usada para cápsulas e edições especiais */
export function CollectionPage({ type, id }) {
  const c = type === 'edicao' ? getEdition(id) : getCapsule(id)
  if (!c) return <NotFound />
  const artist = getArtist(c.artist)
  const products = productsOf(type, id)
  const left = collectionRemaining(type, id)
  const isEd = type === 'edicao'
  const pending = c.status !== 'Disponível'

  return (
    <article className="collection" style={{ '--accent': c.accent }}>
      <section className="band col-hero">
        <div className="wrap col-hero-grid">
          <div className="col-hero-text">
            <a href={isEd ? '#edicoes' : '#capsulas'} className="back-link">
              <HandArrow dir="left" /> {isEd ? 'Edições especiais' : 'Cápsulas'}
            </a>
            <span className="col-big-number">{isEd ? c.number : `#${c.number}`}</span>
            <p className="kicker">{isEd ? `Edição especial · em colaboração com ${c.partner}` : `Cápsula · ${c.place}`}</p>
            <h1 className="h1 display">{c.name}</h1>
            <p className="lead">{c.tagline}</p>
            {pending && <p className="hand note-blue">{c.status.toLowerCase()} — textos provisórios</p>}
            <LimitedBadge total={c.editionSize} left={left} />
          </div>
          <ImageSlot src={c.hero.src} caption={c.hero.caption} ratio="4/5" className="col-hero-img" tone={c.id} />
        </div>
      </section>

      <section className="band band-paper">
        <div className="wrap story">
          <h2 className="h2">{isEd ? 'A colaboração' : 'História e conceito'}</h2>
          <div className="story-text">
            {c.concept.map((p, i) => (
              <p key={i} className={i === 0 ? 'lead' : ''}>
                {p}
              </p>
            ))}
            {isEd && <p className="muted-small">{c.partnerDescription}</p>}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap artist">
          <ImageSlot src={artist.portrait} caption="Retrato do artista" ratio="3/4" className="artist-img" />
          <div className="artist-text">
            <p className="hand note-blue">o artista</p>
            <h2 className="h2">{artist.name}</h2>
            {artist.handle && artist.url && (
              <a className="text-link" href={artist.url} target="_blank" rel="noreferrer">
                {artist.handle} <HandArrow dir="right" />
              </a>
            )}
            <p>{artist.bio}</p>
            <Stamp icon={isEd ? 'star' : 'palm'} top={isEd ? 'Edição' : 'Cápsula'} bottom={isEd ? c.number : `#${c.number}`} tone="accent" />
          </div>
        </div>
      </section>

      <section className="band band-sand">
        <div className="wrap">
          <div className="index-head">
            <h2 className="h2">Processo criativo</h2>
            <span className="hand note-blue">fotos, ilustrações e rascunhos</span>
          </div>
          <div className="process">
            {c.process.map((p, i) => (
              <ImageSlot key={i} src={p.src} caption={p.caption} ratio={p.ratio} />
            ))}
          </div>
        </div>
      </section>

      <section className="stage stage-col">
        <div className="stage-head wrap">
          <div className="stage-title">
            <h2 className="h1">As peças</h2>
            <p className="stage-note hand">
              {products.length} modelos · {left} peças restantes
              <HandArrow dir="curve" className="stage-note-arrow" />
            </p>
          </div>
        </div>
        <Rack products={products} label={`Perchero — ${c.name}`} />
      </section>

      <PieceIndex products={products} title="Modelos" />
    </article>
  )
}
