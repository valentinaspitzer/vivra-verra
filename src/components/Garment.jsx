import React from 'react';

// Uma peça pendurada. Camadas (de fora para dentro):
//  slot (largura animada no flex)  →  swing (balanço, pivô no gancho)
//  →  rotator (gira em Y)  →  faces: perfil e costas.
// Abaixo da peça ativa: nome, cápsula e preço.
export default function Garment({
  images,
  name,
  meta,
  price,
  index,
  state, // 'active' | 'leaving' | 'rest'
  basis,
  drop,
  swing,
  jitter,
  label,
  onTap,
  onKey,
  onFocus,
}) {
  const { profile, back } = images;
  return (
    <div
      className="vv-slot"
      data-state={state}
      style={{
        flexBasis: `${basis}px`,
        '--drop': `${drop}px`,
        '--swing': `${swing}deg`,
        '--jitter-y': `${jitter.rotateY}deg`,
        '--jitter-z': `${jitter.tilt}deg`,
        zIndex: state === 'active' ? 30 : state === 'leaving' ? 20 : 10,
      }}
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={state === 'active'}
      onClick={() => onTap(index)}
      onKeyDown={(e) => onKey(index, e)}
      onFocus={(e) => onFocus(index, e)}
    >
      <div className="vv-hang">
        <div className="vv-swing">
          <div className="vv-rotator">
            <img className="vv-face vv-face--profile" src={profile || back} alt="" draggable="false" decoding="sync" />
            <img className="vv-face vv-face--back" src={back || profile} alt="" draggable="false" decoding="sync" />
          </div>
        </div>
      </div>
      <div className="vv-label" aria-hidden="true">
        <span className="vv-label-name">{name}</span>
        <span className="vv-label-meta">{meta}</span>
        <span className="vv-label-price">{price}</span>
      </div>
    </div>
  );
}
