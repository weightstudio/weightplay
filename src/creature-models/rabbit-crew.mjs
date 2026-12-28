import {rabbitFace} from './mimi.mjs?v=971fd5462560&wp-media=1e9415f018ba5ca1';
export {rabbitBatch} from './mimi.mjs?v=971fd5462560&wp-media=1e9415f018ba5ca1';

// Ground at 0, +Z forward. Keep the scarf visible from the side for direction puzzles.
export function fieldRabbit(role, size, scarf=0x008989) {
  const tech=role==='electrician', builder=role==='builder';
  const fur=tech?0xd98542:0xfff7e7, paw=tech?0xffdfac:fur;
  const coat=tech?0x263a70:0xffdfb4, gold=0xffb523;
  const parts=rabbitFace().map(([c,x,y,z,w,h,d])=>
    [c===0xfff7e7 && y!==-.178 ? fur : c,x,y+1.32,z+.06,w,h,d]);
  parts.push([coat,0,.64,0,.72,.76,.59],[paw,0,.52,.29,.42,.42,.083]);
  for(const s of [-1,1]){
    parts.push([paw,s*.255,.155,.111,.351,.274,.58],
      [fur,s*.449,.609,.087,.216,.435,.273],[paw,s*.449,.447,.13,.224,.169,.253],
      [fur,s*.277,1.98,0,.267,.72,.258],
      [tech?0xffb36c:0xff8392,s*.277,1.98,.135,.137,.526,.044],
      [tech?gold:fur,s*.277,2.383,0,.19,.101,.231]);
  }
  if(tech){
    parts.push([coat,0,1.648,.077,1.043,.142,.822],
      [gold,0,1.664,.513,.33,.291,.139],[0xfff9ad,0,1.664,.596,.201,.17,.051],
      [gold,0,.877,0,.775,.131,.637],[coat,0,.56,.337,.266,.32,.038],
      [gold,0,.564,.368,.129,.135,.035]);
  }else{
    parts.push([scarf,0,.916,.063,.916,.211,.782],
      [scarf,-.191,.625,.371,.234,.433,.107],[gold,-.191,.495,.432,.235,.068,.032]);
    if(builder){
      parts.push([0x985533,0,.613,-.418,.73,.744,.362],
        [0xd98a40,0,.82,-.456,.757,.221,.388],[gold,0,.729,-.661,.188,.177,.04]);
    }else{
      parts.push([0x995331,.466,.61,-.162,.267,.56,.493],
        [gold,.602,.671,-.162,.043,.127,.182]);
    }
  }
  return parts.map(([color,...box])=>[color,...box.map(n=>n*size)]);
}
