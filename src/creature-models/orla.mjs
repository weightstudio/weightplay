// Orla, facing +Z. Local head origin between the eyes, at skull depth.
// Parts use [color, x, y, z, width, height, depth] for merged block meshes.
const blue=0x2635ab,night=0x141653,violet=0x6634c5,gold=0xffaa16,light=0xffdf58,
  down=0xfff4df,feather=0xcd8651,brown=0x814536,ink=0x2c1424,ice=0x61f1ff;

export function owlHead(cast=false){
  const parts=[
    [brown,0,0,0,1.22,.83,.89],[down,0,-.08,.385,1.14,.65,.229],
    [gold,0,-.03,.551,.23,.049,.058],[0xff8613,0,-.13,.565,.15,.145,.17],
    [cast?ink:0xe44b09,0,cast?-.244:-.218,.54,cast?.142:.1,cast?.139:.076,.138],
    [night,0,.466,0,1.08,.225,.84],[gold,0,.435,0,1.112,.049,.866],
    [blue,0,.62,0,1.53,.123,1.055],[night,0,.695,0,1.44,.061,.99],
    [violet,.744,.401,-.24,.044,.452,.05],[gold,.744,.208,-.24,.137,.14,.139],
    [violet,.744,.055,-.24,.163,.189,.159],
    [gold,0,.356,.458,.208,.152,.097],[ice,0,.356,.51,.099,.099,.055]
  ];
  // Stepped crescent on the front of the mortarboard.
  for(const [x,y,w,h] of [[-.118,.681,.136,.181],[-.095,.795,.107,.089],
    [-.038,.852,.075,.043],[-.067,.565,.158,.104],[.033,.537,.102,.065],[.112,.59,.083,.058],[.155,.651,.039,.076]])
    parts.push([light,x,y,.54,w,h,.095]);
  for(const s of [-1,1]){
    parts.push([feather,s*.548,.197,.241,.216,.195,.476],
      [brown,s*.628,.311,.179,.139,.228,.317],[feather,s*.686,.412,.165,.094,.122,.323],
      [down,s*.271,.041,.459,.443,.489,.123],
      [ink,s*.247,.015,.533,.208,.282,.059],
      [0xb54813,s*.247,-.061,.562,.125,.082,.02],
      [0xffffff,s*.247-.042,.089,.57,.079,.081,.031],
      [0xff9b73,s*.451,-.223,.51,.151,.062,.033],
      [gold,s*.273,.205,.553,.359,.044,.059],
      [gold,s*.273,-.175,.553,.359,.044,.059],
      [light,s*.474,.015,.551,.048,.344,.059],
      [gold,s*.091,.015,.551,.042,.344,.059],
      [light,s*.514,.619,.53,.067,.071,.036]);
  }
  return parts;
}

export function owlPose(root,frame=0){
  const focus=frame===1,cast=frame===2;
  const body=root.child(0,focus?.666:.76,0,focus?.095:0);
  body.box(0,0,0,.91,1,.707,blue);
  body.box(0,-.421,0,.93,.081,.72,gold);
  body.box(0,.295,0,1.017,.218,.762,night);
  body.box(0,.202,0,1.028,.063,.783,gold);
  body.box(0,.186,.411,.239,.239,.089,gold,0,0,.785);
  body.box(0,.186,.465,.144,.144,.051,ice,0,0,.785);
  body.box(.287,-.21,.393,.394,.334,.212,brown);
  body.box(.287,-.131,.472,.41,.172,.1,feather);
  body.box(.287,-.213,.521,.078,.116,.056,light);
  body.box(-.148,-.117,.362,.095,.278,.05,gold);
  body.box(-.148,-.117,.369,.224,.087,.055,light);
  const head=body.child(0,.816,.028,focus?.142:cast?-.146:-.075,0,focus?-.09:.039);
  for(const [color,...p] of owlHead(cast))head.box(...p,color);
  for(const s of [-1,1]){
    root.box(.271*s,.179,0,.233,.279,.219,feather);
    root.box(.271*s,.082,.087,.315,.163,.415,0xff8e17);
    const wing=body.child(s*.42,.297,0,focus?-.79:-.107,0,s*(cast?1.86:focus?.205:.569));
    wing.box(0,-.25,0,.336,.541,.531,brown);
    wing.box(0,-.199,.053,.351,.555,.486,blue);
    wing.box(s*.187,-.353,.055,.121,.314,.454,violet);
    wing.box(0,-.48,.064,.485,.063,.49,gold);
    wing.box(0,-.236,.301,.202,.062,.043,light);
    wing.box(0,-.236,.308,.061,.231,.044,light);
    for(let i=-1;i<=1;i++)
      wing.box(s*i*.146,-.569-i*.068,.029,.141,.409+i*.049,.412,i===0?down:feather,0,0,s*i*.152);
  }
}
