import {ruxHead,axle,workshop} from './rux.mjs?v=05fd9cb252b8&wp-media=2b6e5b4a1e44b992';

const steel=0x85879d,slate=0x49405a,hide=0xa8a4ad,brass=0xffac29,gold=0xffd756;
const leather=0x8f4525,boot=0x543039,jade=0x07878d,trim=0x24c5c1;

export function smithBody(){
  const parts=[
    [steel,0,.68,0,.741,.69,.525],[hide,0,.72,.252,.42,.42,.086],
    [jade,0,.974,.002,.839,.242,.645],[trim,0,.88,.25,.543,.136,.206],
    [jade,-.127,.782,.318,.158,.244,.097],[brass,.132,.878,.374,.092,.093,.054],
    [boot,0,.489,.02,.801,.174,.594],[brass,0,.49,.338,.224,.207,.087],
    [gold,0,.489,.387,.144,.136,.035],[leather,0,.489,.41,.07,.074,.021],
    [jade,0,.809,-.408,.961,.801,.423],[boot,0,1.06,-.407,1.022,.157,.464],
    [brass,0,1.131,-.427,1.048,.063,.488],[leather,0,.596,-.478,1.013,.112,.404]
  ];
  for(const side of [-1,1])parts.push(
    [leather,side*.252,.695,.292,.104,.474,.086],
    [brass,side*.252,.683,.354,.133,.139,.053],
    [boot,side*.252,.683,.383,.075,.065,.026],
    [leather,side*.311,.415,.317,.182,.226,.134],
    [brass,side*.311,.461,.397,.052,.067,.039],
    [steel,side*.213,.294,0,.269,.32,.346],
    [slate,side*.213,.149,.038,.318,.191,.418],
    [steel,side*.213,.106,.099,.337,.185,.464],
    [boot,side*.383,1.209,-.465,.171,.301,.19],
    [brass,side*.383,1.354,-.465,.206,.067,.215],
    [boot,side*.509,.827,-.401,.124,.316,.274],
    [0xff6e19,side*.579,.825,-.403,.05,.213,.185],
    [0xffec67,side*.604,.813,-.407,.035,.128,.105]
  );
  for(const side of [-1,1])for(let i=-1;i<=1;i++)parts.push([gold,side*.213+i*.097,.087,.338,.08,.102,.049]);
  return parts;
}
function glove(){
  return [
    [steel,0,-.181,0,.224,.462,.245],
    [jade,0,-.023,0,.317,.237,.345],
    [trim,0,.085,0,.244,.069,.312],
    [brass,0,-.117,0,.346,.052,.373],
    [leather,0,-.291,.006,.293,.144,.318],
    [gold,0,-.29,.175,.076,.069,.039],
    [slate,0,-.441,.02,.28,.2,.306],
    [hide,-.064,-.448,.164,.111,.157,.058],
    [hide,.064,-.448,.164,.111,.157,.058]
  ];
}
function restingBody(){
  const parts=smithBody();
  for(const side of [-1,1])for(const [c,x,y,z,w,h,d] of glove())
    parts.push([c,side*.45+x,.927+y,.09+z,w,h,d]);
  return parts;
}

// Body, neck and gear are independent rigid meshes sharing one material.
export function smith(T,unit){
  const rig=workshop(T,unit),group=new T.Group();
  rig.mount(group,restingBody());
  const {skull,horn}=rig.head(group,0,1.427,.01,1,{spin:true});
  return {group,skull,horn,dispose:rig.dispose};
}

export function smithPose(root,frame){
  const wind=frame===1,guard=frame===2;
  const body=root.child(0,0,0,0,wind?.175:guard?-.15:-.161);
  const {face,gear}=ruxHead();
  const head=body.child(0,1.427,.01,wind?.116:-.055,.073,guard?.087:0);
  function draw(parent,parts){
    for(const [color,x,y,z,w,h,d,roll=0] of parts)parent.box(x,y,z,w,h,d,color,0,0,roll);
  }
  draw(body,smithBody());
  draw(head,face);
  draw(head.child(...axle,0,0,frame*.36),gear);
  for(const side of [-1,1]){
    const arm=body.child(side*.45,.927,.09,wind?-.59:guard?-1.46:-.232,guard?-side*.37:0,wind?side*.57:side*.086);
    draw(arm,glove());
  }
}
