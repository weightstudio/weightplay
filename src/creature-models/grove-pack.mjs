import { beastDesign, crownChief } from './bestiary.mjs?v=6b2816c97185&wp-media=b8966c6f8481f9d7';
import { coloredBlocks } from './colored-blocks.mjs?v=463f58466f1a&wp-media=147161af67a014ad';

// Forest, line charger, guard, swimmer, caller, guard chief and tide chief.
const families = { p:'moss', a:'ram', g:'shield', r:'fin', s:'bellwing', k:'sunward', m:'mirror' };

export function groveRig(T, unit, white, kind, coat) {
  if (!Object.hasOwn(families, kind)) throw new RangeError('Unknown forest enemy '+kind);
  const design = beastDesign(families[kind]);
  const chief = kind==='k' || kind==='m';
  if (chief) crownChief(design);
  const base = design.boxes[0].color;
  const model = new T.Group();
  // Keep the original grid scale. Diagonal foot pairs share their stride.
  const scale = kind==='s' ? .43 : chief ? .59 : .515;
  model.scale.setScalar(scale);
  const parts = Array.from({length:3},()=>coloredBlocks(T, unit, white));
  for (const {bone,color,x,y,z,w,h,d,rx,ry,rz} of design.boxes) {
    const slot = bone===4 || bone===7 ? 1 : bone===5 || bone===6 ? 2 : 0;
    parts[slot].cube(color===base ? coat : color,x,y,z,w,h,d,rx,ry,rz);
  }
  const [body,...feet] = parts.map(batch=>batch.finish());
  model.add(body,...feet);
  return {model,feet};
}

export function removeGroveRig(root) {
  root.traverse(node=>{ if (node.isInstancedMesh) node.dispose(); });
  root.removeFromParent();
}
