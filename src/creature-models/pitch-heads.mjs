import {sportsHead} from './sports-heads.mjs?v=103ec40b1ad8&wp-media=9c37c1e4a2b1599d';
import {raceHead} from './race-heads.mjs?v=44eaf962b557&wp-media=2dbb5690a65205df';
import {owlHead} from './orla.mjs?v=89422d509f32&wp-media=136bdf31551c6ca0';
import {pandaHead} from './panko.mjs?v=216326137d2e&wp-media=2c037e2736030720';

// Local +Z, tint first and optional roll last. Keep academy recruits distinct
// from their first-team counterparts even when viewed from behind.
export function pitchHead(id){
  if(id==='fia')return raceHead('fox');
  if(id==='taro'||id==='nori')return sportsHead(id);
  if(id==='mimi')return raceHead('rabbit');
  if(id==='orla')return owlHead();
  if(id==='panko'){
    const p=[];
    pandaHead((x,y,z,w,h,d,c,rx,ry,roll)=>p.push([c,x,y,z,w,h,d,roll||0]),{compact:true});
    return p;
  }
  const palette={
    ranger:[0xb38156,0xefd9a7,0x51342c,0xf6c763],
    specialist:[0x8d8ac2,0xffdbb3,0x403455,0xefb962],
    flyer:[0xcd732a,0xffdc9c,0x47314b,0xffc961],
    anchor:[0x86a097,0xdfe6cc,0x304d55,0x82f6d1],
  };
  const [fur,bib,ink,band]=palette[id];
  const p=[[fur,0,0,0,1,.81,.8],[bib,0,-.167,.426,.685,.312,.239],
    [ink,0,-.103,.56,.166,.096,.069],[ink,0,-.249,.544,.169,.046,.032],
    [band,0,.276,-.006,1.03,.107,.852],[band,0,.408,0,.146,.038,.84]];
  for(const s of [-1,1]){
    p.push([bib,.249*s,.041,.401,.223,.262,.057],
      [ink,.239*s,.038,.441,.136,.218,.046],
      [0xffffff,.239*s-.021,.104,.469,.057,.057,.022]);
    if(id!=='anchor'){
      const height=id==='flyer'?.463:id==='specialist'?.237:.303;
      p.push([fur,s*.399,.446,-.024,.255,height,.291,-s*.21],
        [ink,s*.409,.475,.122,.154,height*.63,.046,-s*.21]);
    }
    if(id==='specialist')p.push([ink,s*.39,-.079,.43,.148,.043,.07]);
  }
  if(id==='flyer')p.push([band,-.065,.157,.435,.115,.226,.081,-.43],[band,.02,.082,.432,.181,.076,.074]);
  if(id==='anchor')p.push([band,0,.426,0,.736,.131,.592],[ink,0,.512,0,.407,.073,.275]);
  return p;
}
