// The light behind every page: slow spectral colour, film grain and tilted panes of glass.
// Drawn on one canvas. Pages only change its colours, so moving between them is a glide, not a cut.
window.Field = (() => {
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  // five colours, then the panes: [centre x, centre y, half width, half height, slant] in screen shares
  const PAL = {
    journeys: { c: ['#6a4fd0', '#c79cf0', '#7f8cf0', '#e9b8e8', '#8f6fe0'], p: [[.62, .47, .075, .2, .14], [.765, .47, .048, .17, 0], [.91, .47, .075, .2, -.14]] },
    pods: { c: ['#2f6b34', '#8fd66f', '#4f9a4e', '#f0f0c0', '#1f4a2c'], p: [[.82, .45, .12, .19, -.1], [.645, .47, .03, .15, .1], [2, 0, .1, .1, 0]] },
    skills: { c: ['#b8280f', '#fb6a2c', '#e2451c', '#ffb08a', '#7c1a10'], p: [[.82, .45, .12, .19, -.1], [.645, .47, .03, .15, .1], [2, 0, .1, .1, 0]] },
    test: { c: ['#0b34c9', '#2f86ff', '#9fc4ff', '#c3dc55', '#6a45d6'], p: [[.66, .45, .055, .18, .16], [.79, .45, .055, .18, .16], [.92, .45, .055, .18, .16]] },
    path: { c: ['#d98ab4', '#c79ad8', '#f5a8b8', '#b48fc8', '#f0c0c8'], p: [[.8, .47, .075, .23, 0], [2, 0, .1, .1, 0], [2, 0, .1, .1, 0]] },
    class: { c: ['#d8480f', '#f2a03a', '#c97a10', '#ffd08a', '#a8420c'], p: [[.69, .45, .09, .18, .12], [.89, .45, .09, .18, -.12], [2, 0, .1, .1, 0]] },
    refresh: { c: ['#1f7a74', '#4fb8b0', '#2f8f9a', '#c8e6c8', '#14565a'], p: [[.65, .52, .045, .12, 0], [.77, .48, .05, .16, 0], [.9, .44, .055, .2, 0]] },
    black: { c: ['#000000', '#000000', '#000000', '#000000', '#000000'], p: [[2, .3, .1, .2, 0], [2, .3, .1, .2, 0], [2, .3, .1, .2, 0]] }
  };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, cv = document.createElement('canvas'), grain = document.createElement('div');
  cv.id = 'field'; grain.id = 'grain'; cv.setAttribute('aria-hidden', 'true'); grain.setAttribute('aria-hidden', 'true'); document.body.prepend(cv, grain);
  { const n = document.createElement('canvas'); n.width = n.height = 180; const x = n.getContext('2d'), d = x.createImageData(180, 180); for (let i = 0; i < d.data.length; i += 4) { const v = 90 + Math.random() * 76 + Math.random() * 76; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); grain.style.backgroundImage = `url(${n.toDataURL()})`; }
  const gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  let goal = [], cur = [], glass = 0, gGlass = 0, fall = 1, gFall = 1, t = 7, last = 0, raf = 0, live = false, rest = 0, scale = .75, slow = 0, name = '';
  const flat = k => [...PAL[k].c.flatMap(hex), ...PAL[k].p.flat()];
  let U = {};
  if (gl) {
    const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;uniform vec2 r;uniform float t,glass,fall;uniform vec3 c[5];uniform vec2 pc[3],ps[3];uniform float pk[3];
vec3 m3(vec3 x){return x-floor(x/289.)*289.;}vec2 m2(vec2 x){return x-floor(x/289.)*289.;}vec3 pm(vec3 x){return m3((x*34.+1.)*x);}
float sn(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);vec2 i=floor(v+dot(v,C.yy)),x0=v-i+dot(i,C.xx),i1=x0.x>x0.y?vec2(1.,0.):vec2(0.,1.);vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=m2(i);vec3 p=pm(pm(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.)),m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m*=m;m*=m;vec3 x=2.*fract(p*C.www)-1.,h=abs(x)-.5,a0=x-floor(x+.5);m*=1.79284291400159-.85373472095314*(a0*a0+h*h);vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}
vec3 mesh(vec2 p,float k){vec2 q=p*k+.28*vec2(sn(p*.8*k+vec2(t*.05,3.)),sn(p*.8*k+vec2(9.,-t*.045)));vec3 s=vec3(0.);float w=0.;for(int i=0;i<5;i++){float f=float(i);vec2 o=vec2(.85+.75*sin(f*2.4+t*.07+.6),.5+.46*cos(f*1.7-t*.06+1.1));vec2 d=q-o;float g=exp(-dot(d,d)*5.2);s+=c[i]*c[i]*g;w+=g;}vec3 b=sqrt(s/(w+1e-9));float l=dot(b,vec3(.3,.59,.11));b=max(mix(vec3(l),b,1.62),0.);float band=smoothstep(.12,.0,abs(sn(q*vec2(.7,1.5)+vec2(-t*.03,t*.02))-.1));b+=band*.1*(.6+.4*cos(6.283*(q.x*1.3+q.y*.6)+vec3(0.,2.1,4.2)))*smoothstep(0.,.15,b.r+b.g+b.b);return b;}
void main(){vec2 u=gl_FragCoord.xy/r;u.y=1.-u.y;float a=r.x/r.y;vec2 p=vec2(u.x*a,u.y);vec3 b=mesh(p,.8);b*=mix(.53,.9,smoothstep(.3,.85,u.x));b*=mix(.8,1.,glass);b*=1.-.22*smoothstep(.3,.62,dot(b,vec3(.3,.59,.11)))*(1.-smoothstep(.4,.6,u.x));
for(int i=0;i<3;i++){vec2 d=(u-pc[i])/ps[i];float hh=1.+pk[i]*d.x*1.6;d.y/=hh;float px=1.6/(ps[i].x*r.x),py=1.6/(ps[i].y*r.y);float in1=smoothstep(1.+px,1.-px,abs(d.x))*smoothstep(1.+py,1.-py,abs(d.y));
if(in1>0.){vec2 z=p+vec2(.34+float(i)*.21,-.22)-.12*d;vec3 e=vec3(mesh(z-.012*d,1.25).r,mesh(z,1.25).g,mesh(z+.012*d,1.25).b);e=pow(max(e,0.),vec3(.8))*mix(1.04,.7,smoothstep(-1.,1.,d.y));float ed=max(abs(d.x),abs(d.y));float rim=min((1.-abs(d.x))*ps[i].x*a,(1.-abs(d.y))*ps[i].y);e+=.55*exp(-rim*420.)+.1*exp(-rim*46.);b=mix(b,e,in1*glass);}
else{float o=max(max(abs(d.x)-1.,0.)*ps[i].x*a,max(abs(d.y)-1.,0.)*ps[i].y);b+=b*.22*exp(-o*20.)*glass;}}
float f=smoothstep(.46,1.,u.y);b=mix(b,b*.2+vec3(.022,.022,.034)*step(.001,b.r+b.g+b.b),f*fall);gl_FragColor=vec4(b,1.);}`));
    gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); const at = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    ['r', 't', 'glass', 'fall', 'c', 'pc', 'ps', 'pk'].forEach(k => { U[k] = gl.getUniformLocation(pr, k); });
  }
  function paint() {
    if (!gl) { const h = i => `rgb(${cur.slice(i * 3, i * 3 + 3).map(v => v * 215 | 0)})`; cv.style.background = `linear-gradient(180deg,transparent 35%,rgba(6,6,10,${.92 * fall}) 95%),radial-gradient(60% 70% at 10% 10%,${h(0)},transparent),radial-gradient(60% 70% at 85% 5%,${h(1)},transparent),radial-gradient(70% 70% at 60% 50%,${h(2)},transparent),${h(4)}`; return; }
    const W = Math.max(2, Math.round(innerWidth * scale)), H = Math.max(2, Math.round(innerHeight * scale)); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const p = [0, 1, 2].map(i => cur.slice(15 + i * 5, 20 + i * 5)), narrow = innerWidth < 760; gl.viewport(0, 0, W, H); gl.uniform2f(U.r, W, H); gl.uniform1f(U.t, t); gl.uniform1f(U.glass, glass); gl.uniform1f(U.fall, fall); gl.uniform3fv(U.c, cur.slice(0, 15));
    gl.uniform2fv(U.pc, p.flatMap(q => [narrow ? q[0] * 1.02 : q[0], narrow ? q[1] * .62 : q[1]])); gl.uniform2fv(U.ps, p.flatMap(q => [q[2], q[3] * (narrow ? .5 : 1)])); gl.uniform1fv(U.pk, p.map(q => q[4])); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function tick(now) {
    raf = 0; const dt = last ? Math.min(.05, (now - last) / 1000) : .016; if (last && now - last > 45 && ++slow > 12 && scale > .4) { scale = Math.max(.4, scale * .75); slow = 0; } last = now;
    const k = 1 - Math.exp(-dt / (live ? .42 : .34)); let far = 0; cur = cur.map((v, i) => { const d = goal[i] - v; far = Math.max(far, Math.abs(d)); return v + d * k; }); glass += (gGlass - glass) * k; fall += (gFall - fall) * k; t += dt * (live ? 1.5 : .8); paint();
    // inside the platform the light settles and then holds still, so nothing moves behind the text
    if (far < .004 && !live) { if (++rest > 20) { last = 0; const s = scale; scale = Math.min(1.5, devicePixelRatio || 1); paint(); scale = s; return; } } else rest = 0;
    if (!document.hidden) raf = requestAnimationFrame(tick); else last = 0;
  }
  const run = () => { rest = 0; if (!raf && !calm) raf = requestAnimationFrame(tick); };
  const api = { set(k, o = {}) { if (!PAL[k]) return; name = k; goal = flat(k); gGlass = o.glass === undefined ? 1 : o.glass; gFall = o.fall === undefined ? 1 : o.fall; live = !!o.live; if (!cur.length || calm || o.now) { cur = [...goal]; glass = gGlass; fall = gFall; const s = scale; if (calm) scale = 1; paint(); scale = s; } run(); }, hold(v) { live = v; if (v) run(); }, get name() { return name; } };
  addEventListener('resize', () => { if (cur.length) run(); }); document.addEventListener('visibilitychange', () => { if (!document.hidden && cur.length) run(); });
  const fade = () => { cv.style.opacity = document.documentElement.classList.contains('landing') ? 1 : Math.max(.42, 1 - scrollY / (innerHeight * .75)).toFixed(3); };
  addEventListener('scroll', fade, { passive: true }); api.fade = fade;
  return api;
})();
