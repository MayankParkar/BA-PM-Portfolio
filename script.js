'use strict';
const menu=document.querySelector('.menu'), nav=document.querySelector('#navlinks');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
const filters=[...document.querySelectorAll('.filter')], projects=[...document.querySelectorAll('.project')];
filters.forEach(button=>button.addEventListener('click',()=>{const selected=button.dataset.filter;filters.forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});projects.forEach(p=>{p.hidden=selected!=='all'&&!p.dataset.category.split(' ').includes(selected);});}));