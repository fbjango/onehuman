(function(){
var d=document.createElement('div');
d.id='installCard';
d.style.cssText='display:none;position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:99999;align-items:center;justify-content:center;padding:20px';
d.innerHTML='<div style="width:100%;max-width:420px;background:#063d22;border:2px solid #d4af37;border-radius:26px;padding:26px 20px;text-align:center;color:#fff;box-shadow:0 0 30px rgba(212,175,55,.45)"><img src="icon-512.png?v=44" alt="ONE HUMAN" style="width:96px;height:96px;border-radius:50%;border:3px solid #d4af37"><h2 style="margin:16px 0 8px;font-size:26px">تثبيت ONE HUMAN</h2><p id="installCardText" style="margin:0 0 22px;line-height:1.9;color:#e8f5e9">ثبّت التطبيق على هاتفك ليفتح مباشرة من الشاشة الرئيسية</p><div style="display:flex;gap:12px"><button id="installNow" type="button" style="flex:1;padding:15px;border:0;border-radius:999px;background:linear-gradient(#f3d27a,#c99700);color:#063d22;font-size:18px;font-weight:800;cursor:pointer">⬇ تثبيت الآن</button><button id="installLater" type="button" style="flex:1;padding:15px;border:2px solid #d4af37;border-radius:999px;background:transparent;color:#f3d27a;font-size:18px;font-weight:700;cursor:pointer">ليس الآن</button></div></div>';
document.body.appendChild(d);
var t=document.getElementById('installCardText');
installBtn.onclick=function(){d.style.display='flex';};
document.getElementById('installLater').onclick=function(){d.style.display='none';};
d.onclick=function(e){if(e.target===d)d.style.display='none';};
document.getElementById('installNow').onclick=async function(){
if(deferredInstall){d.style.display='none';deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;}
else{t.innerHTML='من قائمة المتصفح اختر<br><b>تثبيت التطبيق</b> أو <b>إضافة إلى الشاشة الرئيسية</b>';}
};
})();
