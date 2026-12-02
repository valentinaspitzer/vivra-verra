import { ImageSlot } from '../components/Layout.jsx'
import { Link } from '../lib/router.jsx'

/* Textos e imagens provisórios — editar aqui. */
const CHAPTERS = [
  {
    title: 'O que é Vivra Verra',
    text: 'O nome vem de “qui vivra verra”: o tempo dirá. VIVRA mistura viver e vibra. Somos uma marca de roupa que nasce do cruzamento entre arte e moda.',
    image: { src: null, caption: 'Ateliê', ratio: '4/5' },
  },
  {
    title: 'Nascida em Pipa',
    text: 'A marca nasce em Pipa, no Rio Grande do Norte, com raízes argentinas. O mar, o sol e a liberdade de Pipa encontram um olhar ligado à arte e ao design.',
    image: { src: null, caption: 'Pipa ao entardecer', ratio: '3/2' },
  },
  {
    title: 'A roupa como suporte',
    text: 'Não vendemos uma camiseta. Cada peça é um suporte para o trabalho de um artista — arte para usar no dia a dia, não para guardar na parede.',
  },
  {
    title: 'Cápsulas',
    text: 'Cada coleção é uma cápsula: um artista, um universo, poucos desenhos. A marca é o fio condutor; o estilo de cada cápsula é de quem desenha.',
    image: { src: null, caption: 'Provas de estampa', ratio: '1/1' },
  },
  {
    title: 'Com artistas',
    text: 'Somos a ponte entre ilustradores e quem quer vestir arte. O artista não precisa de marca, produção nem loja: nós transformamos o seu trabalho em peças colecionáveis.',
  },
  {
    title: 'Edições limitadas',
    text: 'Cada desenho existe em quantidade definida. Produzimos pouco, com intenção. Quando acaba, não volta.',
  },
  {
    title: 'Feito com propósito',
    text: 'Parte de cada venda é destinada a projetos sociais. Embalagem 100% ecológica, pensada para gerar o menor impacto possível.',
    image: { src: null, caption: 'Projeto social parceiro', ratio: '3/2' },
  },
]

export default function About() {
  return (
    <main className="page about" id="conteudo">
      <header className="page-intro">
        <h1 className="eyebrow">Sobre nós</h1>
        <p className="statement statement-xl">
          Arte para vestir. Uma marca nascida em Pipa que convida artistas a transformar camisetas em peças de coleção.
        </p>
      </header>

      <div className="chapters">
        {CHAPTERS.map((c, i) => (
          <section key={c.title} className={`chapter${c.image ? ' has-image' : ''}${i % 2 ? ' is-flip' : ''}`}>
            <div className="chapter-text">
              <span className="chapter-n">{String(i + 1).padStart(2, '0')}</span>
              <h2>{c.title}</h2>
              <p>{c.text}</p>
            </div>
            {c.image && <ImageSlot {...c.image} />}
          </section>
        ))}
      </div>

      <blockquote className="quote">
        <p>“Cada cápsula é uma história. Cada artista, uma nova visão. Cada peça, parte de uma edição.”</p>
      </blockquote>

      <div className="about-end">
        <Link to="/capsulas" className="text-link">Conheça as cápsulas →</Link>
      </div>
    </main>
  )
}
