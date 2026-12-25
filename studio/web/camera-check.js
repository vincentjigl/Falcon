const $=id=>document.getElementById(id), video=document.querySelector('video');
let stream, seq=0;
function stop(){seq++;stream?.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null;$('camera').textContent='摄像头 · 已关闭';$('cam').disabled=false}
$('stop').onclick=stop;window.addEventListener('pagehide',stop);
const errors={NotAllowedError:'访问被拒绝，请查看网站权限',NotReadableError:'设备无法读取，请关闭占用设备的程序并检查隐私开关',NotFoundError:'未发现设备，请检查设备连接',AbortError:'设备启动中断，请重试'};
async function test(cam){
 if(cam)stop();const n=seq,id=cam?'camera':'microphone',btn=$(cam?'cam':'mic'),label=cam?'摄像头':'麦克风';
 const show=s=>$(id).textContent=label+' · '+s;btn.disabled=true;show('等待浏览器授权或设备启动…');
 try{
 const s=await navigator.mediaDevices.getUserMedia({video:cam,audio:!cam});const t=s.getTracks()[0];
 if(!cam){s.getTracks().forEach(x=>x.stop());show('成功打开并已释放 · '+t.label);return}
 if(n!==seq){s.getTracks().forEach(x=>x.stop());return}
 stream=s;video.srcObject=s;show('已打开，等待第一帧 · '+t.label);
 const update=()=>{if(seq===n)show(t.label+' · '+(t.readyState==='ended'?'设备已断开':t.muted?'视频流暂停':video.videoWidth?`${video.videoWidth} × ${video.videoHeight} · 已收到画面`:'等待视频帧'))};
 t.onmute=t.onunmute=t.onended=video.onresize=update;await video.play();update();
 }catch(e){if(cam){if(n!==seq)return;stop()}show((errors[e.name]||e.message)+' ('+e.name+')')}
 finally{if(!cam||n===seq)btn.disabled=false}
}
$('cam').onclick=()=>test(true);$('mic').onclick=()=>test(false);
for(const [id,label] of [['camera','摄像头'],['microphone','麦克风']])navigator.permissions?.query({name:id}).then(p=>{if($(id).textContent.endsWith('未测试'))$(id).textContent=label+' · '+({granted:'已授权',denied:'已阻止',prompt:'等待授权'})[p.state]}).catch(()=>{});
