const socket=io();
const $=id=>document.getElementById(id);
let joined=false,isAdmin=false,myCard=null,latestState=null,selectedAvatar=0;
const palettes=[["#7c3aed","#ec4899"],["#0891b2","#7c3aed"],["#be123c","#f59e0b"]];
function avatarSvg(name,index){
  const safe=(name||"COSMIC").trim().slice(0,2).toUpperCase()||"C";
  const [a,b]=palettes[index];
  const shapes=[
    `<path d="M100 18 116 49 151 54 126 79 132 114 100 97 68 114 74 79 49 54 84 49Z" fill="${b}" opacity=".9"/><circle cx="100" cy="78" r="25" fill="#160d24" stroke="#fff" stroke-width="3"/><path d="M55 160Q58 112 100 112Q142 112 145 160" fill="${a}" stroke="#fff" stroke-width="3"/>`,
    `<path d="M45 60 100 25 155 60 145 135 100 170 55 135Z" fill="${a}" stroke="${b}" stroke-width="7"/><path d="M70 85h60l-9 25H79Z" fill="#fff"/><circle cx="85" cy="96" r="5" fill="#160d24"/><circle cx="115" cy="96" r="5" fill="#160d24"/>`,
    `<path d="M100 20 145 55 132 130 100 165 68 130 55 55Z" fill="${b}" stroke="#fff" stroke-width="3"/><path d="M65 80Q100 40 135 80L125 115H75Z" fill="${a}"/><path d="M80 130h40l-20 25Z" fill="#fff"/>`
  ];
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="200" height="200" rx="35" fill="#10091e"/><circle cx="100" cy="95" r="83" fill="url(#g)" opacity=".2"/>${shapes[index]}<text x="100" y="190" font-family="Arial" font-size="17" font-weight="bold" text-anchor="middle" fill="#fff">${safe.replace(/[&<>"]/g,"")}</text></svg>`)}`;
}
function renderAvatarPicker(){
  const host=$("avatarPicker");host.innerHTML="";
  for(let i=0;i<3;i++){
    const button=document.createElement("button");button.type="button";button.className="avatar-choice"+(selectedAvatar===i?" selected":"");
    const img=document.createElement("img");img.src=avatarSvg($("character").value,i);img.alt=`Opção de avatar ${i+1}`;
    const label=document.createElement("span");label.textContent=["Cosmic","Tech","Shadow"][i];
    button.append(img,label);button.addEventListener("click",()=>{selectedAvatar=i;$("avatarIndex").value=i;renderAvatarPicker();});
    host.append(button);
  }
}
$("character").addEventListener("input",()=>{
  $("adminField").classList.toggle("hidden",$("character").value.trim().toLowerCase()!=="magneto");
  renderAvatarPicker();
});
renderAvatarPicker();
$("joinForm").addEventListener("submit",e=>{e.preventDefault();socket.emit("join",{character:$("character").value,adminPassword:$("adminPassword").value,avatarIndex:selectedAvatar});});
socket.on("joined",data=>{
  joined=true;isAdmin=data.isAdmin;myCard=data.card;
  $("entry").classList.add("hidden");$("game").classList.remove("hidden");
  $("playerName").textContent=data.character;$("profileAvatar").src=avatarSvg(data.character,data.avatarIndex);
  $("adminBadge").classList.toggle("hidden",!isAdmin);$("adminPanel").classList.toggle("hidden",!isAdmin);
  renderCard();showToast(isAdmin?"Acesso administrativo liberado!":"Cartela recuperada/criada. Boa sorte!");
  if(latestState)renderState(latestState);
});
socket.on("state",s=>{latestState=s;if(joined)renderState(s);});
socket.on("numberDrawn",data=>{
  $("lastNumber").textContent=data.number;
  $("lastPrize").textContent=data.prize?`🎁 ${data.prize.name} — ${data.prize.description||"Prêmio do evento"}`:"Todos os 30 brindes já foram atribuídos.";
  showToast(`Número sorteado: ${data.number}`);
});
socket.on("errorMessage",showToast);
function renderCard(){
  $("card").innerHTML="";
  myCard.flat().forEach(v=>{const c=document.createElement("div");c.className="cell"+(v==="LIVRE"?" free marked":"");c.textContent=v;$("card").append(c);});
}
function renderState(s){
  $("drawCount").textContent=`${s.drawn.length} / 75`;
  const statuses={waiting:"Aguardando início",active:"Evento em andamento",paused:"Evento pausado",finished:"Evento finalizado"};
  $("eventStatus").textContent=statuses[s.eventStatus]||"—";
  $("eventStatus").className="event-status "+s.eventStatus;
  $("drawnNumbers").innerHTML="";
  s.drawn.forEach(n=>{const tag=document.createElement("span");tag.textContent=n;$("drawnNumbers").append(tag);});
  if(s.drawn.length)$("lastNumber").textContent=s.drawn[s.drawn.length-1];
  if(myCard)[...$("card").children].forEach((cell,i)=>{const v=myCard.flat()[i];cell.classList.toggle("marked",v==="LIVRE"||s.drawn.includes(v));});
  $("prizeHistory").innerHTML="";
  if(!s.drawRecords.length){$("prizeHistory").innerHTML='<p class="hint">Nenhum brinde sorteado ainda.</p>';}
  s.drawRecords.forEach(r=>{const row=document.createElement("div");row.className="history-row";const n=document.createElement("b");n.textContent=`Nº ${r.number}`;const t=document.createElement("span");t.textContent=r.prizeName;const d=document.createElement("small");d.textContent=r.prizeDescription||"";row.append(n,t,d);$("prizeHistory").append(row);});
  if(isAdmin)renderPrizes(s.prizes);
}
function renderPrizes(prizes){
  const host=$("prizeEditor");host.innerHTML="";
  prizes.forEach(p=>{
    const row=document.createElement("div");row.className="prize-row";
    const title=document.createElement("b");title.textContent=`BRINDE ${String(p.id).padStart(2,"0")}`;
    const name=document.createElement("input");name.value=p.name;name.maxLength=60;name.placeholder="Nome do prêmio";
    const desc=document.createElement("input");desc.value=p.description;desc.maxLength=180;desc.placeholder="Descrição do prêmio";
    const save=document.createElement("button");save.className="secondary";save.textContent="Salvar brinde";
    save.addEventListener("click",()=>socket.emit("editPrize",{id:p.id,name:name.value,description:desc.value}));
    row.append(title,name,desc,save);host.append(row);
  });
}
$("drawButton").addEventListener("click",()=>socket.emit("draw"));
$("startButton").addEventListener("click",()=>socket.emit("eventControl","start"));
$("pauseButton").addEventListener("click",()=>socket.emit("eventControl","pause"));
$("finishButton").addEventListener("click",()=>{if(confirm("Finalizar o evento?"))socket.emit("eventControl","finish");});
$("resetButton").addEventListener("click",()=>{if(confirm("Apagar os números e brindes sorteados e voltar ao início?"))socket.emit("eventControl","reset");});
function showToast(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>$("toast").classList.remove("show"),2800);}
