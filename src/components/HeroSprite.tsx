import { DogId } from '../types';
import { CSSProperties } from 'react';
import { worldArt } from '../world/art';

export function HeroSprite({ dog, walking, direction, scale = 1, barkUp = false }: {
  dog: DogId; walking: boolean; direction: 'left' | 'right' | 'up' | 'down'; scale?: number; barkUp?: boolean;
}) {
  const sheet = walking ? worldArt(`${dog}-walk`) : undefined;
  const size = (dog === 'tessa' ? (sheet ? 180 : 150) : (sheet ? 140 : 120)) * scale;
  const transform = `translate(-50%, ${sheet ? '-96.875%' : '-100%'}) ${direction === 'left' ? 'scaleX(-1)' : ''}`;
  if (sheet) return <span className="hero-walk-sheet" role="img" aria-label={dog === 'tessa' ? 'Tessa' : 'Fufu'}
    style={{ width: size, height: size, transform, backgroundImage: `url(${sheet})`, backgroundSize: `${size * 4}px ${size}px`, '--walk-end': `${-size * 4}px` } as CSSProperties} />;
  return <img className={`world-hero ${walking ? 'walking' : ''}`} src={(barkUp ? worldArt('tessa-bark-up') : undefined) ?? worldArt(`${dog}-idle`)}
    alt={dog === 'tessa' ? 'Tessa' : 'Fufu'} draggable={false} style={{ width: size, transform }} />;
}
