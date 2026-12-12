
// EDIT HERE: use a local photo filename, email address and full LinkedIn URL.
const photo = "";
const videoCV = ""; // Paste your YouTube share link here.
const email = "raima0101@gmail.com";
const linkedin = "https://www.linkedin.com/in/raima-islam-798079415";
// Each pair holds the course title and public verification URL.
const certificates = [
  [
    "Optimization Using Artificial Intelligence: Hill Climbing Algorithm",
    "https://goedu.ac/certificate/a04b5f9245cc4726bc323147f267e4f5",
    "27 November 2026"
  ],
  [
    "ChatGPT Basics, Usage and Prospects",
    "https://goedu.ac/certificate/e6f2bc0d726947fb9bb2e99890feaa10",
    "12 December 2026"
  ],
  [
    "Teachers Toolbox: Art of Living for Students’ Growth",
    "https://goedu.ac/certificate/18e7ce05da3b4b37a01c0e9db7309c29",
    "12 December 2026"
  ],
  [
    "Introduction to Liberal Values",
    "https://goedu.ac/certificate/5c5b6c48ad5146c3a08f9517d71c5e2e",
    "12 December 2026"
  ]
];
const find = selector => document.querySelector(selector);
function videoID(link){
  try{
    const url=new URL(link);
    const host=url.hostname.replace(/^(www[.]|m[.])/,"");
    const parts=url.pathname.split("/");
    let id="";
    if(host==="youtu.be") id=parts[1];
    if(host==="youtube.com"||host==="youtube-nocookie.com"){
      id=["embed","shorts","live"].includes(parts[1])?parts[2]:url.searchParams.get("v");
    }
    return /^[a-zA-Z0-9_-]{11}$/.test(id||"")?id:"";
  }catch{return ""}
}
const id=videoID(videoCV);
function updateVideo(active){
  const player=find("#player");
  if(!id || !active){
    player.textContent=videoCV&&!id?"Please check the YouTube link.":"Coming soon";
    return;
  }
  const frame=document.createElement("iframe");
  frame.title="Raima Islam | Video CV";
  frame.allowFullscreen=true;
  frame.referrerPolicy="strict-origin-when-cross-origin";
  frame.src="https://www.youtube-nocookie.com/embed/"+id;
  player.replaceChildren(frame);
  find("#watch").href="https://www.youtube.com/watch?v="+id;
  find("#watch").hidden=false;
}
if(photo){
  const img = new Image();
  img.alt = "Raima Islam";
  img.src = photo;
  find(".frame").append(img);
}
function entry(container,label,title,url,action){
  const card=document.createElement("div");
  card.className="row";
  card.innerHTML="<div><small></small><h3></h3></div>";
  card.querySelector("small").textContent=label;
  card.querySelector("h3").textContent=title;
  const item=document.createElement(url?"a":"span");
  item.textContent=url?action+" ↗":"Link pending";
  if(url){item.href=url;item.className="btn";item.target="_blank";item.rel="noopener noreferrer"}
  card.append(item);
  find(container).append(card);
}
certificates.forEach(([name,url,date],i)=>{
  entry("#courses","0"+(i+1)+" / GoEdu · "+date,name,url,"View Certificate");
  const row=find("#courses").lastElementChild;
  const download=document.createElement("a");
  download.textContent="Download PDF ↓";
  download.className="accent";
  download.download="Raima-GoEdu-0"+(i+1)+".pdf";
  download.href="certificates/course"+(i+1)+".pdf";
  row.firstElementChild.append(download);
});
entry("#contacts","Email",email,email?"mailto:"+email:"","Send Email");
entry("#contacts","LinkedIn","Raima Islam",linkedin,"View Profile");
const menu=find("button"), links=find("#links"), more=find("details");
function closeMenu(){
  links.classList.remove("open");
  menu.setAttribute("aria-expanded","false");
  more.open=false;
}
menu.onclick=()=>menu.setAttribute("aria-expanded",links.classList.toggle("open"));
document.addEventListener("click",e=>{
  if(!more.contains(e.target))more.open=false;
  if(e.target.closest("a")||!e.target.closest("nav"))closeMenu();
});
document.onkeydown=e=>{if(e.key==="Escape")closeMenu()};
function show(){
  const key=location.hash.slice(1);
  const pages=Array.from(document.querySelectorAll("section"));
  const page=pages.find(s=>s.id===(key==="projects"?"skills":key))||pages[0];
  updateVideo(page.id==="video");
  pages.forEach(s=>s.hidden=s!==page);
  links.querySelectorAll("a").forEach(a=>{
    if(a.hash==="#"+page.id)a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  closeMenu();
  if(key==="projects"){find("#projects").focus();find("#projects").scrollIntoView()}
  else{window.scrollTo(0,0);if(key)find("main").focus({preventScroll:true})}
}
window.onhashchange=show;
show();
