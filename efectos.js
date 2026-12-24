/* Espellos deformantes e filtros para a cámara. WebGL: vai fluído en calquera móbil. Se non hai WebGL, foto normal. */
const DEF=[['Normal','Normal','Normal','Arrunta'],['Ollo de peixe','Ojo de pez','Ull de peix','Arrain-begia'],['Chuchado','Chupado','Xuclat','Zurgatua'],['Cabezón','Cabezón','Cap gros','Buruhandia'],['Queixada','Mandíbula','Barra','Masailezurra'],['Ollazos','Ojazos','Ullassos','Begi handiak'],['Remuíño','Remolino','Remolí','Zurrunbiloa'],['Espello','Espejo','Mirall','Ispilua'],['Xemelgos','Gemelos','Bessons','Bikiak'],['Caleidoscopio','Caleidoscopio','Calidoscopi','Kaleidoskopioa'],['Feira','Feria','Fira','Azoka'],['Espagueti','Espagueti','Espagueti','Espagetia'],['Catro','Cuatro','Quatre','Lau']];
const FIL=[['Sen filtro','Sin filtro','Sense filtre','Iragazkirik ez'],['Álbum vello','Álbum viejo','Àlbum vell','Album zaharra'],['Pop','Pop','Pop','Pop'],['Cómic','Cómic','Còmic','Komikia'],['Térmica','Térmica','Tèrmica','Termikoa'],['Raios X','Rayos X','Raigs X','X izpiak'],['Píxel','Píxel','Píxel','Pixela'],['Neon','Neón','Neó','Neoia']];
const FSH=`precision mediump float;varying vec2 v;uniform sampler2D s;uniform vec2 c,k;uniform float m,f,t,mir;
vec2 bu(vec2 u,vec2 o,float R,float a){vec2 d=u-o;float r=length(d)/R;if(r<1.){float q=1.-r;d*=1.-a*q*q*(3.-2.*q);}return o+d;}
vec3 tx(vec2 u){u=1.-abs(1.-mod(u,2.));if(mir>.5)u.x=1.-u.x;u=.5+(u-.5)*k;return texture2D(s,u).rgb;}
float lu(vec3 a){return dot(a,vec3(.3,.59,.11));}
vec2 W(vec2 u){vec2 d=u-c;float r=length(d);
 if(m<.5)return u;
 if(m<1.5)return bu(u,c,.52,.78);
 if(m<2.5){float q=max(0.,1.-r/.55);return c+d*(1.+q*q*2.2);}
 if(m<3.5)return vec2(c.x+d.x*mix(.52,1.55,smoothstep(c.y-.25,c.y+.25,u.y)),u.y);
 if(m<4.5)return vec2(c.x+d.x*mix(1.55,.5,smoothstep(c.y-.15,c.y+.32,u.y)),u.y);
 if(m<5.5){u=bu(u,c+vec2(-.115,-.05),.15,.72);return bu(u,c+vec2(.115,-.05),.15,.72);}
 if(m<6.5){float q=max(0.,1.-r/.48),a=q*q*5.,S=sin(a),C=cos(a);return c+vec2(d.x*C-d.y*S,d.x*S+d.y*C);}
 if(m<7.5)return vec2(c.x-abs(d.x),u.y);
 if(m<8.5)return vec2(u.x,c.y-abs(d.y)+.0);
 if(m<9.5){float a=atan(d.y,d.x)+t*.15,g=1.0472;a=abs(mod(a,g)-g*.5);return c+r*vec2(cos(a),sin(a))*.95;}
 if(m<10.5)return u+vec2(sin(u.y*13.+t*1.6)*.05,sin(u.x*9.+t)*.025);
 if(m<11.5)return vec2(c.x+d.x*1.9,c.y+d.y*(.42+.3*abs(d.y)));
 return fract(u*2.);}
void main(){vec2 u=v;if(f>5.5&&f<6.5)u=(floor(u*40.)+.5)/40.;vec2 w=W(u);vec3 a=tx(w);float l=lu(a);
 if(m>11.5&&f<.5){vec2 q=floor(v*2.);vec3 T=q.x+q.y<.5?vec3(1.,.78,.2):q.x+q.y>1.5?vec3(.96,.35,.6):q.x>.5?vec3(.15,.8,.78):vec3(.62,.45,.9);a=mix(vec3(.12,.05,.2),mix(T,vec3(1.),smoothstep(.55,1.,l)),smoothstep(.08,.6,l));}
 if(f>.5&&f<1.5){a=mix(vec3(.16,.07,.05),vec3(1.05,.93,.74),smoothstep(.02,.95,l));a*=1.-.75*pow(length(v-.5)*1.25,3.);a+=.05*(fract(sin(dot(v,vec2(91.7,37.3)))*4375.)-.5);}
 else if(f>1.5&&f<2.5){a=l<.27?vec3(.17,.07,.25):l<.46?vec3(.91,.31,.16):l<.68?vec3(.97,.76,.19):vec3(1.,.96,.9);}
 else if(f>2.5&&f<3.5){float e=length(vec2(lu(tx(w+vec2(.005,0.)))-lu(tx(w-vec2(.005,0.))),lu(tx(w+vec2(0.,.005)))-lu(tx(w-vec2(0.,.005)))));vec3 b=floor(a*5.+.5)/5.;b=mix(vec3(lu(b)),b,1.6);vec2 g=fract(mat2(.7,.7,-.7,.7)*v*62.)-.5;if(l<.5&&length(g)<(.5-l)*.9)b*=.55;a=mix(b,vec3(.1,.04,.16),smoothstep(.09,.2,e));}
 else if(f>3.5&&f<4.5){a=l<.25?mix(vec3(.05,.0,.3),vec3(.4,.0,.7),l*4.):l<.5?mix(vec3(.4,.0,.7),vec3(.95,.2,.3),l*4.-1.):l<.75?mix(vec3(.95,.2,.3),vec3(1.,.8,.1),l*4.-2.):mix(vec3(1.,.8,.1),vec3(1.),l*4.-3.);}
 else if(f>4.5&&f<5.5){float x=pow(1.-l,1.5);a=mix(vec3(.01,.04,.1),vec3(.75,.95,1.),x);}
 else if(f>5.5&&f<6.5){a=floor(a*6.+.5)/6.;}
 else if(f>6.5){float e=length(vec2(lu(tx(w+vec2(.004,0.)))-lu(tx(w-vec2(.004,0.))),lu(tx(w+vec2(0.,.004)))-lu(tx(w-vec2(0.,.004)))));vec3 N=mix(vec3(.96,.2,.6),vec3(.1,.95,.9),v.x*.6+v.y*.4);a=vec3(.07,.02,.13)+a*.12+N*smoothstep(.03,.2,e)*1.4;}
 gl_FragColor=vec4(a,1.);}`;
class Efectos{
  constructor(W=480){const c=this.c=document.createElement('canvas');c.width=c.height=W;this.W=W;this.m=0;this.f=0;this.p=[.5,.48];this.t0=performance.now();
    try{const g=this.g=c.getContext('webgl',{preserveDrawingBuffer:true,antialias:false});if(!g)throw 0;
      const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o};
      const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));g.attachShader(p,sh(g.FRAGMENT_SHADER,FSH));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw g.getProgramInfoLog(p);g.useProgram(p);
      g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
      g.bindTexture(g.TEXTURE_2D,g.createTexture());for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);
      this.u={};for(const n of['c','k','m','f','t','mir'])this.u[n]=g.getUniformLocation(p,n)}
    catch(e){this.g=null;const n=document.createElement('canvas');n.width=n.height=W;this.c=n;this.x=n.getContext('2d');this.err=String(e)}}
  src(s,mir){this.s=s;this.mir=mir}
  draw(){const s=this.s,w=s&&(s.videoWidth||s.width),h=s&&(s.videoHeight||s.height);if(!w)return false;const q=Math.min(w,h),W=this.W;
    if(!this.g){const x=this.x;x.save();if(this.mir){x.translate(W,0);x.scale(-1,1)}x.drawImage(s,(w-q)/2,(h-q)/2,q,q,0,0,W,W);x.restore();return true}
    const g=this.g,u=this.u;try{g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,s)}catch(e){return false}
    g.uniform2f(u.c,...this.p);g.uniform2f(u.k,q/w,q/h);g.uniform1f(u.m,this.m);g.uniform1f(u.f,this.f);g.uniform1f(u.t,(performance.now()-this.t0)/1000);g.uniform1f(u.mir,this.mir?1:0);g.drawArrays(g.TRIANGLE_STRIP,0,4);return true}
  img(W){const c=document.createElement('canvas');c.width=c.height=W;c.getContext('2d').drawImage(this.c,0,0,W,W);return c}
  end(){cancelAnimationFrame(this.raf);if(this.g){const e=this.g.getExtension('WEBGL_lose_context');e&&e.loseContext()}}
}
