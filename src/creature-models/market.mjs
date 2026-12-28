import {travelerHead} from './traveler-head.mjs?v=34251de8130c&wp-media=6ab1048eebbfc435';
import {ruxHead,axle} from './rux.mjs?v=05fd9cb252b8&wp-media=2b6e5b4a1e44b992';

// Supply transform nodes directly for instancing, avoiding a transient
// BoxGeometry, Mesh and material allocation per moving character part.
export function cuboid(T,parent,name,color,x,y,z,w,h,d,roll=0){
  const node=new T.Object3D();
  node.name=name;
  node.position.set(x,y,z);
  node.rotation.z=roll;
  node.userData.cuboid={size:new T.Vector3(w,h,d),color};
  parent.add(node);
  return node;
}

export function employeeFace(T,group,primary){
  const block=(...args)=>cuboid(T,group,...args);
  if(primary){
    const {face,gear}=ruxHead();
    const place=(name,[c,x,y,z,w,h,d,roll=0],offset=[0,0,0])=>
      block(name,c,(x+offset[0])*.72,1.381+(y+offset[1])*.72,.01+(z+offset[2])*.72,w*.72,h*.72,d*.72,roll);
    for(const p of face)place('rux-face',p);
    for(const p of gear)place('rux-gearhorn',p,axle);
    return;
  }
  for(const [c,x,y,z,w,h,d,a] of travelerHead({fur:0xbe895a,inner:0xf5b3a2})){
    block('clerk-face',c,x*.341,1.375+(y-2.35)*.394,z*.365,w*.341,h*.394,d*.365,a);
  }
  block('uniform-cap',0x064951,0,1.704,.02,.543,.163,.53);
  block('uniform-brim',0x17a593,0,1.65,.27,.67,.07,.25);
  block('cap-badge',0xf1be42,0,1.74,.296,.15,.1,.035);
}

export function shopper(T,kind,fur){
  const root=new T.Group();
  const shirt=({rabbit:0xe4688c,bear:0x317eac,fox:0x3269ad,cat:0x9274c1})[kind]??0x718da4;
  const block=(...args)=>cuboid(T,root,...args);
  const style={rabbit:kind==='rabbit',fox:kind==='fox',cat:kind==='cat',fur,inner:0xff9c9b};
  for(const [c,x,y,z,w,h,d,a] of travelerHead(style)){
    block('customer-face',c,x*.33,1.148+(y-2.35)*.37,.012+z*.38,w*.33,h*.37,d*.38,a);
  }
  block('customer-shirt',shirt,0,.59,0,.55,.52,.43);
  block('customer-collar',0xffeed2,0,.82,.23,.38,.075,.05);
  block('customer-pocket',0xc6d9df,.16,.65,.24,.13,.13,.035);
  block('customer-backpack',0x854621,0,.61,-.3,.36,.41,.17);
  block('customer-pack-flap',0xdf8841,0,.78,-.398,.36,.112,.04);
  block('customer-pack-buckle',0xffca45,0,.69,-.418,.084,.084,.033);
  for(const side of [-1,1]){
    const joint=(name,x,y)=>{
      const pivot=new T.Group();
      pivot.name='customer-'+name+(side<0?'-left':'-right');
      pivot.position.set(x,y,0);
      root.add(pivot);
      return pivot;
    };
    block(side<0?'customer-brow-left':'customer-brow-right',0x473039,side*.189,1.293,.293,.139,.031,.026);
    const arm=joint('arm',side*.35,.771);
    cuboid(T,arm,'customer-sleeve',shirt,0,-.159,0,.155,.327,.19);
    cuboid(T,arm,'customer-hand',fur,0,-.39,.018,.164,.146,.19);
    const leg=joint('leg',side*.142,.385);
    cuboid(T,leg,'customer-trouser',0x635036,0,-.145,0,.19,.28,.22);
    cuboid(T,leg,'customer-shoe',0x402b29,0,-.295,.055,.21,.133,.3);
    if(style.cat)block('whisker',0x57475f,side*.233,1.064,.302,.17,.025,.024,side*.13);
  }
  if(style.fox){
    block('brush',fur,-.12,.4,-.424,.18,.42,.177,.62);
    block('tail-tip',0xfff2cd,-.263,.606,-.425,.18,.128,.177,.62);
  }
  const bag=new T.Group();
  bag.name='customer-purchase';
  bag.position.set(.26,.61,.367);
  bag.visible=false;
  root.add(bag);
  cuboid(T,bag,'bag',0xf5c074,0,0,0,.254,.278,.204);
  cuboid(T,bag,'bag-band',0xfff5df,0,.089,0,.263,.062,.211);
  cuboid(T,bag,'bag-goods',0x2fb998,0,.165,0,.113,.107,.11);
  return root;
}
