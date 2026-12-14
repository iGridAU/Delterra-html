const form=document.querySelector('form'), selects=[...form.querySelectorAll('select')];
function filter(){
 const terms=form.querySelector('input').value.trim().toLowerCase().split(/\s+/);
 let n=0;
 for(const card of document.querySelectorAll('article')){
 const tags=card.dataset.fields.split('|');
 const haystack=(card.lastElementChild.textContent+' '+tags.join(' ')).toLowerCase();
 card.hidden=!terms.every(w=>haystack.includes(w))||selects.some((s,i)=>s.value&&s.value!==tags[i]);
 if(!card.hidden)n++;
 }
 form.querySelector('output').textContent=n?n+' publication'+(n===1?'':'s'):'No matching publications. Try a different search or clear filters.';
}
form.oninput=filter;
form.onreset=()=>setTimeout(filter,0);
form.onsubmit=e=>e.preventDefault();
