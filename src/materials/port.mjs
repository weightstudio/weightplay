// Shared top faces. Upgrade the owner's fallback textures in place so a slow
// or missing image cannot delay input or leave a black square on the board.
export const portFaces = Object.freeze({
  pine: new URL('../../assets/materials/port-pine.webp?v=0446c2a2c653&wp-media=36cf53de6c7f7d44', import.meta.url).href,
  cargo: new URL('../../assets/materials/port-cargo.webp?v=a09f32d51b5d&wp-media=32a74101540b7506', import.meta.url).href,
});

export async function applyPortFace(texture, key, alive, redraw) {
  if (!Object.hasOwn(portFaces, key)) throw new RangeError('Unknown port face');
  const image = new Image();
  image.decoding = 'async';
  image.src = portFaces[key];
  try { await image.decode(); } catch { return false; }
  if (!alive() || !image.naturalWidth) return false;
  texture.image = image;
  texture.name = 'port-' + key;
  texture.needsUpdate = true;
  redraw();
  return true;
}
