// The site has two languages: Thai (with English medical terms) and English. BI('ไทย','English') gives the words of the language in use.
// Words drawn inside pictures are English in both languages.
// The site always opens in English. Thai is chosen in the language box and lasts until the page is loaded again, so the choice is not saved.
const Lang=(()=>{let en=true;
 const html=()=>{document.documentElement.lang=en?'en':'th';document.querySelectorAll('[data-th]').forEach(e=>e.setAttribute('aria-label',en?e.dataset.en:e.dataset.th))};
 return{get en(){return en},html,set(v){en=v==='en';html()}}})();
const BI=(t,e)=>Lang.en?e:t;
BI.l=(t,e)=>({toString:()=>Lang.en?e:t}); // read each time it is shown
Lang.html();
