// Same cuboid convention and three poses as rune-beasts. Keep rows in atlas order.
import {runeCreature} from './rune-beasts.mjs?wp-media=9eecb63f2a827dcf';
export const tacticsKinds=Object.freeze(['wolf','mirror','boar','ram','fox','raven','owl','moth','heron','salamander']);
export function tacticsCreature(kind,frame=0){
  if(!tacticsKinds.includes(kind)||![0,1,2].includes(frame)) throw new RangeError('Unknown tactics pose');
  const ink=0x11162f,teal=0x076576,aqua=0x24ffeb,blue=0x277bda,navy=0x263b69;
  const purple=0x692ca7,lilac=0xb888ff,gold=0xf9ae38,copper=0x98572d,cream=0xffebbe;
  const wind=+(frame===1),hit=+(frame===2),swing=hit-wind;
  const parts=[],box=(...p)=>parts.push(p),pair=fn=>{fn(-1);fn(1)};
  const jewel=(x,y,z,r,c)=>{
    box(gold,x,y,z,r,r,.1,0,0,.785);
    box(c,x,y,z+.05,.68*r,.68*r,.06,0,0,.785);
  };
  const face=(h,z,gap,c)=>{
    pair(s=>{
      box(ink,s*gap,h,z,.18,.215,.092);
      box(c,s*gap,h-.02,z+.051,.107,.125,.052);
      box(cream,s*gap,h+.026,z+.08,.053,.054,.017);
      box(ink,s*gap,h+.098,z+.046,.239,.072,.083,0,0,s*.24);
    });
  };
  if(['wolf','mirror','boar','ram','fox','raven'].includes(kind)){
    const boar=kind==='boar',ram=kind==='ram',fox=kind==='fox',mirror=kind==='mirror',raven=kind==='raven';
    const base=raven?'raven':boar?'boar':'wolf';
    const hide=ram?cream:mirror?0x43266b:fox?teal:navy;
    const plate=ram?teal:fox?copper:mirror?purple:0x192b4b;
    const edge=ram||fox?gold:mirror?lilac:raven?blue:0x0ebcc9;
    const gem=mirror?0xff6a1f:aqua;
    const palette=new Map([[0x48216f,hide],[0x312146,plate],[0xa344fa,edge],[0x8361ab,ram?0xb38160:0x859bb6],
      [0xff4cd9,gem],[0xf252ff,gem],[0xe857ff,edge],[0x47205e,navy],[0xf641da,aqua],[0x9f7ac7,0x889ed1],
      [0x72422c,0x195253],[0x42577d,boar?teal:navy],[0xad6952,copper],[0xff4922,aqua]]);
    for(const [c,x,y,z,w,h,d,...rot] of runeCreature(base,frame)){
      if((ram||fox)&&((w===.214&&d===.147)||(w===.052&&d===.075)||(z<-.5&&d===.226)))continue;
      if(ram&&w===.166)continue;
      const tail=mirror&&z<-.5&&d===.226;
      box(palette.get(c)??c,x,y,z,tail?w*1.28:w,tail?h*1.35:h,d,...rot);
    }
    const y=.661-.1*wind+.047*hit,h=y+.205+wind*.09-.139*hit,z=.499+swing*.072;
    if(ram){
      pair(s=>{
        // Segmented horn curls from the temple around the cheek.
        box(copper,s*.4,h+.16,z,.29,.24,.34);
        for(let i=0;i<10;i++){
          const a=-.4+i*.57,r=.36-.016*i;
          box(i%2?gold:0xd58531,s*(.486+.011*i),h+.108+r*Math.cos(a),z+.02+r*Math.sin(a),
            .214-i*.007,.192-i*.005,.247-i*.009,-a);
        }
        box(cream,s*.398,h-.081,z+.095,.12,.205,.22);
      });
      jewel(0,h+.205,z+.328,.16,aqua);
    }else if(fox){
      pair(s=>{
        box(teal,s*.31,h+.41,z-.092,.21,.417,.169,0,0,-s*.29);
        box(aqua,s*.33,h+.464,z-.002,.099,.184,.036,0,0,-s*.29);
        box(gold,s*.17,h+.219,z+.29,.259,.19,.109);
        box(0x245077,s*.17,h+.22,z+.36,.164,.108,.048);
        box(aqua,s*.14,h+.24,z+.386,.082,.045,.017);
        box(cream,s*.32,h-.128,z+.247,.241,.183,.154,0,0,s*.38);
      });
      for(let i=0;i<6;i++){
        const width=[.21,.313,.379,.397,.318,.206][i];
        box(i>=4?cream:i===3?aqua:teal,.065*i,y-.075+.11*i,-.535-.107*i,width,width,.273,.36);
      }
    }else if(boar){
      for(let i=0;i<4;i++)box(i%2?teal:0x118893,0,y+.4,.246-i*.21,.285,.293,.192,-.47);
      pair(s=>box(gold,s*.456,y+.088,.03,.052,.247,.247,.785));
    }else if(!raven){
      pair(s=>{
        for(let i=0;i<3;i++)box(i===2?gem:edge,s*(.396+.035*i),y+.195-i*.061,.295-i*.128,.125,.232,.205,-.51);
        if(mirror)box(lilac,s*.224,h+.389,z+.069,.118,.284,.111,0,0,-s*.42);
      });
    }else{
      for(let i=-1;i<=1;i++)box(blue,i*.117,.767-.14*wind+.095*hit,-.483,.115,.118,.616,.52,-i*.23);
    }
  }else if(kind==='salamander'){
    const y=.366-.064*wind+.067*hit,z=.54+.09*swing;
    box(teal,0,y,0,.578,.382,1.248);
    box(0x1ab0a8,0,y-.13,.097,.519,.184,.94);
    box(teal,0,y+.054,z,.821,.411,.622);
    box(0x2db2af,0,y-.097,z+.163,.738,.139,.42);
    face(y+.064,z+.311,.245,0xff7d14);
    jewel(0,y+.219,z+.311,.119,aqua);
    for(let i=0;i<7;i++){
      const w=.41-.039*i;
      box(i===6?aqua:teal,-.035*i,y+.124*i,-.582-.107*i,w,w*.85,.249,.66,.2);
    }
    for(let i=0;i<6;i++)box(i%2?teal:aqua,0,y+.221,.244-i*.17,.151,.207,.133,-.31);
    pair(s=>{
      for(let i=0;i<3;i++)box(i===1?0xf34523:0xff8437,s*(.411+.071*i),y+.134-i*.061,z+.032-.132*i,.2,.134,.195,-.46,0,0,s*.49);
      for(const f of [-1,1]){
        const a=f*.362+s*swing*.105;
        box(teal,s*.33,y-.077,a,.366,.195,.204,0,0,-s*.38);
        box(navy,s*.467,.165,a,.179,.267,.196);
        for(let j=-1;j<=1;j++)box(j===0?aqua:teal,s*.466+j*.076,.062,a+.084,.068,.112,.272,0,j*.2);
      }
    });
  }else if(kind==='heron'){
    const y=.923-.138*wind+.08*hit;
    box(navy,0,y,0,.46,.475,.831,.14);
    const neck=[[.264,.077],[.415,.239],[.381,.419],[.308,.59],[.336,.763]];
    neck.forEach(([z,dy],i)=>box(i===0?teal:0xb5faf0,0,y+dy-i*.057*hit,z+i*.091*hit,.224,.266,.268));
    const a=y+.88-.23*hit,b=.415+.366*hit;
    box(teal,0,a,b,.419,.282,.453);
    face(a,b+.214,.116,aqua);
    box(0x6dd9da,0,a-.055,b+.446,.128,.101,.51,.075);
    box(navy,0,a-.088,b+.713,.079,.056,.157,.06);
    pair(s=>{
      box(blue,s*.105,a+.137,b-.219,.096,.082,.594,.107,s*.158);
      box(teal,s*.125,y*.5,-.04,.092,y,.088);
      box(aqua,s*.125,.074,.043,.139,.092,.279);
      for(let i=0;i<5;i++)box([aqua,teal,blue,navy,teal][i],s*(.226+.039*i+.081*i*wind),y+.053-.089*i+.092*i*wind,.128-.145*i,
        .181,.32,.65,-.51,0,s*.29*wind);
    });
  }else{
    const owl=kind==='owl',y=.89-.084*wind+.1*hit,head=y+.219-.111*hit;
    box(owl?navy:purple,0,y-.185,0,owl?.576:.38,.729,.512);
    box(cream,0,head,.098,.717,.517,.481);
    box(owl?navy:purple,0,head+.246,.039,.769,.167,.484);
    jewel(0,head+.238,.341,.169,owl?blue:lilac);
    face(head,.336,.186,owl?blue:0x559bfd);
    if(owl)box(gold,0,head-.105,.396,.137,.134,.179,.24);
    else box(purple,0,head-.101,.353,.09,.055,.046);
    jewel(0,y-.238,.265,.215,owl?aqua:lilac);
    pair(s=>{
      box(owl?gold:lilac,s*.316,head+.296,.13,.113,.299,.154,0,0,-s*.478);
      if(!owl)jewel(s*.386,head+.462,.143,.121,lilac);
      box(gold,s*.153,y-.568,.087,.162,.162,.216);
      const a=owl?.246+.537*wind-.802*hit:.035+.379*wind-.383*hit;
      function wing(c,x,h,z,w,b,d,t=0){
        box(c,s*(.24+x*Math.cos(a)-h*Math.sin(a)),y+x*Math.sin(a)+h*Math.cos(a),z,w,b,d,0,0,s*(a+t));
      }
      if(owl){
        wing(navy,.34,0,-.079,.754,.284,.262);
        for(let i=0;i<5;i++){
          const x=.116+i*.136;
          wing(i%2?navy:0x4f59a0,x,-.094+.072*i,-.01,.163,.673,.221,.21);
          wing(gold,x-.023,-.087+.072*i,.109,.142,.082,.074,.21);
          wing(blue,x-.034,-.221+.072*i,.086,.144,.134,.106,.21);
          wing(gold,x-.062,.234+.072*i,-.006,.133,.075,.228,.21);
        }
        box(navy,s*.225,y-.365,.04,.234,.678,.314,0,0,s*.236);
        box(gold,s*.272,y-.593,.052,.254,.073,.344,0,0,s*.236);
      }else{
        for(const sign of [-1,1]){
          const n=sign>0?7:5;
          for(let i=0;i<n;i++){
            const x=.102+i*.132,h=sign*(.131+i*.081),r=.327+.215*Math.sin(Math.PI*i/(n-1));
            wing(purple,x,h,-.045,.205,r,.134,-sign*.295);
            wing(i%2?lilac:0x8878fa,x,h,.03,.181,r*.71,.089,-sign*.295);
            wing(cream,x,h+sign*r*.466,.025,.113,.072,.083);
          }
          wing(gold,.422,sign*.357,.081,.187,.187,.064,.785);
          wing(0x3549a9,.422,sign*.357,.117,.111,.111,.039,.785);
        }
      }
    });
  }
  return parts;
}
