/* estrelas */
for(let i=0;i<700;i++){
let s=document.createElement("div");
s.className="star";

let size=Math.random()*3;

s.style.width=size+"px";
s.style.height=size+"px";

s.style.left=Math.random()*100+"vw";
s.style.top=Math.random()*100+"vh";

s.style.animationDuration=(2+Math.random()*6)+"s";

document.querySelector(".space").appendChild(s);
}

/* mini naves saindo */
setInterval(()=>{
let ship=document.createElement("img");

ship.src="img/nave01.png";

ship.style.position="absolute";
ship.style.width="70px";
ship.style.left="38%";
ship.style.top="49%";
ship.style.zIndex="300";
ship.style.filter="drop-shadow(0 0 15px cyan)";

document.querySelector(".space").appendChild(ship);

let x=0;

let fly=setInterval(()=>{
x+=14;

ship.style.transform=`translate(${x}px,-${x*.4}px) rotate(-20deg)`;

if(x>1100){
ship.remove();
clearInterval(fly);
}
},30);

},1600);

/* explosões */
setInterval(()=>{
let e=document.createElement("div");

e.className="boom";

e.style.left=Math.random()*90+"vw";
e.style.top=Math.random()*80+"vh";

document.querySelector(".space").appendChild(e);

setTimeout(()=>{
e.remove();
},2000);

},1200);






const destroyer = document.querySelector(".destroyer");

function shootLaser(){
  const laser = document.createElement("div");
  laser.classList.add("real-laser");

  // posição da nave
  const rect = destroyer.getBoundingClientRect();

  laser.style.left = rect.right - 20 + "px";
  laser.style.top = rect.top + rect.height / 2 + "px";

  document.body.appendChild(laser);

  // remover depois
  setTimeout(()=>{
    laser.remove();
  },600);
}

// disparo automático
setInterval(shootLaser, 800);