import {turtleHead} from './taro.mjs?v=76c2e791dff4&wp-media=1a43c378362dc870';
import {coloredBlocks} from './colored-blocks.mjs?v=463f58466f1a&wp-media=147161af67a014ad';

// +Z faces forward. The caller keeps the animated glove or lit lantern separate.
export function trailTurtle(T,box,white,role){
  const fight=role==='fighter';
  const {cube:b,finish}=coloredBlocks(T,box,white);
  const moss=0x438744,leaf=0x99cc45,skin=0x82b143,toe=0xffe49c;
  const bark=0x794324,trim=0xff9237,brass=0xffca4e;
  const size=fight ? .78 : .58;
  for(const [c,x,y,z,w,h,d,roll=0] of turtleHead(fight)){
    b(c,x*size,(fight?1.18:.937)+y*size,(fight ? .682:.077)+z*size,w*size,h*size,d*size,0,0,roll);
  }
  if(fight){
    b(skin,0,.71,0,1,.8,1.15);
    b(toe,0,.65,.5,.78,.62,.24);
    b(bark,0,.89,-.17,1.27,.24,1.32);
    b(trim,0,.968,-.17,1.34,.15,1.38);
    b(moss,0,1.245,-.17,1.21,.47,1.25);
    b(leaf,0,1.49,-.18,1.09,.17,1.1);
    for(const s of [-1,1]){
      for(const z of [-.32,.32]){
        b(skin,s*.47,.245,z,.35,.48,.38);
        b(moss,s*.47,.171,z,.382,.105,.41);
        for(const offset of [-.082,.082])b(toe,s*.47+offset,.09,z+.164,.14,.137,.166);
      }
      for(const z of [-.484,.078]){
        b(0x568f29,s*.262,1.597,z,.457,.145,.47);
        b(leaf,s*.262,1.681,z,.325,.096,.346);
      }
      b(0xcecc91,s*.585,1.31,-.17,.108,.212,.34);
    }
    b(bark,-.21,1.937,-.345,.067,.72,.071);
    b(0x118571,.02,2.119,-.345,.42,.266,.06);
    b(brass,.018,2.119,-.345,.11,.113,.084,0,0,Math.PI/4);
  }else{
    b(skin,0,.413,0,.479,.57,.41);
    b(toe,0,.39,.19,.339,.41,.083);
    b(moss,0,.47,-.194,.593,.597,.28);
    for(const s of [-1,1]){
      for(const y of [.329,.604])b(leaf,s*.14,y,-.352,.245,.233,.124);
      b(skin,s*.148,.101,.107,.209,.202,.34);
      b(toe,s*.148,.05,.274,.176,.087,.071);
      b(skin,s*.308,.49,.065,.153,.329,.204);
      b(bark,s*.308,.421,.065,.166,.061,.217);
    }
    b(trim,0,.649,0,.535,.109,.474);
    b(trim,-.12,.543,.248,.12,.217,.051,0,0,-.29);
    b(brass,0,.642,.249,.081,.081,.029,0,0,Math.PI/4);
    b(bark,-.337,.335,.167,.213,.297,.271);
    b(0xc5762e,-.337,.397,.292,.22,.12,.06);
    b(brass,-.337,.353,.334,.072,.067,.027);
    for(const y of [.121,.346])b(0x533728,.34,y,.273,.217,.043,.22);
    for(const x of [.26,.42])b(0x734728,x,.235,.278,.025,.215,.164);
  }
  const mesh=finish().children[0];
  mesh.castShadow=mesh.receiveShadow=fight;
  return mesh;
}

// Keep local rotations of armor, bell strikers and wings. Do not combine
// moving joints, the phase-changing crown or other animated materials.
export function batchBoxes(T,box,white,parent,exclude){
  const batch=coloredBlocks(T,box,white);
  const parts=parent.children.filter(m=>m.geometry===box&&m!==exclude&&!m.isInstancedMesh);
  if(parts.length<2)return;
  for(const m of parts){
    batch.cube(m.material.color,...m.position,...m.scale,m.rotation.x,m.rotation.y,m.rotation.z);
    parent.remove(m);
  }
  const mesh=batch.finish().children[0];
  mesh.castShadow=parts[0].castShadow;
  mesh.receiveShadow=parts[0].receiveShadow;
  parent.add(mesh);
  return mesh;
}
