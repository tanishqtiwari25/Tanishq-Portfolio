// Offline smooth-normal rendering of the same hero geometry. No runtime WebGL cost.
const fs = require('node:fs');
const path = require('node:path');
const THREE = require('three');
const sharp = require('sharp');
const size = 768;
const pixels = Buffer.alloc(size * size * 4);
const depth = new Float32Array(size * size).fill(Infinity);
const geometry = new THREE.TorusKnotGeometry(1.15, .34, 160, 24, 2, 3);
const rotation = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(.4, .3, .25));
const normalMatrix = new THREE.Matrix3().getNormalMatrix(rotation);
const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
camera.position.set(0, 0, 7); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
const key = new THREE.Vector3(-.45, .65, 1).normalize();
const fill = new THREE.Vector3(.7, -.3, .8).normalize();
const half = key.clone().add(new THREE.Vector3(0, 0, 1)).normalize();
const base = new THREE.Color('#7c5cff'), cyan = new THREE.Color('#55ccec');
const vertices = Array.from({length: geometry.attributes.position.count}, (_, i) => {
 const p = new THREE.Vector3().fromBufferAttribute(geometry.attributes.position, i).applyMatrix4(rotation);
 const n = new THREE.Vector3().fromBufferAttribute(geometry.attributes.normal, i).applyMatrix3(normalMatrix).normalize();
 const screen = p.clone().project(camera);
 return {x:(screen.x+1)*size/2,y:(1-screen.y)*size/2,z:screen.z,n,inv:1/(7-p.z)};
});
const srgb = c => Math.round(255*Math.max(0,Math.min(1,c<=.0031308?c*12.92:1.055*Math.pow(c,1/2.4)-.055)));
for(let i=0;i<geometry.index.count;i+=3){
 const [a,b,c]=[0,1,2].map(j=>vertices[geometry.index.getX(i+j)]);
 const denominator=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);
 if(Math.abs(denominator)<1e-8)continue;
 const minX=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x))),maxX=Math.min(size-1,Math.ceil(Math.max(a.x,b.x,c.x)));
 const minY=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y))),maxY=Math.min(size-1,Math.ceil(Math.max(a.y,b.y,c.y)));
 for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){
  const u=((b.y-c.y)*(x+.5-c.x)+(c.x-b.x)*(y+.5-c.y))/denominator;
  const v=((c.y-a.y)*(x+.5-c.x)+(a.x-c.x)*(y+.5-c.y))/denominator,w=1-u-v;
  if(u<0||v<0||w<0)continue;
  const z=u*a.z+v*b.z+w*c.z,at=y*size+x;
  if(z>=depth[at])continue;depth[at]=z;
  const divisor=u*a.inv+v*b.inv+w*c.inv;
  const wa=u*a.inv/divisor,wb=v*b.inv/divisor,wc=w*c.inv/divisor;
  let nx=wa*a.n.x+wb*b.n.x+wc*c.n.x,ny=wa*a.n.y+wb*b.n.y+wc*c.n.y,nz=wa*a.n.z+wb*b.n.z+wc*c.n.z;
  const length=Math.hypot(nx,ny,nz);nx/=length;ny/=length;nz/=length;
  const light=.35+.65*Math.max(0,nx*key.x+ny*key.y+nz*key.z)+.18*Math.max(0,nx*fill.x+ny*fill.y+nz*fill.z);
  const tint=Math.max(0,nx)*.35,specular=.75*Math.pow(Math.max(0,nx*half.x+ny*half.y+nz*half.z),65);
  const offset=at*4;
  pixels[offset]=srgb((base.r*(1-tint)+cyan.r*tint)*light+specular);
  pixels[offset+1]=srgb((base.g*(1-tint)+cyan.g*tint)*light+specular);
  pixels[offset+2]=srgb((base.b*(1-tint)+cyan.b*tint)*light+specular);
  pixels[offset+3]=255;
 }
}
geometry.dispose();
const output=path.join(__dirname,'../public/images/hero/sculpture.webp');
fs.mkdirSync(path.dirname(output),{recursive:true});
sharp(pixels,{raw:{width:size,height:size,channels:4}}).resize(520,520).webp({quality:88,alphaQuality:100}).toFile(output).then(info=>console.log(`Smooth hero fallback: ${info.size} bytes.`)).catch(error=>{console.error(error);process.exitCode=1;});
