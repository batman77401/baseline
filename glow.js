'use strict';
// Slow blue light behind the glass. Drawn small and stretched, so it costs very little battery.
const Glow=(()=>{const c=document.getElementById('bg');let gl,u,kick=0,last=0;const still=matchMedia('(prefers-reduced-motion:reduce)');
const V='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',F=`precision mediump float;uniform vec2 R;uniform float T,K;
float rib(vec2 p,float o,float w){float x=p.x+.32*sin(p.y*1.7+o+T*.13)+.12*sin(p.y*3.1-T*.09+o*2.);return exp(-pow(abs(x)/w,1.25));}
void main(){vec2 q=gl_FragCoord.xy/R;vec2 p=(q-.5)*vec2(max(R.x/R.y,.75),1.)*2.;vec3 c=mix(vec3(.13,.29,.45),vec3(.13,.17,.24),smoothstep(0.,1.,q.y));
vec2 r=vec2(p.x*.80+p.y*.60,-p.x*.60+p.y*.80);float a=rib(r-vec2(.55,0.),0.,.10+.25*K),b=rib(r+vec2(.75,0.),2.4,.22),d=rib(r-vec2(1.35,0.),4.1,.30);
float low=smoothstep(.95,.0,q.y);c+=vec3(.24,.42,.52)*a*(.28+.75*K)*(.35+low);c+=vec3(.14,.34,.40)*b*(.45*low+.4*K);c+=vec3(.20,.26,.42)*d*(.40*low+.4*K);c+=vec3(.10,.20,.12)*rib(r+vec2(.35,0.),1.2,.16)*(1.-low);gl_FragColor=vec4(c,1.);}`;
try{gl=c.getContext('webgl',{antialias:false,powerPreference:'low-power'});const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,F]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);u=n=>gl.getUniformLocation(p,n);u={R:u('R'),T:u('T'),K:u('K')}}catch(e){gl=null;c.hidden=true}
function paint(t){const w=Math.max(2,Math.round(innerWidth/5)),h=Math.max(2,Math.round(innerHeight/5));if(c.width!==w||c.height!==h){c.width=w;c.height=h}gl.viewport(0,0,w,h);gl.uniform2f(u.R,w,h);gl.uniform1f(u.T,t/1e3+20);gl.uniform1f(u.K,kick);gl.drawArrays(gl.TRIANGLES,0,3)}
function loop(t){requestAnimationFrame(loop);if(document.hidden||t-last<(kick>.01?16:50))return;kick*=Math.pow(.05,Math.min(.1,(t-last)/1e3)*2);last=t;paint(t)}
if(gl){if(still.matches){paint(0);addEventListener('resize',()=>paint(0))}else requestAnimationFrame(loop)}
return{sweep(){if(!still.matches)kick=1}}})();
