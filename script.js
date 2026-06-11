function celebrate(){

const emojis = [
"🎉","🎈","💖",
"✨","🌹","🎂",
"🥳","🎊"
];

for(let i=0;i<150;i++){

let e =
document.createElement("div");

e.innerHTML =
emojis[Math.floor(
Math.random()*emojis.length
)];

e.style.position="fixed";
e.style.left=Math.random()*100+"vw";
e.style.top="-50px";

e.style.fontSize=
(Math.random()*20+20)+"px";

document.body.appendChild(e);

let pos=-50;

let fall=setInterval(()=>{

pos+=5;

e.style.top=pos+"px";

if(pos>window.innerHeight){

clearInterval(fall);
e.remove();

}

},20);

}
}