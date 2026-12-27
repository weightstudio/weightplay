export const kits=['base','quick','steady','soft'].map((id,i)=>({id,unlock:[0,5,20,30][i]}))
// m stalker, r ram, s seer, g guard, h healer, b monarch
const packs=[
 'mm mmm mm/m mmmm mm/mmm',
 // Introduce armor alone, then flank it with a ram. Stage 8 is a breather
 // before the two-ram formation and the monarch's armored second phase.
 'g mgr/mm rr/mm rgr/mm rbm',
 'smm sm/rr ss/mm mrr/sm sbm',
 'gm gmm/r gg/sm sgm/rr gbm',
 'hmm hrm/s hgg/mm hs/rrg hbm',
 'ssg/rr hrm/gm ggr/ssm hsr/ggm bg/sr',
 'rmg/mm sr/gg ggh/rr rss/hmm br/gm',
 'ssh/mmm rrh/gs sgr/rms ggh/ssr bs/hm',
 'grr/gg mhs/srr rr/gg/hs ghm/ssr bg/rs',
 'hsg/rrm ggs/hrr rss/ghm ss/rr/gg bh/gs',
 'grh/srm hss/ggm rr/hs/gg sgh/grr bs/ghr',
 'hhm/sgr gs/rr/hm hrr/gg/ss gg/hs/rrm bb/hgr'
]
export const stages=packs.flatMap((line,i)=>line.split(' ').map((code,j)=>{
 const id=i*5+j+1,waves=code.split('/')
 // The vanguard sets up the angle of the next attack.
 const vanguards=['','mm','rm','sm','rgm','gsm','hmm','sgm','rrm','gms','rgh','ssr']
 if(i>0)waves.unshift(vanguards[i])
 if(i>=4)waves.push(['rs','mg','rmh','sg','rg','smm'][j])
 if(i>=6)waves.splice(2,0,['grm','mss','rhg','grr','hms'][j])
 if(i>=9)waves.splice(-1,0,['ghs','rrs','hrm','rgs','hgg'][j])
 if(j===4&&i>0)waves.push(waves.splice(waves.findIndex(w=>w.includes('b')),1)[0])
 return {id,chapter:id>30?2:1,waves,total:waves.join('').length,pattern:(j+i)%5,
   item:id>30?['ice','heart','nova'][(id+i)%3]:id>5&&j%2?'heart':'',rift:id>35&&j!==1}
}))
