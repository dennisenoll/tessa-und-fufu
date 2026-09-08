interface Props {
  itemId: string;
  url: string | null;
  glyph: string;
  color: string;
  size?: number;
}

export function ItemIcon({ itemId, url, glyph, color, size = 56 }: Props) {
  if (['eichen-notiz', 'spiel-brombeeren', 'zauberkurbel'].includes(itemId)) return <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>
    {itemId === 'eichen-notiz' ? <><path d="M13 5H43L53 15V58H13Z" fill="#e6d3a2" stroke="#5a4938" strokeWidth="3" /><path d="M43 5V16H53M21 24H43M21 31H41M21 48H43" stroke="#7b7653" strokeWidth="2" fill="none" /><path d="M20 39Q24 34 28 39T36 39T44 39" fill="none" stroke="#49817a" strokeWidth="3" /></>
    : itemId === 'zauberkurbel' ? <><path d="M13 14H31V45H49" fill="none" stroke="#49392c" strokeWidth="13" strokeLinejoin="round" /><path d="M13 14H31V45H49" fill="none" stroke="#d4a556" strokeWidth="7" strokeLinejoin="round" /><rect x="8" y="5" width="12" height="21" rx="4" fill="#655043" stroke="#d9bc79" strokeWidth="2" /><rect x="45" y="35" width="12" height="20" rx="4" fill="#655043" stroke="#d9bc79" strokeWidth="2" /></>
    : <><path d="M31 20Q18 4 14 12Q15 23 31 20M31 20Q41 3 51 12Q47 22 31 20" fill="#6b9a4b" stroke="#315c36" strokeWidth="2" />{[[23,31],[42,32],[32,47]].map(([x,y],i)=><g key={i} fill="#38213f" stroke="#9b78a9" strokeWidth="1.4">{[[0,0],[-6,-3],[5,-3],[-4,5],[4,5],[0,10]].map(([dx,dy],j)=><circle key={j} cx={x+dx} cy={y+dy} r="5" />)}</g>)}</>}
  </svg>;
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
