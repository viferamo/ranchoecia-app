const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
if(navToggle){navToggle.addEventListener('click',()=>{const expanded=navToggle.getAttribute('aria-expanded')==='true';navToggle.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('show');});}
document.getElementById('year').textContent=new Date().getFullYear();
