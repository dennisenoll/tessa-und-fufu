import { worldArt } from '../world/art';
import helper from '../assets/npc-passant.png';
import bone from '../assets/prop-knochen.png';

/** Small, code-drawn puzzle props stay distinct from the photo-based scenery. */
export function WorldProp({ id }: { id: string }) {
  if (id === 'inselknochen') return <img className="world-prop-image" src={bone} alt="" />;
  if (id === 'eichentafel') return <svg className="world-prop" viewBox="0 0 80 120" aria-hidden="true">
    <path d="M33 45H44V115H33Z" fill="#6b6142" stroke="#374732" strokeWidth="3" />
    <path d="M5 13L74 6V60L5 67Z" fill="#b6ad78" stroke="#5a6744" strokeWidth="4" />
    <path d="M17 28L61 24M17 38L51 34M17 49L60 44" stroke="#566d47" strokeWidth="3" />
  </svg>;
  if (id === 'teleskopmensch') return <img className="world-prop-image" src={worldArt('npc-helfender-mensch') ?? helper} alt="" />;
  if (id === 'schieberkasten') return <svg className="world-prop" viewBox="0 0 90 100" aria-hidden="true">
    <path d="M8 19L68 10L82 20V90L22 99L8 86Z" fill="#394941" stroke="#142c29" strokeWidth="4" />
    <path d="M22 29L78 21V88L22 96Z" fill="#78836a" stroke="#aa9b60" strokeWidth="3" />
    <path d="M50 54V70H67" stroke="#debc66" strokeWidth="8" fill="none" /><circle cx="50" cy="53" r="9" fill="#2c403b" stroke="#d6b66e" strokeWidth="4" /><circle cx="67" cy="70" r="5" fill="#352d23" />
    <path d="M32 38L67 33" stroke="#3b5146" strokeWidth="4" />
  </svg>;
  if (id === 'wasserzeichen') return <svg className="world-prop" viewBox="0 0 100 130" aria-hidden="true">
    <path d="M38 62H62V123H38Z" fill="#718576" stroke="#344e48" strokeWidth="3" />
    <circle cx="50" cy="43" r="37" fill="#4b665c" stroke="#bdab75" strokeWidth="5" />
    <circle cx="50" cy="43" r="27" fill="#a6c6b6" /><path d="M50 20V43L66 53" stroke="#294e4c" strokeWidth="4" fill="none" />
    <path d="M45 104H64V89" fill="none" stroke="#d6b76a" strokeWidth="5" />
    <path d="M23 124Q50 112 79 124" fill="none" stroke="#6b7452" strokeWidth="9" />
  </svg>;
  if (id === 'geocache' || id === 'inselversteck') return <svg className="world-prop" viewBox="0 0 110 65" aria-hidden="true">
    <path d="M8 21L89 9L102 22L100 55L24 63L8 49Z" fill="#526b48" stroke="#293e31" strokeWidth="4" />
    <path d="M10 23L26 34L100 24M26 34V60" fill="none" stroke="#9ca17a" strokeWidth="3" /><rect x="51" y="19" width="28" height="20" fill="#d9cd9b" transform="rotate(-8 65 29)" /><path d="M59 28H70" stroke="#647357" strokeWidth="3" />
  </svg>;
  if (id === 'eremit') return <svg className="world-prop" viewBox="0 0 75 85" aria-hidden="true">
    <path d="M30 30L14 20M27 42L9 44M28 54L15 72M45 30L60 19M48 42L66 44M46 54L61 72" stroke="#251f14" strokeWidth="5" fill="none" />
    <ellipse cx="37" cy="48" rx="20" ry="28" fill="#332b1b" stroke="#b49b57" strokeWidth="2" /><path d="M37 23V75" stroke="#735938" strokeWidth="2" /><ellipse cx="37" cy="20" rx="14" ry="12" fill="#433823" /><circle cx="30" cy="17" r="3" fill="#daca79" /><circle cx="44" cy="17" r="3" fill="#daca79" />
  </svg>;
  return null;
}
