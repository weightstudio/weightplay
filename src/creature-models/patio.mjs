// Z up, front faces -Y. Each builder receives the local palette and
// emits (surface, color, x, y, z, width, depth, height, yaw).
export function planter(box,C){
    // Joined planter planks, soil, stems and intentionally square flower heads.
    box('wood',C.woodDark,0,0,.22,1.62,.62,.40);
    for(const z of [.12,.26,.40])box('wood',C.woodLight,0,-.325,z,1.64,.065,.095);
    for(const x of [-.75,.75])box('wood',C.wood,x,0,.26,.085,.70,.47);
    box('soil',C.soil,0,0,.43,1.40,.48,.055);
    for(const [i,x] of [-.52,0,.52].entries()){
      const height=[.79,.94,.83][i];box('leaf',C.leaf,x,0,(height+.43)/2,.055,.055,height-.43);
      box('leaf',C.leafLight,x-.11,.015,.61,.26,.16,.075,.25);
      box('leaf',C.leaf,x+.10,.04,.70,.25,.14,.075,-.25);
      const color=i===1?C.white:C.flower;
      for(const [dx,dz] of [[-.12,0],[.12,0],[0,-.12],[0,.12]])box('petal',color,x+dx,-.025,height+dz,.16,.12,.16);
      box('petal',C.gold,x,-.10,height,.115,.065,.115);
    }
    for(const x of [-.52,0,.52]) {
      box('leaf',C.leaf,x,.155,.55,.245,.143,.206);
      box('leaf',C.leafLight,x,.145,.673,.121,.113,.081);
    }
    for(const x of [-.60,.60])box('metal',C.metal,x,-.365,.25,.05,.025,.05);
}

export function bench(box,C){
    // Slatted bench with armrests, braces and visible metal fixings.
    for(const x of [-.65,.65]){
      for(const y of [-.24,.24])box('metal',C.metal,x,y,.32,.11,.11,.64);
      box('metal',C.metal,x,.25,.82,.10,.10,1.05);
      box('metal',C.metal,x,-.01,.66,.09,.66,.085);
      box('wood',C.woodDark,x,-.01,.73,.16,.72,.09);
    }
    for(const y of [-.25,0,.25])box('wood',C.woodLight,0,y,.48,1.82,.20,.11);
    for(const z of [.82,1.06])box('wood',C.woodLight,0,.29,z,1.82,.11,.18);
    for(const x of [-.66,.66])for(const z of [.82,1.06])box('metal',C.metal,x,.218,z,.05,.02,.05);
    for(const x of [-.44,.44]){
      box('cloth',C.teal,x,0,.57,.81,.535,.081);
      box('cloth',C.cream,x,-.208,.618,.805,.041,.016);
    }
    box('wood',C.wood,0,.25,.15,1.36,.10,.095);
}

export function lantern(box,C){
    // Square lantern, metal cage and warm translucent panes around a small light.
    box('metal',C.metal,0,0,.10,.62,.55,.15);
    box('metal',C.metal,0,0,.92,.62,.55,.13);
    box('metal',C.metal,0,0,1.025,.47,.42,.10);
    box('metal',C.metal,0,0,1.11,.29,.28,.08);
    for(const x of [-.24,.24])for(const y of [-.20,.20])box('metal',C.metal,x,y,.52,.065,.065,.77);
    for(const z of [.26,.78])box('metal',C.gold,0,0,z,.568,.507,.047);
    box('glass',C.glass,0,0,.51,.42,.36,.66);
    box('glow',C.goldLight,0,0,.47,.15,.15,.35);
    box('metal',C.metal,0,0,1.25,.06,.07,.23);
    box('metal',C.metal,0,-.01,1.38,.32,.075,.07);
    for(const x of [-.13,.13])box('metal',C.metal,x,-.01,1.30,.065,.075,.18);
}
