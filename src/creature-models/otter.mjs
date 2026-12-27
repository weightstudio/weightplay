// Front faces +Z. Head width is one unit excluding ears. Use a local palette
// and dimensions so a cockpit and a walking rig can share the same features.
export function otterHead({fur, shade, cream, nose, iris, metal, glass, glint=0xffffff}) {
  const parts = [
    [fur,0,0,0,1,.82,.81],
    [fur,0,.405,-.02,.77,.1,.64],
    [cream,0,-.253,.415,.68,.237,.172],
    [nose,0,-.262,.508,.046,.11,.034],
    [nose,0,-.167,.53,.191,.12,.098],
    [shade,0,.313,.138,1.036,.127,.612],
    [metal,0,.38,.44,.285,.079,.09]
  ];
  for(const side of [-1,1]) {
    parts.push(
      [fur,side*.521,.267,-.08,.236,.282,.243],
      [shade,side*.543,.274,.046,.114,.142,.055],
      [cream,side*.269,-.178,.419,.353,.17,.162],
      [iris,side*.228,.037,.418,.137,.182,.075],
      [glint,side*.228-.022,.082,.464,.045,.054,.021],
      [metal,side*.255,.389,.361,.368,.291,.188],
      [shade,side*.255,.391,.449,.295,.221,.057],
      [glass,side*.255,.4,.484,.232,.165,.041],
      [glint,side*.255-.054,.438,.507,.084,.05,.015]
    );
  }
  return parts;
}
