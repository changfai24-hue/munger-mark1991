// Charlie Munger × MARK1991 · ระบบสมาชิก (โฮสต์ TMG01 · สมาชิก TMG02–TMG1000 · แนบสลิปรายเดือน)
(function(){
const URL0='https://idnyqaexgwqtdwyuwuyl.supabase.co';
const KEY='sb_publishable_jHp5PGk_gF-aGcgyyqkDFw_LzgKSwTc';
const sb=window.supabase.createClient(URL0,KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
window.mgSb=sb;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const th=d=>d?new Date(d).toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'numeric'}):'–';
const toE164=p=>{p=String(p||'').replace(/[^0-9+]/g,'');if(p.startsWith('+'))return p;if(p.startsWith('0'))return '+66'+p.slice(1);return '+'+p};
let started=false,me=null;
const G=$('#gate');
const box=h=>{G.hidden=false;$('#gbox').innerHTML=h};
const msg=(t,bad)=>{const m=$('#gmsg');if(m){m.textContent=t||'';m.style.color=bad?'var(--red)':'var(--mut)'}};
const head='<div class="gh"><svg class="emh" viewBox="0 0 120 120" role="img" aria-label="โลโก้ Charlie Munger × MARK1991"><defs><path id="embg" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"/></defs><circle cx="60" cy="60" r="58" fill="#0e1116" stroke="#e9edf2" stroke-width="2"/><circle cx="60" cy="60" r="35" fill="none" stroke="#ffb400" stroke-width="1.5"/><text font-family="Figtree,sans-serif" font-weight="600" font-size="10.5" fill="#e9edf2"><textPath href="#embg" textLength="276" lengthAdjust="spacing">CHARLIE MUNGER × MARK1991 ·</textPath></text><g fill="none" stroke="#e9edf2" stroke-width="3.5" stroke-linecap="round"><circle cx="46" cy="58" r="10"/><circle cx="74" cy="58" r="10"/><path d="M56 56q4-5 8 0M36 55l-7-4M84 55l7-4"/></g><text x="60" y="86" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="800" font-size="11" letter-spacing="1" fill="#ffb400">CM</text></svg><div><h2>CHARLIE MUNGER <em>×</em> MARK1991</h2><p class="note">สำหรับสมาชิกเท่านั้น</p></div></div>';
const saveP=o=>{try{localStorage.setItem('mg_reg',JSON.stringify(o))}catch(e){}};
const loadP=()=>{try{return JSON.parse(localStorage.getItem('mg_reg')||'{}')}catch(e){return {}}};
const errTh=e=>{const m=(e&&e.message)||String(e);
  if(/rate limit|security purposes/i.test(m))return 'ขอรหัสถี่เกินไป รอสักครู่แล้วลองใหม่';
  if(/expired|invalid/i.test(m)&&/token|otp/i.test(m))return 'รหัส OTP ไม่ถูกต้องหรือหมดอายุ';
  if(/Signups not allowed|not found/i.test(m))return 'ยังไม่มีบัญชีนี้ กรุณาสมัครสมาชิก';
  if(/sending|smtp|email/i.test(m))return 'ส่งอีเมลไม่สำเร็จ ('+m+')';
  return m};

function viewAuth(tab){
  tab=tab||'login';const p=loadP();
  box(head+'<div class="gt" role="tablist"><button role="tab" aria-selected="'+(tab==='login')+'" data-tab="login">เข้าสู่ระบบ</button><button role="tab" aria-selected="'+(tab==='signup')+'" data-tab="signup">สมัครสมาชิก</button></div>'+
  (tab==='login'?
   '<form id="fLogin" class="gf"><label>อีเมลสมาชิก<input name="email" type="email" required autocomplete="email" value="'+esc(p.email||'')+'"></label><button class="gp">ส่งเลข OTP ไปที่อีเมล</button></form>'+'<details class="ga"><summary>เข้าสู่ระบบโฮสต์ (TMG01)</summary><form id="fHost" class="gf"><label>รหัสโฮสต์<input name="code" type="password" inputmode="numeric" required autocomplete="current-password"></label><button class="gp">เข้าหลังบ้านโฮสต์</button></form></details>':
   '<form id="fSign" class="gf"><label>ชื่อ-นามสกุลจริง<input name="name" required autocomplete="name" value="'+esc(p.name||'')+'"></label><label>อีเมล<input name="email" type="email" required autocomplete="email" value="'+esc(p.email||'')+'"></label><label>เบอร์มือถือ<input name="phone" type="tel" required inputmode="tel" placeholder="08xxxxxxxx" autocomplete="tel" value="'+esc(p.phone||'')+'"></label>'+
   '<button class="gp">ส่งเลข OTP ไปที่อีเมล</button><p class="note">ยืนยันด้วยเลข OTP ทางอีเมล → ล็อกอินได้ → แนบสลิปค่าบริการ → โฮสต์อนุมัติแล้วจึงใช้แอปได้</p></form>')+
  '<p id="gmsg" class="note" role="status"></p>');
  G.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>viewAuth(b.dataset.tab));
  const fl=$('#fLogin');if(fl)fl.onsubmit=async e=>{e.preventDefault();const email=fl.email.value.trim();saveP(Object.assign(loadP(),{email,mode:'login'}));msg('กำลังส่งรหัส…');
    const {error}=await sb.auth.signInWithOtp({email,options:{shouldCreateUser:false,emailRedirectTo:location.origin+location.pathname}});
    if(error)return msg(errTh(error),true);viewOtp(email,'login')};
  const fh=$('#fHost');if(fh)fh.onsubmit=async e=>{e.preventDefault();msg('กำลังตรวจรหัส…');
    try{const r=await fetch(URL0+'/functions/v1/mg-host-login',{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY},body:JSON.stringify({code:fh.code.value})});const j=await r.json();
      if(!r.ok)return msg(j.error||'รหัสโฮสต์ไม่ถูกต้อง',true);
      const {error}=await sb.auth.setSession({access_token:j.access_token,refresh_token:j.refresh_token});if(error)return msg(error.message,true);await route()}catch(err){msg('เชื่อมต่อไม่ได้',true)}};
  const fs=$('#fSign');if(fs)fs.onsubmit=async e=>{e.preventDefault();
    const o={name:fs.name.value.trim(),email:fs.email.value.trim(),phone:fs.phone.value.trim(),mode:'signup'};
    if(!/^(\+?66|0)[0-9]{8,9}$/.test(o.phone.replace(/[^0-9+]/g,'')))return msg('เบอร์มือถือไม่ถูกต้อง',true);
    saveP(o);msg('กำลังส่งรหัส…');
    const {error}=await sb.auth.signInWithOtp({email:o.email,options:{shouldCreateUser:true,emailRedirectTo:location.origin+location.pathname,data:{full_name:o.name}}});
    if(error)return msg(errTh(error),true);viewOtp(o.email,'signup')};
}

function viewOtp(email,mode){
  box(head+'<h3>ขั้นที่ 1 · ยืนยันอีเมล</h3><p class="note">ส่งเลข OTP ไปที่ <b>'+esc(email)+'</b> แล้ว (ดูในกล่องจดหมายขยะด้วย)</p>'+
  '<form id="fOtp" class="gf"><label>เลข OTP จากอีเมล<input name="otp" inputmode="numeric" autocomplete="one-time-code" required maxlength="10"></label><button class="gp">ยืนยัน</button></form>'+
  '<button class="gl" id="gBack">← กลับ / แก้อีเมล</button><p id="gmsg" class="note" role="status"></p>');
  $('#gBack').onclick=()=>viewAuth(mode);
  $('#fOtp').onsubmit=async e=>{e.preventDefault();msg('กำลังตรวจ…');
    const {error}=await sb.auth.verifyOtp({email,token:e.target.otp.value.trim(),type:'email'});
    if(error)return msg(errTh(error),true);await route()};
}

function viewPhone(){
  const p=loadP();const ph=toE164(p.phone);
  box(head+'<h3>ขั้นที่ 2 · ยืนยันเบอร์มือถือ</h3><p class="note">ส่ง OTP ทาง SMS ไปที่ <b>'+esc(p.phone||'')+'</b></p>'+
  '<div class="gf"><button class="gp" id="gSms">ส่ง OTP ทาง SMS</button><form id="fPh" class="gf" hidden><label>รหัส OTP จาก SMS<input name="otp" inputmode="numeric" autocomplete="one-time-code" required maxlength="10"></label><button class="gp">ยืนยันเบอร์</button></form>'+
  '<button class="gl" id="gSkip">ข้ามไปก่อน (โฮสต์จะเห็นว่าเบอร์ยังไม่ยืนยัน)</button></div><p id="gmsg" class="note" role="status"></p>');
  $('#gSms').onclick=async()=>{msg('กำลังส่ง SMS…');const {error}=await sb.auth.updateUser({phone:ph});
    if(error)return msg('ยังส่ง SMS ไม่ได้: ระบบ SMS ยังไม่เปิดใช้ กด "ข้ามไปก่อน" ได้ ('+error.message+')',true);
    $('#fPh').hidden=false;msg('ส่ง SMS แล้ว')};
  $('#fPh').onsubmit=async e=>{e.preventDefault();const {error}=await sb.auth.verifyOtp({phone:ph,token:e.target.otp.value.trim(),type:'phone_change'});
    if(error)return msg(errTh(error),true);await register()};
  $('#gSkip').onclick=register;
}

async function register(){
  const p=loadP();
  if(!p.name||!p.phone)return viewProfile();
  const {data,error}=await sb.rpc('mg_register',{p_name:p.name,p_phone:p.phone,p_setup:null});
  if(error){msg(errTh(error),true);if(/โฮสต์/.test(error.message)){p.setup='';saveP(p)}return}
  saveP({email:p.email});await route();
}

function viewProfile(){
  const p=loadP();
  box(head+'<h3>กรอกข้อมูลสมาชิก</h3><form id="fPf" class="gf"><label>ชื่อ-นามสกุลจริง<input name="name" required value="'+esc(p.name||'')+'"></label><label>เบอร์มือถือ<input name="phone" type="tel" required value="'+esc(p.phone||'')+'"></label><button class="gp">ถัดไป</button></form><button class="gl" data-out>ออกจากระบบ</button><p id="gmsg" class="note" role="status"></p>');
  $('#fPf').onsubmit=e=>{e.preventDefault();const f=e.target;saveP(Object.assign(p,{name:f.name.value.trim(),phone:f.phone.value.trim()}));viewPhone()};
}

function payBox(){
  return '<div class="gpay"><b>ค่าบริการ '+esc(me.fee)+' บาท/เดือน</b><div class="note" style="white-space:pre-line">'+(me.bank?esc(me.bank):'โฮสต์ยังไม่ได้ตั้งบัญชีรับเงิน กรุณาติดต่อโฮสต์')+'</div></div>'+
  (me.pending_slip?'<p class="gok">ส่งสลิปแล้ว · รอโฮสต์ตรวจยอดและเปิดใช้งาน</p>':
  '<form id="fSlip" class="gf"><label>ยอดที่โอน (บาท)<input name="amt" type="number" inputmode="decimal" required value="'+esc(me.fee)+'"></label><label>แนบสลิป (รูป)<input name="file" type="file" accept="image/*" required></label><button class="gp">ส่งสลิป</button></form>');
}

function viewMember(){
  const m=me.member,exp=m.paid_until&&new Date(m.paid_until)<new Date();
  let h=head+'<p class="gid">'+esc(m.full_name)+(m.code?' · <b>'+esc(m.code)+'</b>':'')+'<br><span class="note">'+esc(m.email)+' · '+esc(m.phone)+(me.phone_verified?' ✓':' (เบอร์ยังไม่ยืนยัน)')+'</span></p>';
  if(m.status==='pending')h+='<p class="gok">สมัครเรียบร้อย · แนบสลิปค่าบริการ แล้วรอโฮสต์อนุมัติ</p>'+payBox();
  else if(m.status==='rejected')h+='<p class="gbad">โฮสต์ยังไม่อนุมัติการสมัคร'+(m.note?': '+esc(m.note):'')+'</p>';
  else h+=(exp?'<p class="gbad">สมาชิกหมดอายุ '+th(m.paid_until)+' · แนบสลิปเพื่อต่ออายุ</p>':'<p class="gok">แนบสลิปเพื่อเปิดใช้แอป</p>')+payBox();
  h+='<button class="gl" id="gRe">รีเฟรชสถานะ</button><button class="gl" data-out>ออกจากระบบ</button><p id="gmsg" class="note" role="status"></p>';
  box(h);
  $('#gRe').onclick=route;
  const fs=$('#fSlip');if(fs)fs.onsubmit=async e=>{e.preventDefault();const file=fs.file.files[0];if(!file)return;
    if(file.size>5e6)return msg('ไฟล์ใหญ่เกิน 5 MB',true);msg('กำลังอัปโหลด…');
    const {data:{user}}=await sb.auth.getUser();const ext=(file.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'');
    const path=user.id+'/'+Date.now()+'.'+ext;
    const up=await sb.storage.from('mg-slips').upload(path,file,{contentType:file.type||'image/jpeg'});
    if(up.error)return msg(up.error.message,true);
    const {error}=await sb.rpc('mg_submit_slip',{p_path:path,p_amount:Number(fs.amt.value)});
    if(error)return msg(errTh(error),true);await route()};
}

async function route(){armBack();
  const {data:{session}}=await sb.auth.getSession();
  window.mgToken=session?session.access_token:null;
  if(!session){started=false;return viewAuth(loadP().mode||'login')}
  const {data,error}=await sb.rpc('mg_me');
  if(error){box(head+'<p class="gbad">'+esc(error.message)+'</p><button class="gl" data-out>ออกจากระบบ</button>');return}
  me=data;
  if(!me.member){const p=loadP();if(p.mode==='signup'&&p.name)return viewPhone();return viewProfile()}
  if(me.active){bar();armBack();if(!started){started=true;window.mgStart&&window.mgStart()}
    if(!trusted){box(head+'<p class="gid">สวัสดีครับ <b>'+esc(me.member.code||'')+'</b> '+esc(me.member.full_name)+'</p><button class="gp" id="gGo" style="min-height:56px;font-size:18px">เข้าสู่แอป</button><p class="note">แตะเพื่อเข้าใช้งาน ระบบจะถามยืนยันทุกครั้งก่อนออกจากแอปเมื่อกดปุ่มย้อนกลับ</p>');$('#gGo').onclick=()=>{act();G.hidden=true}}
    else G.hidden=true;return}
  viewMember();
}

function bar(){
  const m=me.member,b=$('#mbar');
  b.innerHTML='<span><b>'+esc(m.code||'')+'</b> '+esc(m.full_name)+(m.role==='host'?' · โฮสต์':' · ถึง '+th(m.paid_until))+'</span>'+(m.role==='host'?'<button id="gAdm">จัดการสมาชิก</button>':'')+'<button data-out>ออกจากระบบ</button>';
  b.hidden=false;const a=$('#gAdm');if(a)a.onclick=admin;
}

async function admin(){
  const A=$('#adm');A.hidden=false;
  const draw=async()=>{
    const {data,error}=await sb.rpc('mg_admin_list');
    if(error){$('#admb').innerHTML='<p class="gbad">'+esc(error.message)+'</p>';return}
    const st={pending:'สมัครใหม่',approved:'รอชำระ',active:'ใช้งาน',rejected:'ไม่อนุมัติ'};
    const waitA=data.filter(x=>x.status==='pending'&&!x.slip).length,waitS=data.filter(x=>x.slip).length;
    $('#admb').innerHTML='<div class="shh"><h2 id="admt">จัดการสมาชิก</h2><button class="x" data-acl aria-label="ปิด">✕</button></div>'+
    '<p class="note">สมาชิก '+data.length+' คน · สลิปรออนุมัติ '+waitS+' · สมัครแต่ยังไม่แนบสลิป '+waitA+'</p>'+
    '<details class="ga"><summary>ตั้งค่าบัญชีรับเงิน / ค่าบริการ</summary><form id="fSet" class="gf"><label>ค่าบริการ (บาท/เดือน)<input name="fee" type="number" value="'+esc(me.fee)+'"></label><label>บัญชีรับเงิน (ธนาคาร เลขบัญชี ชื่อบัญชี)<textarea name="bank" rows="3">'+esc(me.bank||'')+'</textarea></label><button class="gp">บันทึก</button></form><form id="fCode" class="gf"><label>เปลี่ยนรหัสโฮสต์ (อย่างน้อย 8 ตัว)<input name="code" type="password" minlength="8" required autocomplete="new-password"></label><button class="gp">เปลี่ยนรหัสโฮสต์</button></form></details>'+
    data.map(x=>'<div class="gm"><div><b>'+esc(x.code||'—')+'</b> '+esc(x.full_name)+(x.role==='host'?' · โฮสต์':'')+'<div class="note">'+esc(x.email)+' · '+esc(x.phone)+(x.phone_verified?' ✓':' (เบอร์ยังไม่ยืนยัน)')+'<br>'+esc(st[x.status]||x.status)+(x.paid_until?' · ถึง '+th(x.paid_until):'')+' · สมัคร '+th(x.created_at)+'</div></div>'+
      (x.role!=='host'&&x.status!=='rejected'&&!x.slip&&x.status!=='active'?'<div class="ga2"><span class="note">ยังไม่แนบสลิป</span><button data-rj="'+x.user_id+'">ไม่อนุมัติ</button></div>':'')+
      (x.slip?'<div class="gsl"><span>สลิป '+esc(x.slip.amount)+' บาท · '+th(x.slip.created_at)+'</span><button data-sv="'+esc(x.slip.slip_path)+'">ดูสลิป</button><button class="gp" data-pc="'+x.slip.id+'">ยอดถูกต้อง · อนุมัติ เปิดใช้ 1 เดือน</button><button data-px="'+x.slip.id+'">ยอดไม่ถูก</button></div>':'')+'</div>').join('');
    $('#fSet').onsubmit=async e=>{e.preventDefault();const f=e.target;const {error}=await sb.rpc('mg_set_settings',{p_bank:f.bank.value.trim(),p_fee:Number(f.fee.value)||null});if(error)return alertish(error.message);me.fee=Number(f.fee.value)||me.fee;me.bank=f.bank.value.trim();draw()};
    $('#fCode').onsubmit=async e=>{e.preventDefault();const {error}=await sb.auth.updateUser({password:e.target.code.value});if(error)return alertish(error.message);e.target.reset();const p=document.createElement('p');p.className='gok';p.textContent='เปลี่ยนรหัสโฮสต์แล้ว';$('#admb').prepend(p)};
  };
  const alertish=t=>{const p=document.createElement('p');p.className='gbad';p.textContent=t;$('#admb').prepend(p)};
  $('#admb').onclick=async e=>{const t=e.target;
    if(t.closest('[data-acl]')){A.hidden=true;return}
    if(t.dataset.ap||t.dataset.rj){const ok=!!t.dataset.ap;const note=ok?null:(prompt('เหตุผล (ไม่บังคับ)')||null);const {error}=await sb.rpc('mg_approve',{p_user:t.dataset.ap||t.dataset.rj,p_ok:ok,p_note:note});if(error)return alertish(error.message);draw()}
    if(t.dataset.sv){const {data,error}=await sb.storage.from('mg-slips').createSignedUrl(t.dataset.sv,600);if(error)return alertish(error.message);const im=document.createElement('a');im.href=data.signedUrl;im.target='_blank';im.rel='noopener';im.innerHTML='<img src="'+esc(data.signedUrl)+'" alt="สลิป" style="max-width:100%;max-height:60vh;border-radius:10px;display:block">';t.closest('.gsl').append(im);t.remove()}
    if(t.dataset.pc||t.dataset.px){const ok=!!t.dataset.pc;const note=ok?null:(prompt('เหตุผล เช่น ยอดไม่ครบ')||null);const {error}=await sb.rpc('mg_confirm_payment',{p_id:Number(t.dataset.pc||t.dataset.px),p_ok:ok,p_note:note});if(error)return alertish(error.message);draw()}
  };
  $('#admb').innerHTML='<p class="note">กำลังโหลด…</p>';draw();
}

function ask(t,cb,yl,nl){let d=document.getElementById('gask');if(!d){d=document.createElement('div');d.id='gask';d.className='ov';d.style.zIndex='40';document.body.append(d)}
  d.innerHTML='<div class="sh" role="alertdialog" aria-modal="true" aria-labelledby="gaskt" style="max-width:400px"><h2 id="gaskt" style="font-size:20px">'+esc(t)+'</h2><div class="ga2" style="justify-content:flex-end"><button id="gaskN" class="gp">'+esc(nl||'ไม่ยืนยัน · อยู่ต่อ')+'</button><button id="gaskY" style="background:var(--red);color:#fff">'+esc(yl||'ยืนยัน · ออก')+'</button></div></div>';
  d.hidden=false;document.getElementById('gaskN').focus();
  document.getElementById('gaskN').onclick=()=>{d.hidden=true;cb(false)};document.getElementById('gaskY').onclick=()=>{d.hidden=true;cb(true)};
  d.onclick=e=>{if(e.target===d){d.hidden=true;cb(false)}}}
window.mgAsk=ask;
document.addEventListener('click',e=>{const a=e.target.closest('a[target="_blank"]');if(!a||e.target.closest('#gask'))return;e.preventDefault();e.stopPropagation();
  ask('ต้องการออกไปเปิดเว็บ '+(a.textContent||'ภายนอก').trim()+' ไหม?',y=>{if(y)window.open(a.href,'_blank','noopener')},'ออกไปเปิดเว็บ','อยู่ในหน้านี้ต่อ')},true);
let leaving=false,armed=false;
document.addEventListener('click',e=>{if(e.target.closest('[data-out]'))ask('ยืนยันออกจากระบบ?',async y=>{if(y){leaving=true;await sb.auth.signOut();location.reload()}})});
const keep=()=>{if(!leaving&&!(history.state&&history.state.mg))history.pushState({mg:1},'')};
const DBG=/debug/.test(location.search);let dbgBox=null;
function dbg(m){if(!DBG)return;if(!dbgBox){dbgBox=document.createElement('pre');dbgBox.style.cssText='position:fixed;left:4px;bottom:4px;z-index:99;max-width:96vw;max-height:40vh;overflow:auto;margin:0;padding:6px;font:11px monospace;background:#000c;color:#0f0;border-radius:6px;white-space:pre-wrap;pointer-events:none';document.body.append(dbgBox)}
  dbgBox.textContent=(new Date().toLocaleTimeString()+' '+m+' | len='+history.length+' st='+JSON.stringify(history.state)+' act='+(navigator.userActivation?navigator.userActivation.hasBeenActive:'?')+'\n'+dbgBox.textContent).slice(0,1500)}
if(window.navigation)navigation.addEventListener('navigate',e=>dbg('navigate '+e.navigationType+' same='+(e.destination&&e.destination.sameDocument)+' cancel='+e.cancelable));
addEventListener('pagehide',()=>dbg('pagehide'));
let trusted=false;const act=()=>{if(leaving||trusted)return;if(navigator.userActivation&&!navigator.userActivation.isActive)return;history.pushState({mg:2},'');trusted=true;dbg('push mg2')};
function armBack(){if(armed)return;armed=true;keep();if(navigator.userActivation&&navigator.userActivation.isActive)act();['click','pointerup','touchend','keydown'].forEach(t=>addEventListener(t,act,{capture:true,passive:true}));
  addEventListener('popstate',()=>{dbg('popstate');if(leaving){history.back();return}trusted=false;const g=document.getElementById('gask');if(g&&!g.hidden){g.hidden=true;keep();return}
    const ov=[...document.querySelectorAll('.ov')].find(o=>!o.hidden&&o.id!=='gask');if(ov){keep();ask('ต้องการออกจากหน้านี้ไหม?',y=>{if(y)ov.hidden=true},'ออกจากหน้านี้','อยู่ในหน้านี้ต่อ');return}
    ask('ออกจากเว็บแอปจริงไหม?',y=>{if(y){leaving=true;history.back()}else keep()})});
  addEventListener('beforeunload',e=>{if(!leaving&&window.mgToken){e.preventDefault();e.returnValue=''}})}
sb.auth.onAuthStateChange((ev,s)=>{window.mgToken=s?s.access_token:null;if(ev==='SIGNED_IN'&&G&&!G.hidden)route()});
route();
})();
