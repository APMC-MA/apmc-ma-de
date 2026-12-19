// Hero globe (WebGL): the intro flies out from Mannheim towards Asia-Pacific, then the globe rests.
// Land is an even dot lattice set from a land mask, coasts and borders are fine lines (Natural Earth, see tools/globe_data.py).
// Cities and labels are real buttons above the canvas; a click sends the event "globe-hub" that main.js answers with the popover.
(function(){
  const cv = document.getElementById('globe'); if(!cv) return;
  const root = document.documentElement;
  const hero = cv.closest('.hero') || document.body;
  const slot = document.querySelector('.globe') || cv;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VER = ((document.currentScript && document.currentScript.src) || '').split('?')[1] || '';
  const showText = () => root.classList.add('intro-text');
  const go = () => root.classList.add('globe-go');
  const fallback = () => { cv.style.display = 'none'; slot.classList.add('globe--static'); go(); showText(); };

  const GLOPT = { alpha:true, antialias:false, premultipliedAlpha:true, powerPreference:'high-performance' };
  let gl = window.GLOBE_COAST ? (cv.getContext('webgl', GLOPT) || cv.getContext('experimental-webgl', GLOPT)) : null;
  if(!gl){ fallback(); return; }

  const rad = Math.PI/180, TAU = Math.PI*2;
  const vec = (lat,lon) => { const a=lat*rad, b=lon*rad; return [Math.cos(a)*Math.cos(b), Math.cos(a)*Math.sin(b), Math.sin(a)]; };
  const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
  const ease = t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
  const smooth = (a,b,v) => { const t=clamp((v-a)/(b-a),0,1); return t*t*(3-2*t); };

  const CITY_ZH = {Mannheim:'曼海姆',Frankfurt:'法兰克福',Paris:'巴黎',London:'伦敦',Zurich:'苏黎世',Vienna:'维也纳',Milan:'米兰',Beijing:'北京',Shanghai:'上海','Hong Kong':'香港',Seoul:'首尔',Tokyo:'东京',Singapore:'新加坡',Bangkok:'曼谷',Mumbai:'孟买',Jakarta:'雅加达',Taipei:'台北',Hanoi:'河内',Shenzhen:'深圳'};
  const ZHL = (root.lang||'').startsWith('zh');
  const C = { // name: [lat, lon]
    Mannheim:[49.49,8.47], Frankfurt:[50.11,8.68], Paris:[48.86,2.35], London:[51.51,-0.13], Zurich:[47.37,8.54], Vienna:[48.21,16.37], Milan:[45.46,9.19],
    Beijing:[39.90,116.40], Shanghai:[31.23,121.47], 'Hong Kong':[22.32,114.17], Seoul:[37.57,126.98], Tokyo:[35.68,139.69], Singapore:[1.35,103.82],
    Bangkok:[13.76,100.50], Mumbai:[19.08,72.88], Jakarta:[-6.21,106.85], Taipei:[25.03,121.57], Hanoi:[21.03,105.85], Shenzhen:[22.54,114.06]
  };
  const pairs = [ // Mannheim first: these lines draw first during the intro
    ['Mannheim','Beijing'],['Mannheim','Shanghai'],['Mannheim','Tokyo'],['Mannheim','Seoul'],['Mannheim','Singapore'],['Mannheim','Hong Kong'],['Mannheim','Mumbai'],['Mannheim','Bangkok'],
    ['Frankfurt','Shenzhen'],['Frankfurt','Taipei'],['Paris','Tokyo'],['Paris','Singapore'],['London','Hong Kong'],['London','Seoul'],['Zurich','Shanghai'],
    ['Vienna','Seoul'],['Milan','Bangkok'],['Frankfurt','Jakarta'],['Paris','Hanoi'],['Zurich','Mumbai']
  ];
  const arcs = pairs.map(([a,b],i) => {
    const A=vec(...C[a]), B=vec(...C[b]);
    const om = Math.acos(clamp(A[0]*B[0]+A[1]*B[1]+A[2]*B[2], -1, 1));
    const n=64, pts=[];
    for(let k=0;k<=n;k++){ const t=k/n, s0=Math.sin((1-t)*om)/Math.sin(om), s1=Math.sin(t*om)/Math.sin(om), h=1+Math.sin(Math.PI*t)*(0.08+om*0.1);
      pts.push([(A[0]*s0+B[0]*s1)*h, (A[1]*s0+B[1]*s1)*h, (A[2]*s0+B[2]*s1)*h]); }
    // Banner look: besides the centre line, fine hairlines run along each connection. They meet at both cities and
    // fan out in between like a bridge (offset sideways out of the plane of the great circle).
    const nx=A[1]*B[2]-A[2]*B[1], ny=A[2]*B[0]-A[0]*B[2], nz=A[0]*B[1]-A[1]*B[0], nl=Math.hypot(nx,ny,nz)||1;
    const home=a==='Mannheim', K=home?4:2, Wd=.010+.026*om, strands=[];
    for(let m=-K;m<=K;m++){ if(!m) continue; const sd=m/K, sp=[];
      for(let k=0;k<=n;k++){ const t=k/n, s0=Math.sin((1-t)*om)/Math.sin(om), s1=Math.sin(t*om)/Math.sin(om), h=1+Math.sin(Math.PI*t)*(0.08+om*0.1), o=sd*Wd*Math.sin(Math.PI*t);
        const px=A[0]*s0+B[0]*s1+nx/nl*o, py=A[1]*s0+B[1]*s1+ny/nl*o, pz=A[2]*s0+B[2]*s1+nz/nl*o, pl=Math.hypot(px,py,pz)||1;
        sp.push([px/pl*h, py/pl*h, pz/pl*h]); }
      strands.push({ pts:sp, a:(home?.24:.13)*(1-.5*Math.abs(sd)) }); }
    return { pts, strands, home, i, speed:.16+((i*37)%10)/100, off:(i*.618)%3.4 };
  });

  // Day and night: the sun stands over the Indian Ocean, so Europe and Asia lie in daylight
  // and the Americas, on the far side, are at night with their city lights.
  const sun = vec(-6, 62);

  // Camera: start close above Mannheim, end where Mannheim and Asia-Pacific are both in view
  const HOME = C.Mannheim;
  const START = { lon:HOME[1], lat:HOME[0], z:5 };
  const END   = { lon:72, lat:22, z:1 };
  const HOLD = 1300, DUR = 3800; // wait before the flight, flight duration (ms)

  /* ---------- data ---------- */
  const i16 = b64 => { const s=atob(b64||''), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); return new Int16Array(u.buffer, 0, u.length>>1); };
  // line strips [n, lon*100, lat*100 ...] -> one thin quad per segment, widened in the vertex shader
  function lineMesh(b64){
    const d=i16(b64); let segs=0;
    for(let i=0;i<d.length;){ const n=d[i]; segs+=Math.max(0,n-1); i+=1+n*2; }
    const out=new Float32Array(segs*6*8), Q=[0,-1, 0,1, 1,-1, 1,-1, 0,1, 1,1]; let o=0;
    for(let i=0;i<d.length;){ const n=d[i]; let a=vec(d[i+2]/100, d[i+1]/100);
      for(let k=1;k<n;k++){ const b=vec(d[i+2+k*2]/100, d[i+1+k*2]/100);
        for(let q=0;q<6;q++){ out[o++]=a[0]; out[o++]=a[1]; out[o++]=a[2]; out[o++]=b[0]; out[o++]=b[1]; out[o++]=b[2]; out[o++]=Q[q*2]; out[o++]=Q[q*2+1]; }
        a=b; }
      i+=1+n*2; }
    return out;
  }
  const lightsRaw = i16(window.GLOBE_LIGHTS);   // [lat*10, lon*10, ...]
  const lightsData = new Float32Array(lightsRaw.length/2*5);
  for(let i=0,o=0;i<lightsRaw.length;i+=2){ const v=vec(lightsRaw[i]/10, lightsRaw[i+1]/10), k=i/2; lightsData[o++]=v[0]; lightsData[o++]=v[1]; lightsData[o++]=v[2]; lightsData[o++]=(k*2.399)%6.283; lightsData[o++]=1.2+((k*7)%10)/6; }

  // land mask (white = land); the dot lattices are set from it once it has loaded
  let mask=null, MW=0, MH=0, landTex=null;   // landTex: the mask as a texture, the sphere shader fills the land from it
  const isLand = (row,col) => { row=row<0?0:row>=MH?MH-1:row|0; col=((col|0)%MW+MW)%MW; return mask[row*MW+col]>127; };
  // even dots on the sphere (Fibonacci lattice) with the given spacing in radians: [x, y, z, coast] per land dot
  function lattice(pitch){
    const N=Math.min(650000, Math.round(4*Math.PI/(pitch*pitch))), GA=Math.PI*(3-Math.sqrt(5)), out=[];
    const dRow=pitch*.9/Math.PI*MH, dColBase=pitch*.9/TAU*MW;
    for(let i=0;i<N;i++){
      const z=1-(2*i+1)/N, r=Math.sqrt(1-z*z), phi=i*GA;
      const row=(.5-Math.asin(z)/Math.PI)*MH, u=phi/TAU+.5, col=(u-Math.floor(u))*MW;
      if(!isLand(row,col)) continue;
      const dCol=dColBase/Math.max(.2,r);
      const coast = !isLand(row-dRow,col) || !isLand(row+dRow,col) || !isLand(row,col-dCol) || !isLand(row,col+dCol);
      out.push(r*Math.cos(phi), r*Math.sin(phi), z, coast?1:0);
    }
    return new Float32Array(out);
  }

  /* ---------- shaders ---------- */
  const HEAD = 'precision highp float;uniform vec3 uX,uY,uZ;uniform vec2 uC,uRes;uniform float uR;uniform mediump float uPx;\n'
    + 'vec3 rot(vec3 v){return vec3(dot(uX,v),dot(uY,v),dot(uZ,v));}\n'
    + 'vec4 toClip(vec2 p){return vec4(p.x/uRes.x*2.-1.,1.-p.y/uRes.y*2.,0.,1.);}\n';
  const SH = {
    sphere:[HEAD+'attribute vec2 a;varying vec2 vP;void main(){vP=a*1.42;gl_Position=toClip(uC+vec2(vP.x,-vP.y)*uR);}',
      'precision highp float;varying vec2 vP;uniform float uR,uHalo,uBreath,uLandOn;uniform mediump float uPx;uniform vec3 uSun,uX,uY,uZ;uniform sampler2D uLand;\n'
      + 'void main(){float d=length(vP),aa=1.2/(uR*uPx);vec2 dir=vP/max(d,1e-4);\n'
      + 'float z=sqrt(max(0.,1.-d*d));vec3 n=vec3(vP,z);float l=dot(n,uSun);float day=smoothstep(-.12,.4,l);\n'
      // ocean: deep blue, darker at night, with a soft sun glint instead of a flat glow
      + 'vec3 ocean=mix(vec3(.012,.035,.09),mix(vec3(.03,.10,.24),vec3(.07,.20,.40),pow(max(l,0.),.85)),day);\n'
      + 'vec3 hv=normalize(uSun+vec3(0.,0.,1.));ocean+=vec3(.30,.44,.66)*pow(max(dot(n,hv),0.),36.)*.06*day;\n'
      // land: filled from the land mask, muted and slightly varied, ice at the poles (natural look instead of a dot grid)
      + 'vec3 w=uX*n.x+uY*n.y+uZ*n.z;vec2 uv=vec2(atan(w.y,w.x)/6.2831853+.5,.5-asin(clamp(w.z,-1.,1.))/3.1415927);\n'
      + 'float land=smoothstep(.40,.60,texture2D(uLand,uv).r)*uLandOn;\n'
      // simple and calm: land is a plain, lighter navy blue
      + ''
      + 'vec3 fillL=mix(vec3(.075,.18,.36),vec3(.14,.31,.57),pow(max(l,0.),.7));\n'
      + 'vec3 lc=mix(vec3(.03,.06,.12),fillL,day);\n'
      + 'vec3 body=mix(ocean,lc,land);\n'
      + 'body*=mix(.70,1.,pow(z,.45));\n'
      // thin air layer at the edge, stronger where the sun hits it
      + 'body+=vec3(.30,.52,.92)*pow(1.-z,4.)*(.10+.36*smoothstep(-.35,.5,l))*uHalo;\n'
      // narrow, quiet glow outside the sphere
      + 'float sd=length(uSun.xy)>1e-3?dot(dir,normalize(uSun.xy)):0.;\n'
      + 'float g=pow(max(0.,1.-(d-1.)/.2),3.)*(.15+.04*uBreath)*(.55+.45*sd)*uHalo;\n'
      + 'float e=smoothstep(1.+aa,1.-aa,d);gl_FragColor=vec4(mix(vec3(.40,.62,.92)*g,body,e),mix(g,1.,e));}'],
    dots:[HEAD+'attribute vec4 aP;uniform vec3 uSunW;uniform float uSize,uAlpha;varying vec4 vC;\n'
      + 'void main(){vec3 p=rot(aP.xyz);if(p.z<=0.01){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}\n'
      + 'gl_Position=toClip(uC+vec2(p.x,-p.y)*uR);float sd=dot(aP.xyz,uSunW);\n'
      + 'vec3 col=mix(mix(vec3(.55,.71,.91),vec3(1.,.84,.66),smoothstep(-.14,.0,sd)),vec3(.89,.94,1.),smoothstep(.02,.2,sd));\n'
      + 'float a=mix(.3,.9,smoothstep(-.14,.02,sd));a=mix(a,.55+.4*min(1.,sd*2.),smoothstep(.02,.2,sd));\n'
      + 'a*=(.42+.58*pow(p.z,.6))*(1.+.28*aP.w)*uAlpha;\n'
      + 'gl_PointSize=max(1.5,uSize*(.74+.4*p.z)*(1.+.08*aP.w)*uPx);vC=vec4(col,min(a,1.));}',
      'precision mediump float;varying vec4 vC;void main(){float r=length(gl_PointCoord-.5)*2.;float m=1.-smoothstep(.42,1.,r);gl_FragColor=vec4(vC.rgb*vC.a*m,vC.a*m);}'],
    lights:[HEAD+'attribute vec3 aP;attribute vec2 aT;uniform vec3 uSunW;uniform float uSize,uTime,uAlpha;varying float vA;\n'
      + 'void main(){vec3 p=rot(aP);if(p.z<=0.03){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}\n'
      + 'gl_Position=toClip(uC+vec2(p.x,-p.y)*uR);float sd=dot(aP,uSunW);float night=clamp((.1-sd)/.25,0.,1.);float tw=.6+.4*sin(uTime*aT.y+aT.x);\n'
      + 'vA=(.16+.74*night)*tw*(.4+.6*p.z)*uAlpha;gl_PointSize=max(2.,uSize*(.85+.45*tw)*uPx);}',
      'precision mediump float;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;float m=pow(max(0.,1.-r),1.8)*vA;gl_FragColor=vec4(vec3(1.,.83,.55)*m,0.);}'],
    lines:[HEAD+'attribute vec3 aA,aB;attribute vec2 aS;uniform mediump float uW;varying float vE,vZ;\n'
      + 'void main(){vec3 a=rot(aA),b=rot(aB);if(a.z<-.04&&b.z<-.04){gl_Position=vec4(2.,2.,2.,1.);return;}\n'
      + 'vec2 pa=uC+vec2(a.x,-a.y)*uR,pb=uC+vec2(b.x,-b.y)*uR,d=pb-pa;float L=length(d);vec2 n=L>1e-4?vec2(-d.y,d.x)/L:vec2(0.,1.);\n'
      + 'float hw=uW*.5+1.;vE=aS.y*hw;vZ=mix(a.z,b.z,aS.x);gl_Position=toClip(mix(pa,pb,aS.x)+n*vE);}',
      'precision mediump float;varying float vE,vZ;uniform float uW,uPx;uniform vec4 uCol;\n'
      + 'void main(){if(vZ<0.)discard;float f=.6/uPx;float a=(1.-smoothstep(uW*.5-f,uW*.5+f,abs(vE)))*uCol.a*(.25+.75*smoothstep(0.,.45,vZ));gl_FragColor=vec4(uCol.rgb*a,a);}'],
    ribbon:['precision highp float;attribute vec2 aP;attribute vec2 aE;attribute vec4 aC;uniform vec2 uRes;varying vec2 vE;varying vec4 vC;\n'
      + 'void main(){vE=aE;vC=aC;gl_Position=vec4(aP.x/uRes.x*2.-1.,1.-aP.y/uRes.y*2.,0.,1.);}',
      'precision mediump float;varying vec2 vE;varying vec4 vC;uniform float uPx;\n'
      + 'void main(){float f=.6/uPx;float a=(1.-smoothstep(vE.y-f,vE.y+f,abs(vE.x)))*vC.a;gl_FragColor=vec4(vC.rgb*a,a);}'],
    sprite:['precision highp float;attribute vec2 aP;attribute vec3 aS;uniform vec2 uRes;uniform mediump float uPx;varying vec3 vS;\n'
      + 'void main(){vS=aS;gl_Position=vec4(aP.x/uRes.x*2.-1.,1.-aP.y/uRes.y*2.,0.,1.);gl_PointSize=(2.*aS.x+4.)*uPx;}',
      'precision mediump float;varying vec3 vS;\n'   // vS: radius, alpha, ring (0 = disc)
      + 'void main(){float r=length(gl_PointCoord-.5)*(2.*vS.x+4.);float a=vS.z>.5?1.-smoothstep(.2,1.1,abs(r-vS.x)):1.-smoothstep(vS.x-.7,vS.x+.7,r);a*=vS.y;gl_FragColor=vec4(a,a,a,a);}']
  };

  let P={}, B={}, lost=false;
  function program(name){
    const [vs,fs]=SH[name], p=gl.createProgram();
    for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){ const s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw new Error(name+': '+gl.getShaderInfoLog(s)); gl.attachShader(p,s); }
    gl.linkProgram(p); if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw new Error(name+': '+gl.getProgramInfoLog(p));
    const u={}, a={};
    for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){ const x=gl.getActiveUniform(p,i); u[x.name]=gl.getUniformLocation(p,x.name); }
    for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);i<n;i++){ const x=gl.getActiveAttrib(p,i); a[x.name]=gl.getAttribLocation(p,x.name); }
    return {p,u,a};
  }
  const buffer = (data,usage) => { const b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,data,usage||gl.STATIC_DRAW); return b; };
  let coastN=0, borderN=0, tiers=null, tierR=0;
  function initGL(){
    for(const k in SH) P[k]=program(k);
    B.quad=buffer(new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]));
    const cm=lineMesh(window.GLOBE_COAST), bm=lineMesh(window.GLOBE_BORDER); coastN=cm.length/8; borderN=bm.length/8;
    B.coast=buffer(cm); B.border=buffer(bm); B.lights=buffer(lightsData);
    B.ribbon=buffer(new Float32Array(4), gl.DYNAMIC_DRAW); B.sprite=buffer(new Float32Array(4), gl.DYNAMIC_DRAW);
    gl.enable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.clearColor(0,0,0,0);
    tiers=null; tierR=0;
  }
  try{ initGL(); }catch(e){ console.warn('Globe:', e.message); fallback(); return; }

  /* ---------- state ---------- */
  let W=0, H=0, R=0, dpr=1, q=1, SMALL=false;
  let FX=0, FY=0, SX=0, SY=0, CX=0, CY=0;
  let lon0=START.lon, lat0=START.lat, Z=START.z;
  let ip=0, t0=null, endT=null, autoStart=null, last=0, skip=false, born=null;
  let offLon=0, offLat=0, velLon=0, velLat=0, drag=false, lx=0, ly=0, lt=0, idle=0;
  let run=true, slow=0, heroH=1;
  if(RM){ ip=1; go(); showText(); }

  let rX=[1,0,0], rY=[0,1,0], rZ=[0,0,1];
  function setRot(){
    const cl=Math.cos(lon0*rad), sl=Math.sin(lon0*rad), cp=Math.cos(lat0*rad), sp=Math.sin(lat0*rad);
    rX=[-sl, cl, 0]; rY=[-sp*cl, -sp*sl, cp]; rZ=[cp*cl, cp*sl, sp];
  }
  const view = v => [rX[0]*v[0]+rX[1]*v[1], rY[0]*v[0]+rY[1]*v[1]+rY[2]*v[2], rZ[0]*v[0]+rZ[1]*v[1]+rZ[2]*v[2]];

  /* ---------- cities: buttons above the canvas ---------- */
  const ui = document.createElement('div'); ui.className='globe-ui'; cv.insertAdjacentElement('afterend', ui);
  const LABELS = {Mannheim:1,Shanghai:1,Tokyo:1,Singapore:1,'Hong Kong':1,Mumbai:1,Beijing:1}, LABELS_S = {Mannheim:1,Shanghai:1,Tokyo:1,Singapore:1,Mumbai:1};
  const cities = Object.keys(C).map(k => {
    const home=k==='Mannheim', el=document.createElement('button'), name=ZHL ? (CITY_ZH[k]||k) : k;
    el.type='button'; el.className='gcity'+(home?' gcity--home':'')+(LABELS[k]?'':' gcity--s'); el.setAttribute('aria-label', name); el.tabIndex=-1;
    el.innerHTML='<i></i>'+(LABELS[k]?'<span>'+name+(home?'<small>49.49° N · 8.47° E</small>':'')+'</span>':'');
    const c={k, home, el, v:vec(...C[k]), label:el.querySelector('span'), sub:el.querySelector('small'), w:0, x:0, y:0, op:-1, left:false, on:false};
    el.addEventListener('click', () => dispatchEvent(new CustomEvent('globe-hub',{detail:{city:k,x:c.x,y:c.y}})));
    ui.appendChild(el); return c;
  });
  // Hinweis auf die geplante China Journey: kleine Kapsel über Zentralchina, Klick öffnet das Popover in main.js
  const CJ_TXT = {en:'China Journey · coming soon', de:'China Journey · kommt bald', zh:'中国之旅 · 即将推出'};
  const CJL = ZHL ? 'zh' : (root.lang||'').startsWith('de') ? 'de' : 'en';
  const cj = document.createElement('button'); cj.type='button'; cj.className='gcj'; cj.tabIndex=-1;
  cj.setAttribute('aria-label', CJ_TXT[CJL]); cj.innerHTML='<i></i><span>'+CJ_TXT[CJL]+'</span>'; ui.appendChild(cj);
  const cjv = vec(48.3, 87.6); let cjX=0, cjY=0, cjOn=null;   // Nordwestspitze Chinas (Altai): Kapsel läuft nach rechts, oberhalb der Städtenamen
  cj.addEventListener('click', () => dispatchEvent(new CustomEvent('globe-hub',{detail:{city:'__cj',x:cjX,y:cjY}})));
  function measure(){ for(const c of cities) if(c.label) c.w=c.label.offsetWidth; }
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

  function size(){
    SMALL=(window.innerWidth||1000)<700; dpr=Math.min(2, devicePixelRatio||1);
    const r=cv.getBoundingClientRect(); W=r.width; H=r.height; if(!W||!H) return;
    cv.width=Math.round(W*dpr*q); cv.height=Math.round(H*dpr*q);
    const hr=hero.getBoundingClientRect(), sr=slot.getBoundingClientRect(); heroH=hr.height||1;
    FX=sr.left-hr.left+sr.width/2; FY=sr.top-hr.top+sr.height/2; R=Math.min(sr.width,sr.height)*(SMALL?.42:.385); SX=W/2; SY=H*0.46;
    ui.style.setProperty('--fs', Math.max(10, Math.min(13, R/33)).toFixed(1)+'px');
    ui.style.setProperty('--r', Math.max(2, R*.009).toFixed(1)+'px'); ui.style.setProperty('--rh', Math.max(3, R*.017).toFixed(1)+'px');
    measure();
    if(SMALL && ip<1 && !RM){ ip=1; go(); showText(); }   // phones: no flight (it fills the small screen and hides the text)
    if(mask && R>0 && Math.abs(R-tierR)/Math.max(1,tierR)>.12) buildTiers();
    if(RM) draw(performance.now());
  }
  // dot spacing follows the size of the globe: about 4 px in the world view, about 8 px at the start of the flight
  function buildTiers(){
    tierR=R; const coarse=lattice(4/R), fine=SMALL||RM ? null : lattice(8/(START.z*R));
    if(tiers){ gl.deleteBuffer(tiers.coarse.b); if(tiers.fine) gl.deleteBuffer(tiers.fine.b); }
    tiers={ coarse:{b:buffer(coarse), n:coarse.length/4, pitch:4/R}, fine:fine&&{b:buffer(fine), n:fine.length/4, pitch:8/(START.z*R)} };
    if(born===null) born=performance.now();
  }
  const img=new Image();
  img.onload=()=>{ MW=img.naturalWidth; MH=img.naturalHeight; const c=document.createElement('canvas'); c.width=MW; c.height=MH; const x=c.getContext('2d',{willReadFrequently:true}); x.drawImage(img,0,0);
    const d=x.getImageData(0,0,MW,MH).data; mask=new Uint8Array(MW*MH); for(let i=0;i<mask.length;i++) mask[i]=d[i*4];
    try{
      landTex=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,landTex); gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,MW,MH,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,mask);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    }catch(e){ landTex=null; }   // without the texture the old dot grid is drawn
    if(R>0) buildTiers(); if(RM) draw(performance.now()); };
  img.src='img/globe-land.png'+(VER?'?'+VER:'');

  /* ---------- drawing ---------- */
  function common(p){ const u=p.u; gl.useProgram(p.p);
    if(u.uX){ gl.uniform3fv(u.uX,rX); gl.uniform3fv(u.uY,rY); gl.uniform3fv(u.uZ,rZ); }
    if(u.uC) gl.uniform2f(u.uC,CX,CY); if(u.uRes) gl.uniform2f(u.uRes,W,H); if(u.uR) gl.uniform1f(u.uR,R*Z); if(u.uPx) gl.uniform1f(u.uPx,dpr*q); }
  let bound=[];
  function attribs(p, buf, layout, stride){ // layout: [name, size, offset]
    for(const i of bound) gl.disableVertexAttribArray(i); bound=[];
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    for(const [name,n,off] of layout){ const loc=p.a[name]; if(loc===undefined||loc<0) continue; gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,n,gl.FLOAT,false,stride*4,off*4); bound.push(loc); }
  }
  let rib=new Float32Array(8*6*2048), ribN=0, spr=new Float32Array(5*256), sprN=0;
  function seg(ax,ay,bx,by,hw,r,g,b,a0,a1){
    const dx=bx-ax, dy=by-ay, L=Math.hypot(dx,dy); if(L<1e-3) return; const e=hw+1, nx=-dy/L*e, ny=dx/L*e;
    if((ribN+6)*8>rib.length){ const n=new Float32Array(rib.length*2); n.set(rib); rib=n; }
    const put=(x,y,s,a)=>{ const o=ribN++*8; rib[o]=x; rib[o+1]=y; rib[o+2]=s*e; rib[o+3]=hw; rib[o+4]=r; rib[o+5]=g; rib[o+6]=b; rib[o+7]=a; };
    put(ax-nx,ay-ny,-1,a0); put(ax+nx,ay+ny,1,a0); put(bx-nx,by-ny,-1,a1); put(bx-nx,by-ny,-1,a1); put(ax+nx,ay+ny,1,a0); put(bx+nx,by+ny,1,a1);
  }
  function dot(x,y,r,a,ring){ if((sprN+1)*5>spr.length) return; const o=sprN++*5; spr[o]=x; spr[o+1]=y; spr[o+2]=r; spr[o+3]=a; spr[o+4]=ring?1:0; }

  function step(now){
    const dt = last ? Math.min(.05,(now-last)/1000) : 0; last=now;
    if(t0===null) t0=now;
    if(ip<1){
      // the flight starts after HOLD ms or as soon as the visitor scrolls; scrolling also drives it directly
      const sy=window.scrollY||0;
      if(autoStart===null && (now-t0>HOLD || sy>4 || skip)){ autoStart=now; go(); }
      const timeP = autoStart===null ? 0 : (now-autoStart)/DUR*(skip?5:1);
      const target = skip ? 1 : clamp(Math.max(timeP, sy/(heroH*0.45)), 0, 1);
      ip = Math.max(ip, ip+(target-ip)*(1-Math.exp(-dt*(skip?7:9))));   // smooth, never runs backwards
      if(ip>.9985) ip=1;
    }
    if(ip>=1 && endT===null) endT=now;
    if(ip>.55) showText();
    const e=ease(ip), T=endT===null ? 0 : (now-endT)/1000;
    // after a drag the globe keeps turning, slows down, and after a pause glides back to its resting view
    if(!drag){
      offLon+=velLon*dt; offLat+=velLat*dt; const k=Math.exp(-dt*2.4); velLon*=k; velLat*=k;
      idle+=dt;
      if(idle>5 && (Math.abs(offLon)>.01 || Math.abs(offLat)>.01)){ const b=1-Math.exp(-dt*1.1); offLon-=offLon*b; offLat-=offLat*b; }
    }
    if(offLon>180) offLon-=360; else if(offLon<-180) offLon+=360;
    const baseLat = START.lat+(END.lat-START.lat)*e;
    offLat = clamp(offLat, -30-baseLat, 62-baseLat);
    const drift = RM ? 0 : smooth(0,6,T);   // very slow movement at rest
    lon0 = START.lon+(END.lon-START.lon)*e + offLon + drift*2.2*Math.sin(T*.11);
    lat0 = baseLat + offLat + drift*.9*Math.sin(T*.083+1.3);
    Z = Math.exp(Math.log(START.z)+(Math.log(END.z)-Math.log(START.z))*ease(clamp(ip*1.15,0,1)));
    const ec=ease(clamp(ip*1.1,0,1)); CX=SX+(FX-SX)*ec; CY=SY+(FY-SY)*ec;
    return T;
  }

  // coasts and borders: fine lines, a little stronger while zoomed in
  function drawLines(){
    const p=P.lines, LAY=[['aA',3,0],['aB',3,3],['aS',2,6]], zi=smooth(1,3.5,Z); common(p);
    gl.uniform1f(p.u.uW,.8+.3*zi); gl.uniform4f(p.u.uCol,.72,.83,.95,(landTex?.14:.3)+.10*zi); attribs(p,B.border,LAY,8); gl.drawArrays(gl.TRIANGLES,0,borderN);
    gl.uniform1f(p.u.uW,1+.3*zi); gl.uniform4f(p.u.uCol,.80,.90,1,landTex?.34:.58); attribs(p,B.coast,LAY,8); gl.drawArrays(gl.TRIANGLES,0,coastN);
  }

  function draw(now){
    if(lost || !W) return;
    const T=step(now), RZ=R*Z, t=now/1000;
    setRot();
    gl.viewport(0,0,cv.width,cv.height); gl.clear(gl.COLOR_BUFFER_BIT); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const halo=clamp((1.7-Z)/0.7,0,1), sv=view(sun);

    let p=P.sphere; common(p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,landTex); gl.uniform1i(p.u.uLand,0); gl.uniform1f(p.u.uLandOn,landTex?1:0); gl.uniform1f(p.u.uHalo,halo); gl.uniform1f(p.u.uBreath,RM?.5:.5+.5*Math.sin(t*1.1)); gl.uniform3fv(p.u.uSun,sv);
    attribs(p,B.quad,[['a',2,0]],2); gl.drawArrays(gl.TRIANGLES,0,6);

    if(tiers){
      const fadeIn = RM ? 1 : smooth(0,700,now-born), f = tiers.fine ? smooth(1.25,2.1,Z) : 0;
      p=P.dots; common(p); gl.uniform3fv(p.u.uSunW,sun);
      const tier=(x,a)=>{ if(a<=.004) return; gl.uniform1f(p.u.uSize, x.pitch*RZ*.58); gl.uniform1f(p.u.uAlpha,a*fadeIn*(SMALL?.8:1)); attribs(p,x.b,[['aP',4,0]],4); gl.drawArrays(gl.POINTS,0,x.n); };
      if(!landTex){ tier(tiers.coarse,1-f); if(tiers.fine) tier(tiers.fine,f); }   // dot grid only as a fallback; the land is filled by the sphere shader

      drawLines();
      p=P.lights; common(p); gl.blendFunc(gl.ONE, gl.ONE);
      gl.uniform3fv(p.u.uSunW,sun); gl.uniform1f(p.u.uTime,RM?0:t); gl.uniform1f(p.u.uAlpha,fadeIn); gl.uniform1f(p.u.uSize, Math.max(3.6,R/62)*Math.sqrt(Z));
      attribs(p,B.lights,[['aP',3,0],['aT',2,3]],5); gl.drawArrays(gl.POINTS,0,lightsData.length/5);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    }

    else drawLines();

    // connections: drawn outward from Mannheim during the flight, afterwards light runs along them
    ribN=0; sprN=0;
    for(const A of arcs){
      const n=A.pts.length-1, rv = ip>=1 ? 1 : clamp((ip-.35-(A.home?0:.12)-A.i*.012)/.45, 0, 1);
      if(rv<=0) continue;
      const lim=Math.round(rv*n), X=[], Y=[], V=[];
      for(let i=0;i<=lim;i++){ const s=view(A.pts[i]); X.push(CX+s[0]*RZ); Y.push(CY-s[1]*RZ); V.push(s[2]>0 || (s[0]*s[0]+s[1]*s[1])>1.0004); }
      const al=A.home?.36:.2, hw=A.home?.5:.42, cr=A.home?1:.75, cg=A.home?1:.86, cb=A.home?1:.98;
      for(let i=0;i<lim;i++) if(V[i]&&V[i+1]) seg(X[i],Y[i],X[i+1],Y[i+1],hw,cr,cg,cb,al,al);
      for(const S of A.strands){   // the fine hairlines of the bundle
        const XS=[], YS=[], VS=[];
        for(let i=0;i<=lim;i++){ const s=view(S.pts[i]); XS.push(CX+s[0]*RZ); YS.push(CY-s[1]*RZ); VS.push(s[2]>0 || (s[0]*s[0]+s[1]*s[1])>1.0004); }
        for(let i=0;i<lim;i++) if(VS[i]&&VS[i+1]) seg(XS[i],YS[i],XS[i+1],YS[i+1],.36,.72,.86,1,S.a,S.a); }
      if(rv<1){ if(V[lim]) dot(X[lim],Y[lim],2.4,1,0); continue; }   // bright drawing head during the flight
      if(ip<1 || RM) continue;
      const head=(T*A.speed+A.off)%3.4, tail=Math.max(0,head-.24), ca=A.home?.9:.6, i0=Math.floor(tail*n), i1=Math.min(n,Math.floor(Math.min(1,head)*n));
      if(head<1.02) for(let i=i0;i<i1;i++){ if(!V[i]||!V[i+1]) continue; const f0=(i-i0)/Math.max(1,i1-i0), f1=(i+1-i0)/Math.max(1,i1-i0);
        seg(X[i],Y[i],X[i+1],Y[i+1],.4+.55*f1,1,1,1,ca*f0*f0,ca*f1*f1); }
      if(head<=1 && i1>i0 && V[i1]) dot(X[i1],Y[i1],1.5,ca,0);
      if(head>1 && head<1.55 && V[n]){ const k=(head-1)/.55; dot(X[n],Y[n],3+k*R*.05,.75*(1-k)*(1-k),1); }
    }
    if(ribN){ p=P.ribbon; common(p); gl.bindBuffer(gl.ARRAY_BUFFER,B.ribbon); gl.bufferData(gl.ARRAY_BUFFER,rib.subarray(0,ribN*8),gl.DYNAMIC_DRAW);
      attribs(p,B.ribbon,[['aP',2,0],['aE',2,2],['aC',4,4]],8); gl.drawArrays(gl.TRIANGLES,0,ribN); }
    if(sprN){ p=P.sprite; common(p); gl.bindBuffer(gl.ARRAY_BUFFER,B.sprite); gl.bufferData(gl.ARRAY_BUFFER,spr.subarray(0,sprN*5),gl.DYNAMIC_DRAW);
      attribs(p,B.sprite,[['aP',2,0],['aS',3,2]],5); gl.drawArrays(gl.POINTS,0,sprN); }

    place();
  }

  function placeCJ(){
    const s=view(cjv), x=CX+s[0]*R*Z, y=CY-s[1]*R*Z;
    let op = clamp((ip-.8)/.2,0,1) * clamp((s[2]-.12)/.18,0,1); if(x<0||y<0||x>W||y>H) op=0;
    cjX=x; cjY=y; cj.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)'; cj.style.opacity=op.toFixed(2);
    const on = op>.5; if(on!==cjOn){ cjOn=on; cj.style.pointerEvents=on?'auto':'none'; cj.tabIndex=on?0:-1; }
  }
  // city buttons follow the globe; labels never overlap and flip to the left at the edge
  function place(){
    placeCJ();
    const RZ=R*Z, show=SMALL?LABELS_S:LABELS, boxes=[], fs=Math.max(10, Math.min(13, R/33));
    for(const c of cities){
      const s=view(c.v), x=CX+s[0]*RZ, y=CY-s[1]*RZ;
      let op = c.home ? 1 : clamp((ip-.55)/.3,0,1);
      op *= clamp((s[2]-.02)/.16,0,1); if(x<0||y<0||x>W||y>H) op=0;
      c.x=x; c.y=y;
      let lab=0, left=false;
      if(c.label && show[c.k] && op>0 && s[2]>.15){
        const gap=(c.home?Math.max(3,R*.017):Math.max(2,R*.009))+6, w=c.w||60; left = x+gap+w > W-6;
        const lx=left?x-gap-w:x+gap, ly=y-(c.home?fs*.75:0), box=[lx-3,ly-fs*.75,lx+w+3,ly+fs*.75];
        if(c.home || !boxes.some(b=>box[0]<b[2]&&box[2]>b[0]&&box[1]<b[3]&&box[3]>b[1])){ boxes.push(box); lab=1; }
      }
      const on=op>.5 && s[2]>.15, key=(op*50|0)+'|'+lab+'|'+left;
      c.el.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)';
      if(key!==c.op){ c.op=key; c.el.style.opacity=op.toFixed(2); c.el.classList.toggle('gcity--l',left); if(c.label) c.label.style.opacity=lab; }
      if(on!==c.on){ c.on=on; c.el.style.pointerEvents=on?'auto':'none'; }
      const tab=on&&lab&&ip>=1?0:-1; if(tab!==c.tab){ c.tab=tab; c.el.tabIndex=tab; }
      if(c.home){ c.el.style.setProperty('--hz',(1+(Z-1)*.15).toFixed(3)); if(c.sub) c.sub.style.opacity=clamp((Z-1.6)/1.5,0,1).toFixed(2); }
    }
  }

  // keeps the motion fluid on slower machines: if frames take too long, render at a lower resolution
  let prev=0;
  function frame(now){
    if(!run || lost) return;
    if(prev){ const ft=now-prev; slow = ft>24 ? slow+1 : Math.max(0,slow-.5);
      if(slow>45 && q>.5){ q=Math.max(.5,q-.25); slow=0; size(); } }
    prev=now; draw(now);
    if(!RM) requestAnimationFrame(frame);
  }
  const kick = () => { if(RM) draw(performance.now()); };

  new ResizeObserver(size).observe(cv); size();

  /* ---------- drag to turn ---------- */
  cv.style.touchAction='pan-y'; cv.style.cursor='grab';
  cv.addEventListener('pointerdown',e=>{ drag=true; lx=e.clientX; ly=e.clientY; lt=performance.now(); velLon=velLat=0; idle=0; if(ip<1) skip=true; try{ cv.setPointerCapture(e.pointerId); }catch(_){} cv.style.cursor='grabbing'; });
  cv.addEventListener('pointermove',e=>{ if(!drag) return;
    const now=performance.now(), dt=Math.max(.008,(now-lt)/1000), k=1/Math.sqrt(Z), dLon=-(e.clientX-lx)*.4*k, dLat=(e.clientY-ly)*.25*k;
    offLon+=dLon; offLat+=dLat; velLon=velLon*.6+dLon/dt*.4; velLat=velLat*.6+dLat/dt*.4; lx=e.clientX; ly=e.clientY; lt=now; idle=0; kick(); });
  const up=()=>{ if(!drag) return; drag=false; cv.style.cursor='grab'; idle=0; if(performance.now()-lt>90) velLon=velLat=0; velLon=clamp(velLon,-240,240); velLat=clamp(velLat,-120,120); if(RM){ velLon=velLat=0; } };
  cv.addEventListener('pointerup',up); cv.addEventListener('pointercancel',up);

  cv.addEventListener('webglcontextlost',e=>{ e.preventDefault(); lost=true; });
  cv.addEventListener('webglcontextrestored',()=>{ try{ initGL(); lost=false; if(mask&&R>0) buildTiers(); prev=0; if(RM) draw(performance.now()); else if(run) requestAnimationFrame(frame); }catch(_){ fallback(); } });

  // pause while off-screen
  new IntersectionObserver(([e])=>{ const was=run; run=e.isIntersecting; if(run&&!was&&!RM){ prev=0; last=0; requestAnimationFrame(frame); } },{threshold:0}).observe(cv);
  if(RM) draw(performance.now()); else requestAnimationFrame(frame);
})();
