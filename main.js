
(function(){
function qs(s){return document.querySelector(s);}
let audio=null;
function setupAudio(){ if(audio) return; audio=new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_6b4a9f3c64.mp3'); audio.loop=true; audio.volume=0.9; const muted=localStorage.getItem('dr_muted')==='1'; audio.muted=muted; updateAudioIcon(); }
function startExperience(){ setupAudio(); audio.play().catch(()=>{}); const sb=qs('#start-btn'); if(sb) sb.style.display='none'; }
function toggleMute(){ if(!audio) setupAudio(); audio.muted=!audio.muted; localStorage.setItem('dr_muted', audio.muted ? '1' : '0'); updateAudioIcon(); }
function updateAudioIcon(){ const el=qs('#audio-toggle'); if(!el) return; el.textContent=(audio&&audio.muted)?'🔇':'🔊'; }
document.addEventListener('click', function(e){ if(e.target && e.target.id==='audio-toggle') toggleMute(); if(e.target && e.target.id==='start-btn') startExperience(); });

// transition helper
function showTransitionAndRedirect(title, target){
  const overlay = document.getElementById('transition-overlay');
  if(!overlay) { window.location.href = target; return; }
  document.getElementById('transition-title').textContent = title;
  overlay.classList.add('show');
  // after 1400ms slide to page
  setTimeout(()=>{ window.location.href = target; }, 1400);
}

// login form
const loginForm = qs('#login-form');
if(loginForm){
  loginForm.addEventListener('submit', e=>{
    e.preventDefault();
    const u = loginForm.username.value.trim();
    const p = loginForm.password.value;
    if(!u || !p){ alert('Enter username and password'); return; }
    if(u.toLowerCase()==='admin' && p==='admin123'){
      localStorage.setItem('activeUser', JSON.stringify({username:'admin', role:'admin'}));
      showTransitionAndRedirect('Entering DarkRevenge Land...', 'dashboard.html');
      return;
    }
    const users = JSON.parse(localStorage.getItem('users')||'[]');
    const found = users.find(x=> x.username.toLowerCase()===u.toLowerCase() && x.password===p);
    if(found){
      localStorage.setItem('activeUser', JSON.stringify(found));
      showTransitionAndRedirect('Entering DarkRevenge Land...', 'dashboard.html');
    } else {
      alert('Invalid credentials');
    }
  });
}

// register form
const registerForm = qs('#register-form');
if(registerForm){
  registerForm.addEventListener('submit', e=>{
    e.preventDefault();
    const u = registerForm.username.value.trim();
    const p = registerForm.password.value;
    if(!u||!p){ alert('Enter fields'); return; }
    let users = JSON.parse(localStorage.getItem('users')||'[]');
    if(users.find(x=>x.username.toLowerCase()===u.toLowerCase())){ alert('Username exists'); return; }
    users.push({username:u, password:p, role:'user'});
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registered! Redirecting to login...');
    setTimeout(()=> location='login.html', 700);
  });
}

window.showTab = function(name){
  document.querySelectorAll('.tab-panel').forEach(p=>p.style.display='none');
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  const panel = document.getElementById('tab-'+name);
  if(panel) panel.style.display='block';
  const btn = document.getElementById('tabbtn-'+name);
  if(btn) btn.classList.add('active');
}

document.addEventListener('DOMContentLoaded', function(){
  const active = JSON.parse(localStorage.getItem('activeUser')||'null');
  if(active){
    const uname = document.getElementById('dash-username'); if(uname) uname.textContent = active.username;
    const urole = document.getElementById('dash-role'); if(urole) urole.textContent = active.role;
    const adminBtn = document.getElementById('tabbtn-admin');
    if(active.role !== 'admin' && adminBtn) adminBtn.style.display='none';
    if(document.getElementById('tab-dashboard')) showTab('dashboard');
    // populate admin users table
    const tbody = document.getElementById('users-tbody');
    if(tbody){
      const users = JSON.parse(localStorage.getItem('users')||'[]');
      tbody.innerHTML='';
      if(users.length===0){ tbody.innerHTML = '<tr><td colspan="3">No users registered</td></tr>'; }
      else{ users.forEach(u=>{ const tr=document.createElement('tr'); tr.innerHTML = '<td>'+u.username+'</td><td>'+u.role+'</td><td><button class="del-user" data-user="'+u.username+'">Delete</button></td>'; tbody.appendChild(tr); }); }
    }
  } else {
    // if this is dashboard page, redirect to login
    if(document.getElementById('dashboard-root')) location='login.html';
  }

  document.addEventListener('click', function(ev){
    if(ev.target && ev.target.classList && ev.target.classList.contains('del-user')){
      const user = ev.target.getAttribute('data-user');
      let users = JSON.parse(localStorage.getItem('users')||'[]');
      users = users.filter(x=> x.username !== user);
      localStorage.setItem('users', JSON.stringify(users));
      // refresh table
      const tbody = document.getElementById('users-tbody');
      if(tbody){
        tbody.innerHTML='';
        const us = JSON.parse(localStorage.getItem('users')||'[]');
        if(us.length===0){ tbody.innerHTML = '<tr><td colspan="3">No users registered</td></tr>'; }
        else{ us.forEach(u=>{ const tr=document.createElement('tr'); tr.innerHTML = '<td>'+u.username+'</td><td>'+u.role+'</td><td><button class="del-user" data-user="'+u.username+'">Delete</button></td>'; tbody.appendChild(tr); }); }
      }
      alert('Deleted user: '+user);
    }
  });

  // update settings panel info when storage changes
  window.addEventListener('storage', function(){ const active = JSON.parse(localStorage.getItem('activeUser')||'null'); if(active){ const su=document.getElementById('settings-username'); const sr=document.getElementById('settings-role'); if(su) su.textContent=active.username; if(sr) sr.textContent=active.role; } });
});
})();