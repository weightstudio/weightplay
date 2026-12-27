// Block beetles face +Z. Coordinates are relative to the shell centre.
// Parts are returned per rig so a pose or palette change cannot leak.
export function beetleParts({coat, rim, eye = 0xffda72, dark = 0x302638}) {
  const shell = [[dark, 0, -.06, 0, .86, .29, .91]];
  const face = [[dark, 0, -.073, .534, .63, .358, .37]];
  for (const s of [-1, 1]) {
    shell.push(
      [coat, s*.221, .105, -.018, .406, .258, .906, -s*.144],
      [rim, s*.271, .213, -.094, .116, .107, .614, -s*.144],
      [rim, s*.363, .113, .274, .11, .139, .13]
    );
    face.push(
      [eye, s*.166, -.025, .722, .125, .106, .049, s*.18],
      [rim, s*.249, -.193, .747, .115, .133, .207, -s*.25],
      [dark, s*.247, .155, .51, .084, .258, .089, -s*.41],
      [eye, s*.298, .277, .51, .122, .105, .121]
    );
  }
  return { shell, face };
}
