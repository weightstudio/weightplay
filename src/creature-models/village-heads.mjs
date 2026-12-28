import {foxHead} from './fia.mjs?v=07371b136e42&wp-media=5d8bab186779c104';
import {rabbitHead} from './rabbit-uniform.mjs?v=d5481d6af0bd&wp-media=c6582530cb3bc8c8';

// Faces for the market and the relay team, +Z forward, about one unit wide.
// In particular the owl has no mortarboard under the market awning.
export function villageHead(kind,fur,dark,trim){
  if(kind==='hare')return rabbitHead(fur);
  if(kind==='fox')return foxHead().map(([c,...box])=>[c===0xff7a16?fur:c,...box]);
  const cream=0xffedcd,ink=0x241c39;
  const parts=[[fur,0,0,0,1,.8,.8]];
  const owl=kind==='owl',ram=kind==='ram',beaver=kind==='beaver';
  if(!owl&&!ram&&!beaver&&kind!=='badger')throw new RangeError(kind);
  if(owl){
    parts.push([0xffae20,0,-.094,.525,.193,.127,.184],[0xf17c0e,0,-.181,.513,.108,.088,.115]);
  }else{
    parts.push([cream,0,-.219,.417,.639,.28,.222],[ink,0,-.145,.548,.213,.125,.097]);
    if(beaver)parts.push([trim,0,.41,-.054,.955,.164,.786],[trim,0,.36,.394,.71,.078,.25],
      [0x47c4b7,0,.52,0,.585,.12,.516],[0xffbb26,0,.409,.36,.133,.145,.068]);
    else parts.push([cream,0,.168,.404,.164,.492,.059]);
  }
  for(const s of [-1,1]){
    if(owl){
      parts.push([dark,s*.4,.389,0,.213,.313,.347,-s*.45],
        [cream,s*.239,0,.411,.461,.521,.126],
        [dark,s*.27,.262,.472,.41,.102,.075,s*.24],
        [0xffab60,s*.349,-.218,.483,.134,.053,.03]);
    }else if(ram){
      parts.push([dark,s*.492,.239,-.034,.297,.354,.492],
        [0xffcf85,s*.575,.042,.052,.172,.356,.282],
        [0xffe8ba,s*.548,-.097,.194,.179,.152,.257],
        [cream,s*.171,.357,.21,.319,.208,.43]);
    }else if(beaver){
      parts.push([cream,s*.094,-.397,.513,.149,.203,.075],
        [dark,s*.419,.289,-.133,.246,.253,.28]);
    }else{
      parts.push([dark,s*.367,.408,-.05,.246,.248,.307,-s*.18],
        [cream,s*.375,.419,.115,.12,.15,.046,-s*.18],
        [dark,s*.282,.085,.416,.273,.534,.094,s*.36]);
    }
    const z=owl?.496:beaver?.412:.47;
    parts.push([owl?ink:0xfffbeb,s*.239,.051,z,.201,.245,.053],
      [owl?dark:ink,s*.23,.039,z+.029,.137,.184,.048],
      [0xffffff,s*.23-.023,.085,z+.06,.052,.067,.027]);
  }
  return parts;
}
