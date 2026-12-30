const y=document.getElementById('y');
y.onchange=()=>{
  document.querySelectorAll('.price').forEach(p=>p.textContent='₹'+p.dataset.m*(y.checked?10:1));
  document.querySelectorAll('.per').forEach(p=>p.textContent=y.checked?'per year':'per month');
};
document.querySelectorAll('.card button').forEach(b=>b.onclick=()=>document.getElementById('msg').textContent=b.textContent.replace('Choose ','')+' plan selected (demo).');
