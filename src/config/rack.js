// Todos os ajustes do perchero num só lugar.
// Medidas relativas usam a LARGURA da peça (W) como unidade.
export const RACK = {
  // Quantas peças penduradas (o modelo se repete se houver menos no catálogo).
  garmentCount: 8,

  // Altura da imagem da peça em px: fração da altura da tela, com limites.
  garmentHeight: { viewport: 0.5, min: 300, max: 480 },

  // Largura de cada "slot" no trilho, em múltiplos de W.
  // rest: em repouso (de perfil, levemente sobrepostas)
  // neighbor: vizinhas imediatas da peça ativa (abrem um pouco mais)
  // active: a peça que gira para mostrar as costas
  spacing: { rest: 0.36, neighbor: 0.46, active: 0.98 },

  // Comprimento extra da barra além das peças (em W, somado nos dois lados).
  barOverhang: 0.25,

  // Imagem da barra (galho com suportes). Recorte justo, fundo transparente.
  //  usable: trecho entre os suportes onde as peças podem pendurar (fração da largura)
  //  topProfile: borda superior da madeira ao longo da largura (fração da altura),
  //    para que cada gancho apoie exatamente sobre o galho ondulado.
  bar: {
    src: '/perchero/rama.png',
    width: 2059,
    height: 190,
    usable: [0.06, 0.94],
    topProfile: [0.742, 0.68, 0.68, 0.68, 0.679, 0.668, 0.658, 0.642, 0.642, 0.642, 0.647, 0.668, 0.689, 0.705, 0.705, 0.7, 0.684, 0.679, 0.674, 0.674, 0.668, 0.658, 0.653, 0.642, 0.626, 0.611, 0.605, 0.626, 0.642, 0.658, 0.663, 0.668, 0.674, 0.684, 0.689, 0.7, 0.695, 0.684, 0.689, 0.684, 0.668, 0.653, 0.632, 0.621, 0.621, 0.642, 0.663, 0.679, 0.684, 0.679, 0.679, 0.674, 0.663, 0.658, 0.658, 0.663, 0.668, 0.668, 0.663, 0.658, 0.663, 0.663, 0.663, 0.663, 0.747],
  },

  // Rotação: ângulo (graus) em que as costas ficam "escondidas" no repouso.
  restAngle: 66,

  // Variação aleatória por peça para que não pareçam clonadas.
  jitter: { rotateY: 6, tilt: 0.8 },

  // Duração e curva da animação principal (giro + abertura do espaço).
  durationMs: 420,
  easing: 'cubic-bezier(.33,.1,.25,1)',

  // Profundidade: perspectiva = W × este fator.
  perspective: 3,

  // Balanço das peças empurradas (graus máx.) e quanto dura o assentamento.
  swing: { max: 3.2, strength: 5, settleMs: 950 },
};
