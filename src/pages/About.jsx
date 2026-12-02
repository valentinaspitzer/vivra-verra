import HandArrow from '../components/HandArrow.jsx'
import { ImageSlot, RoundSeal, Stamp } from '../components/Brand.jsx'

/* Textos editáveis — baseados no brief e no brandbook */
const CHAPTERS = [
  {
    id: 'historia',
    title: 'A história',
    hand: 'qui vivra verra — quem viver, verá',
    text: [
      'VIVRA VERRA vem da expressão francesa “qui vivra verra”: o tempo dirá. VIVRA mistura viver e vibra. É uma marca de roupa que nasce do cruzamento entre arte e moda.',
      'Não vendemos “uma camiseta”. Cada peça é parte de uma coleção criada por um artista, com uma história por trás.',
    ],
    img: { src: null, caption: 'Fundadora no ateliê', ratio: '4/5' },
  },
  {
    id: 'pipa',
    title: 'Feito em Pipa, Brasil',
    hand: 'surf, sol, mar, liberdade',
    text: [
      'A marca nasce em Pipa, no Rio Grande do Norte, com raízes argentinas. A essência de Pipa — o mar, o sol, a liberdade, a boa vibra — encontra um olhar argentino ligado à arte e ao design.',
      'Esse cruzamento cultural é o nosso DNA. Por isso cada peça leva o selo “Made in Pipa”.',
    ],
    img: { src: null, caption: 'Praia de Pipa ao entardecer', ratio: '16/10' },
  },
  {
    id: 'capsulas',
    title: 'Cápsulas artísticas',
    hand: 'cada cápsula é uma história',
    text: [
      'Cada coleção é criada por um artista diferente. A VIVRA VERRA não impõe um estilo: a marca é o fio condutor, e o desenho do artista dá a cara de cada cápsula.',
      'Deixamos os artistas fazerem coisas raras, inesperadas, difíceis de encaixar numa coleção tradicional. Criar sem pedir permissão ao algoritmo das tendências.',
    ],
    img: { src: null, caption: 'Mesa de trabalho — provas de estampa', ratio: '1/1' },
  },
  {
    id: 'artistas',
    title: 'Com os artistas',
    hand: 'as melhores ideias aparecem quando olhares se cruzam',
    text: [
      'Somos a ponte entre ilustradores e quem quer ver arte numa peça do dia a dia. O artista não precisa ter marca, produção, fornecedores, logística ou loja online: nós transformamos o trabalho dele em objetos de design acessíveis e colecionáveis.',
    ],
    img: { src: null, caption: 'Artistas convidados', ratio: '3/4' },
  },
  {
    id: 'limitado',
    title: 'Quando acaba, não volta',
    hand: 'designed to disappear',
    text: [
      'Cada desenho existe em quantidade definida. Produzimos pouco, com intenção, para que cada peça tenha significado — e para que não seja de todo mundo.',
    ],
    img: { src: null, caption: 'Etiqueta numerada', ratio: '4/5' },
  },
  {
    id: 'proposito',
    title: 'Compromisso social',
    hand: 'feito com propósito',
    text: [
      'Parte de cada venda é destinada a projetos sociais. Embalagem 100% ecológica, feita com menos, pensada para gerar o menor impacto.',
      'Comprar VIVRA VERRA é apoiar ideias e construir algo melhor. Obrigado.',
    ],
    img: { src: null, caption: 'Projeto social parceiro', ratio: '16/10' },
  },
]

export default function About() {
  return (
    <article className="about">
      <section className="band about-hero">
        <div className="wrap about-hero-grid">
          <div>
            <p className="hand about-quote">Qui vivra verra.</p>
            <h1 className="h1 display">Arte para levar no corpo.</h1>
            <p className="lead">Originalidade. Propósito. Comunidade.</p>
          </div>
          <RoundSeal className="about-seal" />
        </div>
        <nav className="wrap chapter-nav" aria-label="Capítulos">
          {CHAPTERS.map((c) => (
            <a key={c.id} href={`#sobre`} onClick={(e) => {
              e.preventDefault()
              document.getElementById(`cap-${c.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}>
              {c.title}
            </a>
          ))}
        </nav>
      </section>

      {CHAPTERS.map((c, i) => (
        <section key={c.id} id={`cap-${c.id}`} className={`band chapter${i % 2 ? ' band-sand is-flip' : ''}`}>
          <div className="wrap chapter-grid">
            <div className="chapter-text">
              <p className="hand note-blue">{c.hand}</p>
              <h2 className="h2">{c.title}</h2>
              {c.text.map((t, j) => (
                <p key={j}>{t}</p>
              ))}
            </div>
            <ImageSlot {...c.img} />
          </div>
        </section>
      ))}

      <section className="band band-deep">
        <div className="wrap closing">
          <Stamp icon="sun" top="Made in" bottom="Pipa" tone="sand" />
          <h2 className="h2 light">Um público ansioso pela próxima cápsula. Talvez seja você.</h2>
          <a href="#loja" className="text-link light">
            Passe a mão pelas peças <HandArrow dir="right" />
          </a>
        </div>
      </section>
    </article>
  )
}
