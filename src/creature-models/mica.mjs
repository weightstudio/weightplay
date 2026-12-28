// Mica the fennec. Face towards -Z, helmet reflector towards the chase camera.
// The caller supplies the costume palette and owns the head pivot.
export function micaHelmet(box) {
  box('fur',0,0,0,.70,.56,.53);
  box('cream',0,-.114,-.245,.56,.23,.292);
  box('eye',0,-.051,-.404,.137,.082,.067);
  box('ear',0,-.174,-.395,.146,.046,.028);
  for(const s of [-1,1]){
    box('cream',s*.282,-.119,-.189,.178,.17,.19,s*.23);
    box('eye',s*.189,.029,-.274,.117,.147,.039);
    box('white',s*.17,.067,-.303,.041,.042,.023);
    box('eye',s*.197,.139,-.29,.163,.035,.036,-s*.21);
    // Sloping ears taper into cream tips above the helmet rim.
    box('fur',s*.342,.535,.018,.286,.511,.168,-s*.39);
    box('fur',s*.443,.755,.018,.193,.196,.166,-s*.39);
    box('ear',s*.369,.587,-.079,.163,.355,.048,-s*.39);
    box('cream',s*.474,.823,.018,.146,.121,.169,-s*.39);
    box('cream',s*.38,.613,.103,.078,.244,.034,-s*.39);
    box('indigo',s*.337,.114,.043,.088,.282,.348);
    box('blue',s*.356,.133,.184,.077,.103,.129);
  }
  box('indigo',0,.259,0,.72,.242,.612);
  box('indigo',0,.389,0,.522,.101,.503);
  box('cream',0,.217,0,.736,.049,.622);
  box('indigo',0,.205,-.348,.627,.071,.165);
  for(const side of [-1,1]) {
    box('blue',side*.16,.343,.31,.104,.047,.023);
    box('sand',0,.26,side*.331,.153,.153,.051,Math.PI/4);
    box('glass',0,.26,side*.368,.094,.094,.026,Math.PI/4);
  }
}
