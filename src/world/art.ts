const art = import.meta.glob('../assets/world/*.{webp,png}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
export function worldArt(name: string): string | undefined {
  return art[`../assets/world/${name}.webp`] ?? art[`../assets/world/${name}.png`];
}

export function npcArt(id: string): string | undefined {
  if (id === 'waschbaerbaum') return undefined;
  if (id === 'frida') return worldArt('npc-frieda');
  const key = ['mila', 'basti', 'sunny', 'morpheus', 'frieda', 'waschbaer', 'schildkroeten'].find(k => id.toLowerCase().includes(k));
  return key ? worldArt(`npc-${key}`) : undefined;
}
