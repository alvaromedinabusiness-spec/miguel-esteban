// Cabeza real del personaje: cara de los modelos libres, pelo teñido, tono de piel elegido y barba de pelo a capas.
(()=>{
const CARAS={h:[['Male_Adult_10','Business_Male_01','Male_Adult_08','Male_Adult_20'],['Male_Adult_02','Male_Adult_06'],['Male_Adult_03','Male_Adult_14','Male_Adult_07']],m:[['Female_Adult_09','Business_Female_01'],['Female_Adult_15','Female_Adult_05'],['Female_Adult_07','Female_Adult_04']]};
const HE={},CU={};let G=null,pide=0;
const smo=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
// postura de reposo calculada una vez en la CPU
const d64=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)},ES={};
const baja=n=>ES[n]??=new Promise((r,x)=>{const v=window.PERSONA;if(!v?.cab){const f=o=>{const k=document.currentScript?.dataset?.cab;if(k)f.cb[k](o);else v(o)};f.cab=1;f.cb={};window.PERSONA=f}const s=document.createElement('script');s.dataset.cab=n;window.PERSONA.cb[n]=o=>{s.remove();r(o)};s.onerror=()=>{s.remove();delete ES[n];x(n)};s.src='ciudad/p/'+n+'.js';document.head.append(s)});
async function cabeza(n0){if(HE[n0])return HE[n0];const{T}=M_,o=await baja(n0),a={n:n0,an:o.an},im=new Image();await new Promise(r=>{im.onload=im.onerror=r;im.src='data:image/webp;base64,'+o.t});const W=im.width,H=im.height,x0=Math.floor(W*2/3),q=document.createElement('canvas');q.width=W-x0;q.height=H;const c=q.getContext('2d',{willReadFrequently:true});c.drawImage(im,-x0,0);const px=c.getImageData(0,0,q.width,H).data;
 const t=new T.CanvasTexture(q);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.flipY=true;
 const L0=o.L[0],at=(b,n,k,F=1)=>({getX:i=>b[i*n]*k,getY:i=>b[i*n+1]*k,getZ:i=>b[i*n+2]*k,getComponent:(i,j)=>b[i*n+j]*k,count:b.length/n}),p=at(d64(L0.p,Int16Array),3,1/8000),n=at(d64(L0.m,Int8Array),3,1/127),u=at(d64(L0.u,Uint16Array),2,1/65535),sB=at(d64(L0.b,Uint8Array),4,1),sW=at(d64(L0.w,Uint8Array),4,1/255),ix=at(d64(L0.i,Uint16Array),1,1),d=d64(o.cu,Uint16Array),f=a.an.quieto[0],wt=o.bn*3,h2=T.DataUtils.fromHalfFloat,B={};
 const hu=b=>B[b]??=Array.from({length:12},(_,i)=>h2(d[(f*wt+b*3+(i>>2))*4+(i&3)]));
 const V=new Map(),P=[],N=[],U=[],I=[];const ver=i=>{let k=V.get(i);if(k!=null)return k;k=P.length/3;V.set(i,k);const x=p.getX(i),y=p.getY(i),z=p.getZ(i),nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);let X=0,Y=0,Z=0,A=0,C=0,D=0,s=0;for(let j=0;j<4;j++){const w=sW.getComponent(i,j);if(w<.004)continue;const m=hu(sB.getComponent(i,j));X+=w*(m[0]*x+m[1]*y+m[2]*z+m[3]);Y+=w*(m[4]*x+m[5]*y+m[6]*z+m[7]);Z+=w*(m[8]*x+m[9]*y+m[10]*z+m[11]);A+=w*(m[0]*nx+m[1]*ny+m[2]*nz);C+=w*(m[4]*nx+m[5]*ny+m[6]*nz);D+=w*(m[8]*nx+m[9]*ny+m[10]*nz);s+=w}P.push(X/s,Y/s,Z/s);const l=Math.hypot(A,C,D);l>.01?N.push(A/l,C/l,D/l):N.push(0,1,0);U.push((u.getX(i)-2/3)*3,u.getY(i));return k};
 for(let i=0;i<ix.count;i+=3)if(u.getX(ix.getX(i))>.6666)I.push(ver(ix.getX(i)),ver(ix.getX(i+1)),ver(ix.getX(i+2)));
 // referencias: punta de la nariz, centro y coronilla
 let top=-9;for(let i=0;i<P.length;i+=3)top=Math.max(top,P[i+1]);let cx=0,k=0;for(let i=0;i<P.length;i+=3)if(P[i+1]>top-.24){cx+=P[i];k++}cx/=k;let nz=-9,ny=0;for(let i=0;i<P.length;i+=3)if(Math.abs(P[i]-cx)<.02&&P[i+1]>top-.2&&P[i+1]<top-.1&&P[i+2]>nz){nz=P[i+2];ny=P[i+1];}
 const cz=nz-.115;for(let i=0;i<P.length;i+=3){P[i]-=cx;P[i+1]-=ny;P[i+2]-=cz}
 const col=(a,b)=>{const X=Math.max(0,Math.min(q.width-1,a*q.width|0)),Y=Math.max(0,Math.min(H-1,(1-b)*H|0)),i=(Y*q.width+X)*4;return[px[i]/255,px[i+1]/255,px[i+2]/255,px[i+3]/255]};
 const piel=c=>smo(.02,.07,c[0]-c[1])*smo(.01,.06,c[1]-c[2])*smo(.38,.5,c[0]);
 // tono medio de la piel en las mejillas, y del pelo por encima de la frente
 const M=[0,0,0],Q=[0,0,0];let mk=0,qk=0;for(let v=0;v<P.length/3;v++){const x=P[v*3],y=P[v*3+1],z=P[v*3+2],c=col(U[v*2],U[v*2+1]);if(z>.05&&Math.abs(x)>.025&&Math.abs(x)<.05&&y>-.03&&y<.015&&piel(c)>.6){for(let i=0;i<3;i++)M[i]+=c[i]**2.2;mk++}if(y>.095&&piel(c)<.3&&c[3]>.6){for(let i=0;i<3;i++)Q[i]+=c[i]**2.2;qk++}}
 const Rz=new Map(),pa=[];for(let v=0;v<P.length/3;v++){const k=[0,1,2].map(i=>Math.round(P[v*3+i]*5000)).join();if(!Rz.has(k))Rz.set(k,v);pa[v]=Rz.get(k)}const ra=v=>{while(pa[v]!=v)v=pa[v]=pa[pa[v]];return v};for(let i=0;i<I.length;i+=3){const a=ra(I[i]);pa[ra(I[i+1])]=a;pa[ra(I[i+2])]=a}
 const K={};for(let v=0;v<P.length/3;v++){const r=ra(v),q=K[r]??={n:0,y0:9,y1:-9,z0:9,x:0};q.n++;q.y0=Math.min(q.y0,P[v*3+1]);q.y1=Math.max(q.y1,P[v*3+1]);q.z0=Math.min(q.z0,P[v*3+2]);q.x=Math.max(q.x,Math.abs(P[v*3]))}
 let car=0,cd=9;for(let v=0;v<P.length/3;v++){const d=Math.hypot(P[v*3],P[v*3+1],P[v*3+2]-.115);if(d<cd){cd=d;car=ra(v)}}
 const T3=[];for(let i=0;i<I.length;i+=3){const r=ra(I[i]),q=K[r];T3.push(r==car?0:q.x<.062&&q.y1<.07&&q.z0>.02?1:q.y1<-.06?2:3)}
 return HE[a.n]={n:a.n,tex:t,P,N,U,I,T3,top:top-ny,pi:M.map(v=>v/Math.max(1,mk)),pe:Q.map(v=>v/Math.max(1,qk)),mk,qk}}
const geo=(h,fil)=>{const{T}=M_,g=new T.BufferGeometry(),I=[];for(let i=0;i<h.T3.length;i++)if(!fil||fil(h.T3[i]))I.push(h.I[i*3],h.I[i*3+1],h.I[i*3+2]);g.setAttribute('position',new T.Float32BufferAttribute(h.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(h.N,3));g.setAttribute('uv',new T.Float32BufferAttribute(h.U,2));g.setIndex(I);return g};
const COM=`
float pielD(vec3 c){return smoothstep(.02,.07,c.r-c.g)*smoothstep(.01,.06,c.g-c.b)*smoothstep(.3,.45,c.r);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// zona de barba en el espacio de la cara (origen en la punta de la nariz)
float zonaB(vec3 p,int t){float x=abs(p.x),y=p.y;float big=smoothstep(-.012,-.017,y+x*.12)*smoothstep(.036,.028,x)*smoothstep(-.036,-.03,y);
 float peri=smoothstep(.027,.02,x)*smoothstep(-.042,-.049,y);
 float man=smoothstep(.006,-.006,y+.043-.95*max(0.,x-.03))*smoothstep(-.004,.006,p.z-.028+.0*y);
 float pat=smoothstep(.006,-.004,abs(p.z-.036)-.011)*step(.05,x)*smoothstep(.03,.015,y);
 float lab=1.-smoothstep(1.25,.85,length(vec2(x/.029,(y+.0365)/.0085)));float z=t==1?max(big*smoothstep(.026,.02,x),max(peri,smoothstep(.005,.0,abs(x-.024))*smoothstep(-.02,-.025,y)*smoothstep(-.06,-.05,y))):max(big,max(man,pat));
 return z*lab*smoothstep(-.105,-.088,y);}
`;
const mat=(o)=>{const{T}=M_,m=new T.MeshStandardMaterial({map:o.tex,roughness:.56,alphaTest:.4,side:T.DoubleSide,envMapIntensity:.8}),U=m.userData.U={uP:{value:new T.Vector3(1,1,1)},uH:{value:new T.Color()},uB:{value:0},uL:{value:.2},uN:{value:new T.Color()}};m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='varying vec3 vQ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=position;');
 s.fragmentShader='varying vec3 vQ;uniform vec3 uP,uH,uN;uniform float uB,uL;float ruC=0.;\n'+COM+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 {vec3 c=sqrt(diffuseColor.rgb);float pi=pielD(c),x=abs(vQ.x),y=vQ.y,L=dot(diffuseColor.rgb,vec3(.3,.59,.11));
 float ojo=smoothstep(1.25,.9,length(vec2((x-.0315)/.0185,(y-.0345)/.0085)))*step(.03,vQ.z);
 float cara=smoothstep(.066,.05,x)*smoothstep(.046,.04,y)*step(.03,vQ.z);
 float pe=(1.-pi)*(1.-cara)*max(step(-.12,y),step(.058,x))*(1.-ojo);float ce=smoothstep(.45,.75,1.-L/(${'${L0}'}))*smoothstep(.041,.046,y)*smoothstep(.068,.06,y)*smoothstep(.06,.052,x)*smoothstep(.007,.012,x)*step(.0,vQ.z);
 float cue=smoothstep(-.052,-.082,y)*smoothstep(.078,.062,x)*step(-.075,vQ.z);pe*=1.-cue;diffuseColor.rgb=max(diffuseColor.rgb,vec3(1e-4));L=max(L,1e-4);vec3 pl=diffuseColor.rgb*mix(uP,vec3(mix(.62,1.,clamp(uP.g,0.,1.))),ojo),h=uH*clamp(pow(L/uL,.75),.25,1.75);pl=mix(pl,uN*(.86+.14*clamp(L/.3,0.,1.2)),cue*.88);diffuseColor.rgb=mix(pl,h,pe);diffuseColor.rgb=mix(diffuseColor.rgb,min(uH*.75,pl*1.1),ce*(1.-pe)*.7);ruC=pe*(1.-cara);
 if(uB>.5){float z=zonaB(vQ,int(uB+.5));diffuseColor.rgb=mix(diffuseColor.rgb,uH*.55,z*.62);}}`.replace('${L0}',(o.pi[0]*.3+o.pi[1]*.59+o.pi[2]*.11).toFixed(3))).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.66,ruC);')};return m};
// barba: capas finas de pelo sobre la propia cara
const barba=(h,g)=>{const{T}=M_,n=14,q=new T.InstancedMesh(g,null,n),m=new T.MeshStandardMaterial({roughness:.6,side:T.FrontSide}),U=m.userData.U={uH:{value:new T.Color()},uB:{value:2},uLa:{value:.006}};m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='varying vec3 vQ;varying float vC;uniform float uLa,uB;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vQ=position;vC=(float(gl_InstanceID)+1.)/${n}.;{float la=uLa*(1.+(uB>2.5?2.4*smoothstep(-.05,-.075,position.y)*smoothstep(.05,.01,abs(position.x)):0.));transformed+=normal*la*vC*(uB>2.5?.75:1.);transformed.y-=la*vC*vC*(uB>2.5?1.15:.35);}`);
 s.fragmentShader='varying vec3 vQ;varying float vC;uniform vec3 uH;uniform float uB;\n'+COM+s.fragmentShader.replace('#include <map_fragment>',`float zz=zonaB(vQ,int(uB+.5));if(zz<.08)discard;vec2 k=vec2(atan(vQ.x,vQ.z)*.085,vQ.y)*vec2(1500.,1150.);k.x+=sin(k.y*.21)*.8;vec2 ce=floor(k),fr=fract(k)-.5;float r=h21(ce);if(length(fr)>.62*(1.-vC*.72)||r*(.55+zz*.45)<vC*.62+(1.-zz)*.35)discard;diffuseColor.rgb=uH*(.45+.75*vC)*(.75+.5*r);`)};q.material=m;const M=new T.Matrix4();for(let i=0;i<n;i++)q.setMatrixAt(i,M);q.frustumCulled=false;q.layers.set(1);return q};
window.CABEZA=(PJ,listo)=>{const{T,avatar}=M_;const li=CARAS[PJ.sexo][PJ.corte]||CARAS[PJ.sexo][0],ca=window.CABF||li[Math.min(PJ.cara||0,li.length-1)],k=ca;if(G)G.visible=false;
 if(!CU[k]){if(pide!=k){pide=k;(async()=>{const h=await cabeza(ca),g=new T.Group();
  const g1=geo(h),ms=[new T.Mesh(g1,mat(h))];for(const m of ms){m.castShadow=true;m.layers.set(1);g.add(m)}const ba=ca.match(/Fem/)?null:barba(h,g1);if(ba)g.add(ba);const cu=new T.Mesh(new T.CylinderGeometry(.05,.062,.16,28,1,true).scale(1,1,.98).translate(0,-.205,-.012),new T.MeshStandardMaterial({roughness:.7}));cu.layers.set(1);cu.visible=!ca.match(/Fem/);g.cu=cu;g.add(cu);g.rotation.y=Math.PI;g.visible=false;avatar.add(g);CU[k]={g,ms:ms.map(m=>[m,h]),ba,h};pide=0;listo()})().catch(()=>{pide=0})}return false}
 const u=G=CU[k].g,lin=(c,f)=>new T.Color(c).multiplyScalar(f),pi=lin(M_.PIELES[PJ.piel],PJ.piel==0?.7:.8),hc=lin(M_.PELOS[PJ.pelo],1),z=PJ.sexo=='m'?.95:1;u.visible=true;u.scale.setScalar(z);u.position.set(0,1.652*z,.012);
 for(const[m,h]of CU[k].ms){const U=m.material.userData.U;U.uP.value.set(pi.r/h.pi[0],pi.g/h.pi[1],pi.b/h.pi[2]);U.uN.value.copy(pi).multiplyScalar(.8);U.uH.value.copy(hc);U.uL.value=Math.max(.012,h.pe[0]*.3+h.pe[1]*.59+h.pe[2]*.11);U.uB.value=PJ.sexo=='h'?PJ.barba||0:0}
 u.cu.material.color.copy(pi).multiplyScalar(.8);const b=CU[k].ba;if(b){b.visible=!!PJ.barba;const U=b.material.userData.U;U.uH.value.copy(hc);U.uB.value=PJ.barba||0;U.uLa.value=[0,.007,.0055,.014][PJ.barba||0]}
 return true};
CABEZA.fuera=()=>{if(G)G.visible=false};CABEZA.CU=CU;CABEZA.HE=HE;CABEZA.CARAS=CARAS})();
