interface Props {
  itemId: string;
  url: string | null;
  glyph: string;
  color: string;
  size?: number;
}

export function ItemIcon({ itemId, url, glyph, color, size = 56 }: Props) {
  if (url) {
    return (
      <img
        src={url}
        alt=""
        style={{
          width: size,
          height: size,
          imageRendering: 'pixelated',
          display: 'block',
        }}
      />
    );
  }
  return (
    <div
      className="item-icon-fallback" aria-hidden="true"
      style={{
        width: size,
        height: size,
        background: color,
        color: '#1a0f08',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'VT323, monospace',
        fontSize: Math.round(size * 0.4),
        fontWeight: 'bold',
        border: '2px solid #1a0f08',
        borderRadius: 4,
        textShadow: '0 1px 0 rgba(255,255,255,0.4)',
      }}
    >
      {glyph}
    </div>
  );
}
