// Dados editáveis das peças.
// images por cor: { profile, front, back, details: [] }
// anchor: ponto (em fração da imagem) onde o gancho apoia na barra.
//   x = eixo vertical do cabide, y = centro da curva do gancho.
//   Para novas fotos, basta recortar com o gancho no mesmo lugar.

const lavanda = {
  profile: '/prendas/lavanda-perfil.png',
  front: null,
  back: '/prendas/lavanda-costas.png',
  details: [],
};

export const IMAGE_FORMAT = {
  width: 624,
  height: 822,
  anchor: { x: 0.5, y: 0.0235 },
};

export const garments = [
  {
    id: 'coqueiros-lavanda',
    name: 'Coqueiros — Madeiro', // provisório
    images: lavanda,
  },
];
