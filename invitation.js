(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const page = $(".dinner"), paper = $(".paper"), canvas = $("#dinnerMotion"), photo = $(".poster");
  const qrSheet = $("#share"), full = $(".large");
  const link = invite.link;
  const wechat = /MicroMessenger/i.test(navigator.userAgent);
  const hits = [-Infinity,-Infinity,-Infinity];
  let render, time = 0, last = 0, openedAt = null, frame = 0, priorFocus;
  function step(now) {
    if (now-last >= 32) {
      time += Math.min(90,now-last)/1000;
      last = now;
      try {
        render(time,hits,openedAt === null ? 0 : Math.max(0,now-openedAt));
        paper.classList.remove("still");
      } catch (err) {
        canvas.hidden = true;
        paper.classList.add("still");
        render = null;
        return;
      }
    }
    frame = requestAnimationFrame(step);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (render && !document.hidden && qrSheet.hidden && full.hidden) frame = requestAnimationFrame(step);
  }
  document.addEventListener("visibilitychange",sync);
  function ready() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !canvas.getContext || typeof motion === "undefined") return;
    const size = Math.min(1024,Math.round(canvas.offsetWidth*(window.devicePixelRatio||1)/2)*2);
    if (!size) return;
    canvas.width = size;
    canvas.height = size*1.5;
    const c = canvas.getContext("2d");
    if (!c) return;
    c.scale(size/1024,size/1024);
    render = motion.createScene(c,photo,(w,h)=>{
      const layer=document.createElement("canvas");
      layer.width=w; layer.height=h; return layer;
    });
    sync();
  }
  function modal(el) {
    priorFocus=document.activeElement;
    el.hidden=false;
    el.querySelector(".close").focus();
    sync();
  }
  function close() {
    full.hidden=qrSheet.hidden=true;
    if(priorFocus)priorFocus.focus();
    sync();
  }
  function share() {
    if(!$(".card").src) $(".card").src=invite.postcard(photo);
    $(".note").textContent="";
    $("#url").hidden=true;
    if (wechat) {
      $(".tip").textContent="点微信右上角「···」发送给朋友，或长按上图转发。";
      $("#save").textContent="查看大图";
    }
    modal(qrSheet);
  }
  $("#save").onclick=()=>{
    if(wechat) {
      full.querySelector("img").src=$(".card").src;
      qrSheet.hidden=true;
      modal(full);
    } else {
      const a=document.createElement("a");
      a.download="元旦家宴.png";a.href=$(".card").src;a.click();
    }
  };
  $("#copy").onclick=async()=>{
    const field=$("#url");
    field.value=link;
    const note=$(".note");
    try {
      await navigator.clipboard.writeText(link);
      note.textContent="已复制，粘贴到微信就能发送。";
    } catch (e) {
      field.hidden=false;field.focus();field.select();field.setSelectionRange(0,link.length);
      let copied=false;
      try { copied=document.execCommand("copy"); } catch (e) {}
      note.textContent=copied?"链接已复制":"长按上方链接即可复制。";
    }
  };
  for(const el of [qrSheet,full]) el.onclick=e=>{
    if(e.target===el || e.target.closest(".close") || el===full) close();
  };
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&(!full.hidden||!qrSheet.hidden))close()});
  $(".open-target").onclick = () => {
    if (openedAt!==null) return;
    openedAt=performance.now();
    page.className="dinner opened";
    $(".open-target").remove();
    $(".info-slot").appendChild($("#message").content.cloneNode(true));

    if (invite.valid) {
      $("#date").textContent=invite.when;
      $("#place").textContent=invite.place;
      $(".send").onclick=share;
    } else {
      $(".details").innerHTML='<p style="font-size:16px;text-align:center">请通过亲友发来的完整链接查看时间和地点</p>';
    }
    if (render) {
      paper.appendChild($("#greetings").content.cloneNode(true));
      document.querySelectorAll(".cat-actions button").forEach((b,i)=>{
        b.onclick=e=>{e.stopPropagation();hits[i]=time;};
      });
    }
    paper.onclick=()=>{
      if (performance.now()-openedAt<1450) return;
      full.querySelector("img").src=photo.src;
      modal(full);
    };
  };
  if (photo.complete && photo.naturalWidth) ready();
  else photo.addEventListener("load",ready,{once:true});
})();
