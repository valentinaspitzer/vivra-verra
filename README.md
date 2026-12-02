# Vivra Verra — loja

MVP da loja online da Vivra Verra (React + Vite), publicado na Vercel.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
```

- **Dados** (cápsulas, artistas, modelos, cores, tamanhos, estoque, imagens): `src/data/catalog.js`
- **Ajustes do perchero**: `src/config/rack.js`
- **Textos de "Sobre nós"**: `src/pages/About.jsx`
- **Imagens das peças**: `public/prendas/` (624 × 822 px, fundo transparente, gancho no mesmo ponto)
- **Brief e referências**: `docs/`

As variantes com `placeholder: true` usam imagens recoloridas a partir da peça lavanda
(`scripts/recolor-placeholders.py`). Troque pelos arquivos reais e mude para `false`.

O checkout é simulado: nenhum pagamento é processado.
