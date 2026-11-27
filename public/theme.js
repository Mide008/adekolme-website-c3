(function(){var d=document.documentElement,t;try{t=localStorage.getItem('t')}catch(e){}
if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.dataset.theme=t;d.classList.add('js')})();
