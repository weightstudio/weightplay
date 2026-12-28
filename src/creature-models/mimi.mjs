// Mimi faces +Z. Face and ears can be drawn separately for animated pivots.
const white=0xfff7e7,cream=0xffddba,pink=0xff757c,ink=0x432031,teal=0x00888f,gold=0xffb519;
const bands=[0xf22c69,0xff831d,0xffd421,0x10c783,0x168cfc,0x8131e4];
export function rabbitFace(){
  const p=[[white,0,0,0,1,.81,.79],[cream,0,-.205,.38,.54,.28,.12],
    [ink,0,-.237,.456,.249,.19,.053],[pink,0,-.282,.491,.175,.076,.027],
    [white,0,-.178,.493,.102,.084,.033],[pink,0,-.104,.482,.119,.081,.074],
    [white,-.134,.385,.332,.158,.143,.139],[white,-.031,.414,.347,.115,.15,.146]];
  for(const s of [-1,1]){
    p.push([white,s*.414,-.148,.355,.23,.304,.147],[pink,s*.369,-.139,.435,.179,.122,.036],
      [ink,s*.222,.062,.408,.163,.227,.052],[0xa44223,s*.222,-.008,.437,.107,.077,.025],
      [0xffffff,s*.222-.031,.117,.444,.062,.066,.027],[ink,s*.228,.247,.402,.143,.045,.043]);
  }
  return p;
}
export function rabbitEar(side,fold=0){
  const parts=[];
  for(let i=0;i<6;i++){
    const bend=Math.max(0,i-2)*fold;
    const x=side*(i*.033+bend*.042),y=.047+i*.127-bend*.045,z=bend*.084;
    parts.push([white,x,y,z,.222,.151,.192],[bands[i],x,y,z+.098,.151,.134,.047]);
  }
  return parts;
}

export function rabbitBatch(T,geometry,material,parts){
  const mesh=new T.InstancedMesh(geometry,material,parts.length);
  const m=new T.Matrix4();
  parts.forEach(([color,x,y,z,w,h,d],i)=>{
    mesh.setMatrixAt(i,m.makeScale(w,h,d).setPosition(x,y,z));
    mesh.setColorAt(i,new T.Color(color));
  });
  mesh.castShadow=mesh.receiveShadow=true;
  mesh.computeBoundingSphere();
  return mesh;
}

export function rabbitPose(root,frame){
  const wind=frame===1,heal=frame===2;
  const pose=root.child(0,wind?.32:.405,0,wind?.12:heal?-.12:0,wind?.135:-.213,wind?.09:heal?-.12:.04);
  pose.box(0,.268,0,.61,.639,.481,white);
  pose.box(0,.235,.207,.4,.44,.113,cream);
  pose.box(0,.267,-.337,.85,.585,.387,teal);
  pose.box(0,.444,-.356,.898,.183,.405,0x14bab3);
  pose.box(.46,.279,-.325,.119,.325,.325,gold);
  pose.box(.52,.279,-.325,.035,.276,.276,teal);
  // Five raised tabs on the side of the medic's pack.
  pose.box(.551,.279,-.325,.047,.114,.114,gold);
  for(let i=0;i<5;i++){
    const a=2*Math.PI*i/5;
    pose.box(.551,.279+.086*Math.cos(a),-.325+.086*Math.sin(a),.045,.092,.05,gold,a);
  }
  for(let i=0;i<6;i++)pose.box((i-2.5)*.119,.522,.072,.122,.133,.573,bands[i]);
  const head=pose.child(0,.965,.012,-.063,.12,wind?.12:heal?-.07:.106);
  for(const [c,...dims] of rabbitFace())head.box(...dims,c);
  for(const s of [-1,1]){
    const ear=head.child(s*.265,.356,0,wind?-.52:heal?.15:-.09,0,s*(wind?-.32:heal?-.185:-.071));
    for(const [c,...dims] of rabbitEar(s,s===1&&!wind?.59:.06))ear.box(...dims,c);
    pose.box(s*.221,.238,.242,.074,.51,.081,teal);
    pose.box(s*.221,.291,.292,.098,.113,.037,gold);
    const arm=pose.child(s*.369,.347,.102,wind?-1.13:heal?-.6:-.31,0,s*(wind?.3:heal?2.03:s<0?1.84:.89));
    arm.box(0,-.146,0,.194,.365,.211,white);
    arm.box(0,-.362,0,.244,.226,.243,white);
    arm.box(0,-.362,.12,.133,.106,.037,pink);
    const leg=pose.child(s*.165,0,0,wind?-.26:heal&&s>0?-1.03:s<0?-1.08:.06,0,s*.144);
    leg.box(0,-.095,0,.235,.27,.25,cream);
    leg.box(0,-.248,.036,.245,.199,.35,white);
    leg.box(0,-.263,.207,.133,.095,.039,pink);
  }
  const charm=pose.child(-.313,.404,.362,0,0,.151);
  charm.box(0,0,0,.218,.218,.113,gold);
  charm.box(0,0,.06,.142,.049,.039,white);
  charm.box(0,0,.06,.049,.142,.039,white);
}
