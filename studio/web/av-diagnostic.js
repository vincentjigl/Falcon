// Keep exact submitted windows locally, including padded frames and the timestamps used for selection.
const opt = document.getElementById('avOpt');
const btn = document.getElementById('avExport');
const info = document.getElementById('avInfo');
let parts=[], bytes=0, enabled=false, capped=false;
function show(){
  info.textContent=parts.length ? `${parts.length} 个窗口 · ${(bytes/1048576).toFixed(1)} MB${capped?' · 已达上限，仅保留前段':''}` : '本机暂存，最多 60 秒或 64 MB，下一次分离前请导出';
}
export function beginAV(){
  parts=[];bytes=0;capped=false;enabled=opt.checked;opt.disabled=true;btn.disabled=true;show();
}
export function addAV(request,meta){
  if(!enabled||capped)return;
  const blob=new Blob([JSON.stringify({request,...meta}),'\n']);
  if(parts.length>=120||bytes+blob.size>64*1024*1024){capped=true;show();return}
  parts.push(blob);bytes+=blob.size;show();
}
export function finishAV(){opt.disabled=false;btn.disabled=!parts.length;enabled=false;show()}
btn.onclick=()=>{
  const url=URL.createObjectURL(new Blob(parts,{type:'application/x-ndjson'}));
  const a=document.createElement('a');a.href=url;a.download=`falcon-av-${Date.now()}.jsonl`;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
};
