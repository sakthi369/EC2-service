"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const analogy=[["Sakthi's home","Local computer"],["Rented shop","AWS EC2 instance"],["Secure entrance","SSH"],["Staff entrance","Port 22"],["Shop key","Private key (.pem)"],["Shop manager","ec2-user"],["Shop address","Public IPv4"],["Security guard","Security Group"],["Key conversion","PEM to PPK"]];
$("#analogy").innerHTML=analogy.map(([a,b])=>`<span><b>${a}</b> = ${b}</span>`).join("");

const term=(title,lines)=>`<div class="terminal" aria-label="${title}"><span class="blue">${title}</span>\n${lines}</div>`;
const field=(label,value)=>`<div class="field"><b>${label}</b><br>${value}<span class="pointer">👈</span></div>`;
const steps=[
{title:"EC2 & Key Pair",sub:"Rent the shop, get the key",client:"SSH Client",guard:"Guard ready",ec2:"Shop created ✓",
 plain:"Sakthi rents a shop on AWS. AWS gives him one special key file, key.pem. Without that key, nobody can enter the shop.",
 tech:"Launch an Amazon Linux EC2 instance, create/download a key pair (.pem), note the Public IPv4, and allow SSH on TCP port 22 in the Security Group. The public key stays on EC2; the private key stays with Sakthi for authentication.",
 watch:"The gold key travels from Sakthi's home toward the EC2 shop. The guard checks the entrance before the key is even tried.",
 commands:["# Download once at launch: key.pem  (AWS will not give it again)"],
 extra:`<div class="field"><b>EC2</b><br>Amazon Linux 2023 · Public IPv4 = shop address · Port 22 = staff entrance</div>`,
 quiz:{q:"What is the .pem file in the story?",o:["Shop address","Shop key","Security guard"],a:1,why:"Correct — .pem is Sakthi's private shop key."}},
{title:"Windows CMD",sub:"Built-in Windows terminal",client:"Windows CMD",guard:"IP allowed ✓",ec2:"Welcome, ec2-user ✓",
 plain:"Sakthi opens Command Prompt at home, walks to the folder where his key is kept, and uses the key at the shop door.",
 tech:"Windows includes OpenSSH. -i selects the identity (private key) file. First connection asks to verify the server fingerprint; typing yes stores it in known_hosts. EC2 then verifies the key pair cryptographically — the private key itself is never sent.",
 watch:"Envelope and key move along the glowing path. Green check = authenticated Amazon Linux terminal.",
 commands:['cd Downloads','ssh -i "key.pem" ec2-user@PUBLIC-IP'],
 extra:term("Command Prompt",["C:\\Users\\Sakthi> cd Downloads","C:\\Users\\Sakthi\\Downloads> ssh -i \"key.pem\" ec2-user@PUBLIC-IP","The authenticity of host 'PUBLIC-IP' can't be established.","Are you sure you want to continue connecting (yes/no/[fingerprint])? <span class='gold'>yes</span>","<span class='gold'>[ec2-user@ip-172-31-0-10 ~]$</span> whoami","ec2-user"].join("\n")),
 quiz:{q:"In ssh -i \"key.pem\", what does -i mean?",o:["Internet","Identity / private key file","Install"],a:1,why:"Correct — -i selects the private key file."}},
{title:"Git Bash",sub:"Linux-style terminal",client:"Git Bash",guard:"IP allowed ✓",ec2:"Welcome, ec2-user ✓",
 plain:"Same shop, same key — Sakthi just uses a Linux-style window at home. If the key is lying open for everyone to copy, SSH refuses it.",
 tech:"Git Bash runs the same OpenSSH command. Private keys must not be readable by others; chmod 400 makes the file read-only for the owner only, fixing 'UNPROTECTED PRIVATE KEY FILE'.",
 watch:"The lock travels with the key: protect the key first, then authentication succeeds.",
 commands:["chmod 400 key.pem",'ssh -i "key.pem" ec2-user@PUBLIC-IP'],
 extra:term("Git Bash",["$ ssh -i \"key.pem\" ec2-user@PUBLIC-IP","<span class='red'>WARNING: UNPROTECTED PRIVATE KEY FILE!</span>","$ chmod 400 key.pem","$ ssh -i \"key.pem\" ec2-user@PUBLIC-IP","<span class='gold'>[ec2-user@ip-172-31-0-10 ~]$</span>"].join("\n")),
 quiz:{q:"Why run chmod 400 key.pem?",o:["Make key faster","Only owner can read the private key","Delete the key"],a:1,why:"Correct — a private key must stay private."}},
{title:"MobaXterm",sub:"Visual session manager",client:"MobaXterm",guard:"IP allowed ✓",ec2:"Session connected ✓",
 plain:"No typing commands. Sakthi fills a form: shop address, manager name, and points to his key file. Click — door opens.",
 tech:"Session → SSH → Remote host = Public IPv4, Username = ec2-user, Advanced SSH settings → Use private key → select key.pem → OK/Connect. MobaXterm performs the same SSH key authentication behind the form.",
 watch:"Follow the pointing hands on each field, then the green path to EC2.",
 commands:["# No command needed — Session → SSH → Use private key → key.pem"],
 extra:field("1 · Session → SSH","New session")+field("2 · Remote host","PUBLIC-IP")+field("3 · Username","ec2-user")+field("4 · Use private key ☑","key.pem")+field("5 · Connect","✅ Successful connection"),
 quiz:{q:"In MobaXterm, which file do you select?",o:["key.pem","key.txt","public IP photo"],a:0,why:"Correct — select the .pem private key."}},
{title:"PuTTY",sub:"PEM to PPK conversion",client:"PuTTY",guard:"IP allowed ✓",ec2:"Authenticated ✓",
 plain:"PuTTY speaks a different key language. Sakthi first translates his shop key from .pem to .ppk, then uses the translated key.",
 tech:"PuTTYgen: Load key.pem → Save private key as key.ppk. PuTTY: Host Name ec2-user@PUBLIC-IP, Port 22, Connection → SSH → Auth → Credentials → Private key file = key.ppk → Open. Same key pair, PuTTY format.",
 watch:"Key changes costume (.pem → .ppk) at home, then travels to the same shop door.",
 commands:["# PuTTYgen: Load key.pem → Save private key → key.ppk","# PuTTY: ec2-user@PUBLIC-IP · Port 22 · Auth → key.ppk → Open"],
 extra:field("PuTTYgen","Load key.pem → Save private key → <b>key.ppk</b>")+field("PuTTY Host Name","ec2-user@PUBLIC-IP · Port <b>22</b>")+field("Connection → SSH → Auth","Private key file: <b>key.ppk</b>")+field("Open","✅ Successful authentication"),
 quiz:{q:"Why convert PEM to PPK?",o:["PuTTY uses PPK format","EC2 deletes PEM","Faster internet"],a:0,why:"Correct — PuTTY expects its PPK key format."}},
{title:"Security Group",sub:"The security guard",client:"Any client",guard:"My IP only",ec2:"Guard decides",
 plain:"Before the key is checked, the guard asks: 'Is this visitor on my list?' Sakthi's home IP is listed, so he enters. If his IP changes, the guard blocks him — even with the right key.",
 tech:"Inbound rule: Type SSH, Protocol TCP, Port 22, Source My IP. Scenario A permitted IP = green success. Scenario B changed public IP = connection timed out / blocked. Never open SSH to 0.0.0.0/0 (the whole internet) if you can avoid it.",
 watch:"Green path = allowed IP. Red dashed path + ❌ = changed IP blocked by the guard.",
 commands:["# AWS Console → EC2 → Security Groups → Inbound rules","# SSH · TCP · 22 · My IP"],
 extra:`<div class="errors"><div class="error-card"><h4>✅ Scenario A — Permitted IP</h4><p>Guard recognises Sakthi's IP. Connection reaches port 22, key is checked, door opens.</p></div><div class="error-card"><h4>❌ Scenario B — IP changed</h4><p>Guard does not recognise the new IP. Blocked before key check. Fix: update the inbound rule to the new My IP.</p></div></div>`,
 quiz:{q:"Safest SSH source in a Security Group?",o:["0.0.0.0/0 everyone","My IP","No rule needed"],a:1,why:"Correct — My IP lets only Sakthi knock."}},
{title:"Common Errors",sub:"Troubleshooting cards",client:"Troubleshoot",guard:"Check guard",ec2:"Diagnose 🔍",
 plain:"Door not opening? Don't panic. Each error message tells Sakthi exactly which part failed: guard, key, manager name, or address.",
 tech:"Read the error first, change one thing at a time: verify Public IPv4, username ec2-user (Amazon Linux), correct key pair, key permissions, and Security Group My IP rule.",
 watch:"Magnifying glass follows the red path — inspect guard, key and username in order.",
 commands:["chmod 400 key.pem",'ssh -i "key.pem" ec2-user@PUBLIC-IP'],
 extra:`<div class="errors">
  ${[["🔐 Permission denied (publickey)","Wrong key, wrong username, or key not matching this instance.","Use the exact .pem created for this EC2 and username ec2-user."],
     ["⏱️ Connection timed out","Guard blocked you: Security Group rule missing or your public IP changed.","Add/update inbound SSH TCP 22 from My IP; check instance is running."],
     ["⚠️ Unprotected private key file","Key permissions too open; SSH refuses an exposed private key.","Run chmod 400 key.pem (Git Bash/Linux/macOS)."],
     ["👤 Wrong username","Amazon Linux default user is ec2-user, not ubuntu/root/admin.","Connect as ec2-user@PUBLIC-IP."],
     ["🗝️ Wrong private key","This .pem belongs to a different key pair/instance.","Select the key pair chosen at launch; a lost .pem cannot be re-downloaded."]]
     .map(([t,r,s])=>`<div class="error-card"><h4>${t}</h4><p><b>Reason:</b> ${r}</p><p><b>Solution:</b> ${s}</p></div>`).join("")}</div>`,
 quiz:{q:"Connection timed out most often means…?",o:["Security Group / IP blocked","Key is too new","Monitor brightness"],a:0,why:"Correct — check the guard (Security Group) first."}},
{title:"Complete Workflow",sub:"Home to shop, end to end",client:"All 4 clients",guard:"IP allowed ✓",ec2:"AWS SSH completed 🎉",
 plain:"Four different doors at home, one rented shop. Whichever client Sakthi picks, the journey is the same.",
 tech:"SSH client → encrypted connection over internet → Security Group filters source IP → TCP port 22 → sshd on EC2 verifies key pair → Amazon Linux shell as ec2-user.",
 watch:"All four clients glow. Envelope, key, lock and green check complete the full journey.",
 commands:['ssh -i "key.pem" ec2-user@PUBLIC-IP'],
 extra:`<div class="flow">${["🏠 Sakthi's Home Computer","🧰 SSH Client — CMD · Git Bash · MobaXterm · PuTTY","🌐 Internet (encrypted)","🛡️ AWS Security Group","🚪 TCP Port 22","🏪 EC2 Instance","🐧 Amazon Linux Terminal"].map((x,i,a)=>`<span>${x}</span>${i<a.length-1?"<i>↓</i>":""}`).join("")}</div>
 <div class="celebrate"><p>Congratulations, Sakthi! You successfully learned how SSH connects to AWS EC2.</p><strong>AWS SSH FUNDAMENTALS COMPLETED</strong><p>#BuildWithSakthi</p></div>`,
 quiz:{q:"Which port does SSH use by default?",o:["80","22","443"],a:1,why:"Correct — SSH staff entrance is port 22."}}
];

let current=Number(localStorage.getItem("ssh-step")||0);
let done=new Set(JSON.parse(localStorage.getItem("ssh-done")||"[]"));
let timer=null;
const list=$("#stepList");
list.innerHTML=steps.map((s,i)=>`<li><button class="step-btn" data-step="${i}" aria-label="Step ${i+1}: ${s.title}"><span class="num">${i+1}</span><span><b>${s.title}</b><small>${s.sub}</small></span></button></li>`).join("");
list.addEventListener("click",e=>{const b=e.target.closest("[data-step]");if(b)go(Number(b.dataset.step))});

function save(){localStorage.setItem("ssh-step",current);localStorage.setItem("ssh-done",JSON.stringify([...done]))}
function go(i){
 current=Math.max(0,Math.min(steps.length-1,i));done.add(current);save();
 const s=steps[current];document.body.dataset.step=current+1;
 $$(".step-btn").forEach((b,j)=>{b.classList.toggle("active",j===current);b.classList.toggle("done",done.has(j)&&j!==current);
   b.querySelector(".num").textContent=done.has(j)&&j!==current?"✓":j+1;b.setAttribute("aria-current",j===current?"step":"false")});
 $("#navStep").textContent=`Step ${current+1} of 8 · ${s.title}`;
 $("#progressFill").style.width=((current+1)/8*100)+"%";
 $("#progressBar").setAttribute("aria-valuenow",current+1);
 $("#stageTitle").textContent=s.title;$("#clientLabel").textContent=s.client;
 $("#guardState").textContent=s.guard;$("#ec2State").textContent=s.ec2;
 $("#svgCaption").textContent=s.watch;
 $("#capStep").textContent="STEP "+(current+1);$("#capTitle").textContent=s.title;
 $("#capPlain").textContent=s.plain;$("#capTech").textContent=s.tech;$("#capWatch").textContent=s.watch;
 $("#capExtra").innerHTML=s.extra;
 $("#capCommands").innerHTML=s.commands.map(c=>`<div class="cmd"><code>${c.replace(/</g,"&lt;")}</code><button class="copy" data-copy="${c.replace(/"/g,"&quot;")}">Copy</button></div>`).join("");
 $$(".client").forEach(c=>c.classList.toggle("active",s.client.includes(c.dataset.client)||current===7));
 renderQuiz(s.quiz);
 $("#prevBtn").disabled=current===0;$("#nextBtn").textContent=current===7?"↺ Back to start":"Next →";
}
function renderQuiz(q){
 $("#quizQ").textContent=q.q;$("#quizFeedback").textContent="";
 $("#quizOpts").innerHTML=q.o.map((o,i)=>`<button data-opt="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join("");
 $$("#quizOpts button").forEach(b=>b.onclick=()=>{
   const ok=Number(b.dataset.opt)===q.a;
   b.classList.add(ok?"correct":"wrong");
   if(ok)$$("#quizOpts button")[q.a].classList.add("correct");
   $("#quizFeedback").textContent=ok?q.why:"Not quite — try again. Hint: re-read In Plain Words above.";
 });
}
document.addEventListener("click",async e=>{
 const b=e.target.closest(".copy");if(!b)return;
 try{await navigator.clipboard.writeText(b.dataset.copy)}catch{const t=document.createElement("textarea");t.value=b.dataset.copy;document.body.append(t);t.select();document.execCommand("copy");t.remove()}
 b.textContent="Copied!";setTimeout(()=>b.textContent="Copy",1600);
});
$("#nextBtn").onclick=()=>go(current===7?0:current+1);
$("#prevBtn").onclick=()=>go(current-1);
function setPlay(on){
 clearInterval(timer);timer=null;
 $("#playBtn").textContent=on?"⏸ Pause":"▶ Autoplay";$("#playBtn").setAttribute("aria-pressed",on);
 if(on)timer=setInterval(()=>go(current===7?0:current+1),5000);
}
$("#playBtn").onclick=()=>setPlay(!timer);
function reset(){setPlay(false);done.clear();localStorage.removeItem("ssh-done");go(0);$("#tooltip").textContent="Learning reset. Start again from Step 1."}
$("#resetBtn").onclick=reset;

// Theme
const savedTheme=localStorage.getItem("ssh-theme")||"dark";
document.documentElement.dataset.theme=savedTheme;
$("#themeBtn").textContent=savedTheme==="dark"?"☀️":"🌙";
$("#themeBtn").onclick=()=>{const t=document.documentElement.dataset.theme==="dark"?"light":"dark";
 document.documentElement.dataset.theme=t;localStorage.setItem("ssh-theme",t);$("#themeBtn").textContent=t==="dark"?"☀️":"🌙"};

// Legend + tooltips
$$("[data-legend]").forEach(b=>b.onclick=()=>{
 const on=b.classList.toggle("on");
 $$("[data-legend]").forEach(x=>{if(x!==b)x.classList.remove("on")});
 $$(".mover").forEach(m=>{m.classList.toggle("hot",on&&m.dataset.kind===b.dataset.legend);
   m.classList.toggle("dim",on&&m.dataset.kind!==b.dataset.legend)});
 $("#tooltip").textContent=on?b.textContent+" — highlighted in the diagram.":"";
});
$$(".node").forEach(n=>{
 const show=()=>$("#tooltip").textContent=n.dataset.tip;
 n.addEventListener("mouseenter",show);n.addEventListener("focus",show);n.addEventListener("click",show);
 n.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();show()}});
});

// Simulator
const sims={
 "CMD":term("Windows CMD — Command Prompt",["C:\\Users\\Sakthi> cd Downloads","C:\\Users\\Sakthi\\Downloads> ssh -i \"key.pem\" ec2-user@PUBLIC-IP","Are you sure you want to continue connecting (yes/no/[fingerprint])? <span class='gold'>yes</span>","🛡️ Guard: IP allowed ✓   🔑 Key: verified ✓","<span class='gold'>[ec2-user@ip-172-31-0-10 ~]$</span> echo Connected","Connected"].join("\n")),
 "Git Bash":term("Git Bash",["$ chmod 400 key.pem","$ ssh -i \"key.pem\" ec2-user@PUBLIC-IP","🛡️ Guard: IP allowed ✓   🔑 Key: verified ✓","<span class='gold'>[ec2-user@ip-172-31-0-10 ~]$</span>"].join("\n")),
 "MobaXterm":term("MobaXterm Session",["Session → SSH","Remote host: PUBLIC-IP","Username: ec2-user","☑ Use private key: key.pem","🛡️ Guard: IP allowed ✓   🔑 Key: verified ✓","<span class='gold'>[ec2-user@ip-172-31-0-10 ~]$</span>"].join("\n")),
 "PuTTY":term("PuTTY + PuTTYgen",["PuTTYgen: Load key.pem → Save private key → key.ppk","PuTTY Host: ec2-user@PUBLIC-IP   Port: 22","Connection → SSH → Auth → key.ppk → Open","🛡️ Guard: IP allowed ✓   🔑 Key: verified ✓","<span class='gold'>[ec2-user@ip-172-31-0-10 ~]$</span>"].join("\n"))
};
function simulate(name){
 $$("[data-sim]").forEach(b=>b.classList.toggle("on",b.dataset.sim===name));
 $("#simTerminal").outerHTML=sims[name].replace('class="terminal"','class="terminal" id="simTerminal"');
 $("#clientLabel").textContent=name==="CMD"?"Windows CMD":name;
 $$(".client").forEach(c=>c.classList.toggle("active",c.dataset.client===name));
}
$$("[data-sim]").forEach(b=>b.onclick=()=>simulate(b.dataset.sim));
simulate("CMD");

// Shortcuts + dialog
$("#keysBtn").onclick=()=>$("#keysDialog").showModal();
$("#closeKeys").onclick=()=>$("#keysDialog").close();
document.addEventListener("keydown",e=>{
 if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
 if(e.key==="ArrowRight")go(current===7?0:current+1);
 else if(e.key==="ArrowLeft")go(current-1);
 else if(e.key===" "){e.preventDefault();setPlay(!timer)}
 else if(e.key.toLowerCase()==="r")reset();
 else if(e.key==="Escape"&&$("#keysDialog").open)$("#keysDialog").close();
});
go(Math.min(current,7));
