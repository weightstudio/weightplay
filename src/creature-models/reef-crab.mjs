import {habitatModel} from './habitat.mjs?v=bb884bea2206&wp-media=e2056781daa3305f';

// Map the habitat crab to a single board cell. Preserve local roll while
// separating the outer pincers so wind-up and strike follow the simulation.
const model=habitatModel('crab');
const shell=model[0][0];
export function reefCrab(part,type,tint,wind,strike,time) {
  const lift=wind ? .16+.16*wind : 0;
  for (const [color,x,y,z,w,h,d,roll=0] of model) {
    const claw=Math.abs(x)>1;
    part(x*.323-(claw?Math.sign(x)*strike*.129:0),
      y*.362+(claw?lift:0), z*.342+(claw?strike*.23:0),
      w*.33,h*.362,d*.342,color===shell?tint:color,0,roll);
  }
  for(const sign of [-1,1]){
    const x=sign*(.292-strike*.129);
    part(x,.416+lift,.225+strike*.23,.082,.109,.154,0xffbc5a,0,sign*.2);
    part(sign*.191,.348,-.118,.119,.096,.19,tint,.18);
    if(type==='bolt'){
      part(sign*.206,.49,-.187,.135,.34,.147,0x512f73,-.64);
      part(sign*.206,.621,-.285,.16,.106,.153,0xec98ff,-.64);
    }
    if(type==='leech')part(sign*.082,.23,.246,.08,.239,.082,0xffebce,.28);
    if(type==='oracle')part(sign*.211,.46,-.165,.071,.38,.08,0x48d6ca,-.44,sign*.54);
  }
  if(type==='plated')for(let j=-1;j<=1;j++){
    part(j*.168,.399,-.046,.155,.136,.368,0x91b9dc,-.19);
    part(j*.168,.474,-.055,.11,.048,.209,0xcfeaff,-.19);
  }
  if(type==='urchin')for(let j=-2;j<=2;j++)
    part(j*.119,.501,-.082,.062,.372,.086,0xffdf73,-.32,-j*.22);
  if(type==='oracle'){
    part(0,.681,-.155,.208,.208,.208,0x90fff8,time,.785);
    part(0,.691,-.018,.088,.088,.07,0x125575,0,.785);
  }
}
