import {blockMesh} from './block-mesh.mjs?v=5664f1b940a9&wp-media=bddb3c18f50eb6f3';

// Positive Z faces the camera. The raised stripe stays visible from above.
// Only rigid parts live here. Shields, wings and warning lights animate separately.
export function createSentinelHull(T, cube) {
  const shapes = new Map();
  const finish = new T.MeshStandardMaterial({vertexColors:true,roughness:.57,metalness:.14});
  let disposed = false;

  function spawn(color, tracked = false) {
    if (disposed) throw new Error('Hull library disposed');
    const key = color * 2 + Number(tracked);
    if (!shapes.has(key)) {
      const steel=0x25304a, ink=0x111729, amber=0xffb530, light=0xfff4af;
      const parts = [
        [steel,0,-.17,0,.83,.40,.88],
        [color,0,.085,-.04,.98,.39,.89],
        [ink,0,.01,.42,.84,.28,.13],
        [amber,0,.01,.50,.58,.15,.06],
        [light,0,.01,.54,.21,.15,.04],
        [steel,0,.305,-.04,.53,.095,.66],
        [tracked ? amber : light,0,.368,.025,.22,.046,.48],
      ];
      for (const sign of [-1,1]) {
        parts.push([color,sign*.418,-.06,.43,.14,.36,.17]);
        if (tracked) {
          parts.push([ink,sign*.45,-.335,0,.25,.33,1.07],
            [steel,sign*.45,-.155,-.06,.28,.10,.95],
            [amber,sign*.45,-.316,.545,.16,.12,.04]);
        }
      }
      if (tracked) parts.push([steel,0,-.32,.55,.76,.21,.16]);
      shapes.set(key,blockMesh(T,cube,parts));
    }
    const hull = new T.Mesh(shapes.get(key),finish);
    hull.name = 'sentinel-hull';
    return hull;
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    for (const geometry of shapes.values()) geometry.dispose();
    shapes.clear();
    finish.dispose();
  }
  return {spawn,dispose};
}
