export function createCar(T){
 const g=new T.Group(), wheels=[];
 const paint=new T.MeshPhysicalMaterial({color:0x080d13,metalness:.85,roughness:.18,clearcoat:1});
 const glass=new T.MeshPhysicalMaterial({color:0x123044,metalness:.3,roughness:.13});
 const rubber=new T.MeshStandardMaterial({color:0x08090b,roughness:.9});
 const metal=new T.MeshStandardMaterial({color:0xb9c5cc,metalness:.9,roughness:.2});
 const dark=new T.MeshStandardMaterial({color:0x111820,metalness:.6,roughness:.3});
 const lamp=new T.MeshBasicMaterial({color:0xeaffff}),red=new T.MeshBasicMaterial({color:0xff1638});
 function p(geo,mat,x,y,z,rx=0,ry=0,rz=0){let m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=true;m.receiveShadow=true;g.add(m);return m}
 p(new T.BoxGeometry(2.08,.4,4.35),paint,0,.68,0);
 p(new T.BoxGeometry(1.98,.24,1.5),paint,0,.9,1.35);
 p(new T.BoxGeometry(1.94,.22,1.2),paint,0,.88,-1.55);
 p(new T.BoxGeometry(1.72,.62,1.82),glass,0,1.22,-.18);
 p(new T.BoxGeometry(1.8,.12,1.86),paint,0,1.57,-.18);
 for(let s of [-1,1]){
  p(new T.BoxGeometry(.09,.6,.13),paint,s*.78,1.22,.58,0,0,s*.08);
  p(new T.BoxGeometry(.09,.5,.13),paint,s*.78,1.2,-.92,0,0,-s*.08);
  p(new T.BoxGeometry(.12,.12,.32),paint,s*1.04,.98,.2);
  p(new T.BoxGeometry(.035,.34,1.2),dark,s*1.02,.67,-.05);
  p(new T.BoxGeometry(.04,.07,1.05),metal,s*1.04,.72,-.05);
  p(new T.BoxGeometry(.48,.13,.12),lamp,s*.67,.78,2.17);
  p(new T.BoxGeometry(.44,.14,.12),red,s*.67,.78,-2.17);
 }
 p(new T.BoxGeometry(.75,.2,.08),dark,0,.58,2.18);
 p(new T.BoxGeometry(1.98,.13,.28),dark,0,.48,2.12);
 p(new T.BoxGeometry(1.98,.14,.3),dark,0,.48,-2.12);
 p(new T.BoxGeometry(1.72,.07,.28),dark,0,1.42,-1.88);
 for(let s of [-1,1])p(new T.BoxGeometry(.09,.3,.1),dark,s*.62,1.28,-1.86);
 for(let x of [-1.04,1.04])for(let z of [-1.38,1.38]){
  let w=new T.Group();w.position.set(x,.43,z);g.add(w);
  let t=new T.Mesh(new T.CylinderGeometry(.39,.39,.25,36),rubber);t.rotation.z=Math.PI/2;t.castShadow=true;w.add(t);
  let hub=new T.Mesh(new T.CylinderGeometry(.25,.25,.265,32),metal);hub.rotation.z=Math.PI/2;w.add(hub);
  let cap=new T.Mesh(new T.CylinderGeometry(.09,.09,.28,20),dark);cap.rotation.z=Math.PI/2;w.add(cap);
  for(let n=0;n<10;n++){let q=n*Math.PI/5,s=new T.Mesh(new T.BoxGeometry(.035,.32,.045),metal);s.position.set(0,Math.sin(q)*.13,Math.cos(q)*.13);s.rotation.x=q;w.add(s)}
  wheels.push(t);
 }
 let sh=new T.Mesh(new T.CircleGeometry(1.5,32),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.22}));sh.rotation.x=-Math.PI/2;sh.position.y=.025;sh.scale.set(1,1.65,1);g.add(sh);
 g.position.set(0,0,8);return {group:g,wheels};
}