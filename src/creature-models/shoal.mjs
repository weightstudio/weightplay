// Local +X is the swimming direction. Three instance buffers cover the
// bodies, forked tails and paired fins, regardless of the school size.
export function createShoal(T,count) {
  const root=new T.Group();
  const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.21,roughness:.41});
  const gold=0xffc34e,cream=0xfff5da,ink=0x123144,blue=0x326382;
  function layer(n,build){
    const xyz=[],rgb=[];
    function triangle(a,b,c,hex){
      const tint=new T.Color(hex);
      xyz.push(...a,...b,...c);
      for(let i=0;i<3;i++)rgb.push(tint.r,tint.g,tint.b);
    }
    build(triangle);
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    geo.computeVertexNormals();
    const mesh=new T.InstancedMesh(geo,material,n);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.boundingSphere=new T.Sphere(new T.Vector3(),7.3);
    root.add(mesh);
    return mesh;
  }
  const bodies=layer(count,tri=>{
    let last;
    // The rings widen behind the gills and narrow sharply at the tail.
    for(const [x,h,w] of [[-.25,.024,.016],[-.13,.072,.042],[-.07,.098,.058],
      [.065,.115,.071],[.096,.11,.068],[.168,.086,.056],[.27,.018,.013]]){
      const ring=Array.from({length:8},(_,k)=>[x,h*Math.cos(k*Math.PI/4),w*Math.sin(k*Math.PI/4)]);
      for(let k=0;k<8;k++){
        const j=(k+1)%8;
        if(last){
          const color=k===3||k===4?cream:x===.096||x===-.07?blue:k===0||k===7?0xc27727:gold;
          tri(last[k],last[j],ring[j],color);
          tri(last[k],ring[j],ring[k],color);
        }else tri([x,0,0],ring[j],ring[k],gold);
        if(x===.27)tri([x,0,0],ring[k],ring[j],cream);
      }
      last=ring;
    }
    tri([-.12,.065,0],[.057,.094,0],[-.074,.176,0],blue);
    tri([-.11,.076,0],[-.074,.176,0],[-.154,.15,0],gold);
    for(const s of [-1,1]){
      const eye=[.171,.024,s*.068];
      const rim=Array.from({length:8},(_,k)=>[.171+.025*Math.cos(k*Math.PI/4),.024+.025*Math.sin(k*Math.PI/4),s*.043]);
      for(let k=0;k<8;k++)tri(eye,rim[k],rim[(k+1)%8],k===1?cream:ink);
    }
  });
  const tails=layer(count,tri=>{
    for(const s of [-1,1]){
      tri([.008,0,0],[-.106,0,0],[-.152,.127*s,0],gold);
      tri([.008,0,0],[-.152,.127*s,0],[-.082,.111*s,0],blue);
    }
  });
  const fins=layer(count*2,tri=>{
    tri([.035,0,0],[-.118,0,.069],[-.054,.041,.058],blue);
    tri([.035,0,0],[-.054,-.041,.058],[-.118,0,.069],cream);
  });
  for(let i=0;i<count;i++){
    const tint=new T.Color(i%3?0xffffff:0x78f5ff);
    bodies.setColorAt(i,tint);
    tails.setColorAt(i,tint);
  }
  const pose=new T.Object3D(),joint=new T.Object3D();
  function update(t){
    for(let i=0;i<count;i++){
      const a=t*.29+i*.135;
      pose.position.set(5.8*Math.sin(a),Math.sin(i*6.9+a)*.48,2*Math.cos(a)+Math.sin(i*17)*.6);
      pose.rotation.y=Math.atan2(2*Math.sin(a),5.8*Math.cos(a));
      pose.updateMatrix();
      bodies.setMatrixAt(i,pose.matrix);
      joint.position.set(-.229,0,0);
      joint.rotation.set(0,Math.sin(t*9+i)*.46,0);
      joint.updateMatrix();
      tails.setMatrixAt(i,joint.matrix.premultiply(pose.matrix));
      for(const s of [-1,1]){
        joint.position.set(.034,-.021,s*.051);
        joint.rotation.set((s<0?Math.PI:0)+s*.27*Math.sin(t*6+i),0,0);
        joint.updateMatrix();
        fins.setMatrixAt(2*i+(s+1)/2,joint.matrix.premultiply(pose.matrix));
      }
    }
    for(const layer of root.children)layer.instanceMatrix.needsUpdate=true;
  }
  function dispose(){
    for(const layer of root.children){layer.geometry.dispose();layer.dispose();}
    material.dispose();
    root.clear();
  }
  return {root,update,dispose};
}
