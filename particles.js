
const canvas=document.getElementById('particles');if(canvas){const ctx=canvas.getContext('2d');
function resize(){canvas.width=innerWidth;canvas.height=innerHeight;}resize();addEventListener('resize',resize);
const colors=['#b000ff','#00f0ff','#ff00ff','#7f00ff'];let mouse={x:null,y:null,radius:140};
class Particle{constructor(){this.x=Math.random()*canvas.width;this.y=Math.random()*canvas.height;this.vx=(Math.random()-0.5);this.vy=(Math.random()-0.5);this.size=Math.random()*3+1;this.color=colors[Math.floor(Math.random()*colors.length)];}
update(){this.x+=this.vx;this.y+=this.vy;if(this.x<0||this.x>canvas.width)this.vx*=-1;if(this.y<0||this.y>canvas.height)this.vy*=-1;const dx=mouse.x-this.x,dy=mouse.y-this.y,dist=Math.sqrt(dx*dx+dy*dy);if(mouse.x&&dist<mouse.radius){this.x-=dx/22;this.y-=dy/22;}}draw(){ctx.beginPath();ctx.fillStyle=this.color;ctx.arc(this.x,this.y,this.size,0,Math.PI*2);ctx.fill();}}
let particles=[];for(let i=0;i<Math.max(80, Math.floor((innerWidth*innerHeight)/90000));i++)particles.push(new Particle());
function connect(){for(let a=0;a<particles.length;a++){for(let b=a;b<particles.length;b++){let dx=particles[a].x-particles[b].x,dy=particles[a].y-particles[b].y,dist=Math.sqrt(dx*dx+dy*dy);if(dist<100){ctx.strokeStyle='rgba(176,0,255,'+(1-dist/100)*0.12+')';ctx.beginPath();ctx.moveTo(particles[a].x,particles[a].y);ctx.lineTo(particles[b].x,particles[b].y);ctx.stroke();}}}}
function animate(){ctx.fillStyle='rgba(5,0,10,0.12)';ctx.fillRect(0,0,canvas.width,canvas.height);particles.forEach(p=>{p.update();p.draw();});connect();requestAnimationFrame(animate);}animate();
addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});addEventListener('mouseleave',()=>{mouse.x=null;mouse.y=null});}
