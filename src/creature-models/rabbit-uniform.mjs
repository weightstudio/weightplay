import {rabbitFace} from './mimi.mjs?v=971fd5462560&wp-media=1e9415f018ba5ca1';

// Uniformed Mimi. Keep the ears within the low headroom of boards and doorways.
export function rabbitHead(fur){
  const parts=rabbitFace().map(([c,...box])=>[c===0xfff7e7 && box[1]!==-.178 ? fur : c,...box]);
  for(const s of [-1,1]){
    parts.push([fur,s*.266,.635,0,.244,.633,.243,-s*.16],
      [0xff819b,s*.266,.64,.127,.112,.425,.037,-s*.16],
      [fur,s*.316,.96,0,.179,.098,.217,-s*.16]);
  }
  return parts;
}
