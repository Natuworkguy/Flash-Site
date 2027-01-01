import {SITE} from "./config.js";

const pieces = key => key.split(".").reduce((value,part) => value?.[part],SITE);
document.querySelectorAll("[data-bind]").forEach(node => {
  const value=pieces(node.dataset.bind);
  if(typeof value==="string")node.textContent=value;
});
document.querySelectorAll("[data-link]").forEach(node => {
  const value=pieces(node.dataset.link);
  if(typeof value==="string" && value.startsWith("https://"))node.href=value;
});
const stableLink=SITE.github+"/releases/tag/"+encodeURIComponent(SITE.release.stable);
const released=SITE.release.previewState==="released";
const onMain=SITE.release.previewState==="main";
document.querySelectorAll("[data-stable-doc]").forEach(node=>node.href=SITE.github+"/blob/"+encodeURIComponent(SITE.release.stable)+"/"+node.dataset.stableDoc);
document.querySelectorAll("[data-stable-version]").forEach(node=>node.textContent=SITE.release.stable);
document.querySelectorAll("[data-release-link]").forEach(node=>node.href=stableLink);
document.querySelectorAll("[data-preview-badge]").forEach(node=>{
  node.textContent=released?"Available in stable":onMain?`In Flash ${SITE.release.preview}`:"Development preview";
  if(node.classList.contains("pill")){
    node.classList.toggle("preview",!released);
    node.classList.toggle("available",released);
  }
});
document.querySelectorAll("[data-preview-caption]").forEach(node=>{
  node.textContent=released?"Workspace features are now available in stable.":onMain?`Flash ${SITE.release.preview} is on main; published release pending.`:`Development ${SITE.release.preview} preview, not the current stable release.`;
});
document.querySelectorAll("[data-preview-install-note]").forEach(node=>{
  node.textContent=released?`${SITE.release.stable} includes the workspace features described above. The development branch continues to receive new changes.`:onMain?`Flash ${SITE.release.preview} is on main. Published downloads follow ${SITE.release.stable} until release checks finish.`:`The ${SITE.release.preview} development branch contains newer features shown here. It is not the current stable release and may be unfinished.`;
});
document.querySelectorAll("[data-preview-link]").forEach(node=>{
  node.href=released?stableLink:SITE.github+(onMain?"/tree/main":"/tree/dev");
  if(released)node.textContent="View the published release ↗";
  else if(onMain)node.textContent="Explore 0.6.0 source ↗";
});

// Accessible navigation remains visible if JavaScript fails.
const header=document.querySelector(".site-header");
const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector("#site-nav");
if(header && toggle && nav){
  header.dataset.menuReady="true";
  function setMenu(open){
    nav.dataset.open=String(open);
    toggle.setAttribute("aria-expanded",String(open));
  }
  setMenu(false);
  toggle.addEventListener("click",()=>setMenu(toggle.getAttribute("aria-expanded")!=="true"));
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>setMenu(false)));
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&toggle.getAttribute("aria-expanded")==="true"){setMenu(false);toggle.focus();}
  });
  matchMedia("(min-width:761px)").addEventListener?.("change",()=>setMenu(false));
}

// All commands are present in the static HTML; enhance with accessible OS tabs.
const tabs=[...document.querySelectorAll("[data-tab]")];
const panels=tabs.map(tab=>document.getElementById(tab.getAttribute("aria-controls")));
function selectTab(index,focus=false){
  tabs.forEach((tab,i)=>{
    const active=i===index;
    tab.setAttribute("aria-selected",String(active));
    tab.tabIndex=active?0:-1;
    if(panels[i])panels[i].hidden=!active;
  });
  if(focus)tabs[index]?.focus();
}
for(const [i,tab] of tabs.entries()){
  tab.addEventListener("click",()=>selectTab(i));
  tab.addEventListener("keydown",e=>{
    let index=i;
    if(e.key==="ArrowRight")index=(i+1)%tabs.length;
    else if(e.key==="ArrowLeft")index=(i+tabs.length-1)%tabs.length;
    else if(e.key==="Home")index=0;
    else if(e.key==="End")index=tabs.length-1;
    else return;
    e.preventDefault();selectTab(index,true);
  });
}
if(tabs.length)selectTab(/Windows/i.test(navigator.userAgent)?1:0);

// Clipboard writes are deliberate, not automatic. If blocked, select the
// visible command so it can still be copied without a privileged browser action.
const status=document.getElementById("copy-status");
for(const button of document.querySelectorAll("[data-copy]")){
  button.addEventListener("click",async ()=>{
    const command=pieces(button.dataset.copy);
    if(typeof command!=="string")return;
    let ok=false;
    try{await navigator.clipboard.writeText(command);ok=true;}catch(_){
      const code=button.parentElement?.querySelector("code");
      if(code){
        const range=document.createRange();range.selectNodeContents(code);
        const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
      }
    }
    const old="Copy";
    button.textContent=ok?"Copied":"Selected";
    button.dataset.copied=String(ok);
    if(status)status.textContent=ok?"Command copied to clipboard.":"Command selected. Copy it with your keyboard.";
    clearTimeout(button._copyTimer);
    button._copyTimer=setTimeout(()=>{button.textContent=old;delete button.dataset.copied;},2000);
  });
}
