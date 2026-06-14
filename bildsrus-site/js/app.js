// loader
const loader = document.getElementById("loader");

let w = 0;
let load = setInterval(()=>{
w += Math.random()*10;
loader.style.width = w+"%";
if(w>=100) clearInterval(load);
},100);

window.onload = ()=>{
loader.style.width="100%";
setTimeout(()=>loader.style.opacity="0",400);
};

// top button
const topBtn = document.getElementById("top");

window.addEventListener("scroll",()=>{
if(window.scrollY>300){
topBtn.classList.add("show");
}else{
topBtn.classList.remove("show");
}
});

topBtn.onclick = ()=>{
window.scrollTo({top:0,behavior:"smooth"});
};

// reveal animation
const items = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(entries=>{
entries.forEach(e=>{
if(e.isIntersecting){
e.target.style.opacity=1;
e.target.style.transform="translateY(0)";
}
});
});

items.forEach(el=>{
el.style.opacity=0;
el.style.transform="translateY(40px)";
el.style.transition="0.6s";
observer.observe(el);
});