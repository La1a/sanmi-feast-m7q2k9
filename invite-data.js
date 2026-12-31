// The date, time and location travel in the invitation URL. Never interpret guest data as HTML.
const invite = (() => {
  const key = new URLSearchParams(location.search).get("i") || "";
  try {
    if (!/^[A-Za-z0-9_-]{17,256}$/.test(key)) throw Error();
    const bytes = Uint8Array.from(atob(key.replace(/-/g, "+").replace(/_/g, "/")), ch => ch.charCodeAt(0));
    const value = new TextDecoder("utf-8", {fatal:true}).decode(bytes);
    const match = /^(\d{4})(\d\d)(\d\d)([01]\d|2[0-3])([0-5]\d)(.{1,60})$/.exec(value);
    if (!match) throw Error();
    const [,year,month,day,hour,minute,raw] = match;
    const date = year+"-"+month+"-"+day;
    const dt = new Date(date+"T00:00:00Z");
    const place = raw.trim();
    if (dt.toISOString().slice(0,10) !== date || !place || /[\x00-\x1f]/.test(place)) throw Error();
    const label = year+"年"+Number(month)+"月"+Number(day)+"日（周"+"日一二三四五六"[dt.getUTCDay()]+"）";
    const clock = hour+":"+minute;
    const link = document.querySelector('meta[property="og:url"]').content+"?i="+key;
    function postcard(photo) {
      const qr=new QRCode(-1,0);
      qr.addData(link);
      qr.make();
      const w=800, h=1500, card=document.createElement("canvas");
      card.width=w; card.height=h;
      const c=card.getContext("2d");
      c.fillStyle="#a61914";
      c.fillRect(0,0,w,h);
      c.fillStyle="#ffe6a4";
      c.fillRect(20,20,760,1460);
      c.drawImage(photo,25,25,750,1125);
      c.fillStyle="#fff6d9";
      c.fillRect(25,1150,750,325);
      c.fillStyle="#8a1a11";
      const labelAt=(text,px,y)=>{c.font="bold "+px+"px PingFang SC, Microsoft YaHei, sans-serif";c.fillText(text,51,y,404)};
      labelAt(label,34,1224);
      labelAt((hour>=11 && hour<=13?"中午 ":"")+clock,51,1294);
      labelAt(place,40,1361);
      c.fillStyle="#a6401a";
      labelAt("长按识别二维码，拆开请柬",29,1430);
      const n=qr.getModuleCount(), cell=Math.floor(280/(n+8));
      const x=620-Math.floor(n*cell/2), y=1312-Math.floor(n*cell/2);
      c.fillStyle="#fff";
      c.fillRect(480,1172,280,280);
      c.fillStyle="#371310";
      for(let r=0;r<n;r++) for(let col=0;col<n;col++) if(qr.isDark(r,col)) c.fillRect(x+col*cell,y+r*cell,cell,cell);
      return card.toDataURL("image/png");
    }
    return {valid:true,when:label+" "+clock,place,link,postcard};
  } catch (e) { return {valid:false}; }
})();
