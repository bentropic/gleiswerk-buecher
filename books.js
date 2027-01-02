// Amazon-Links zentral aus books.json übernehmen (nur gültige amazon.de/amzn.to/amzn.eu-Links).
fetch('books.json').then(r=>{if(!r.ok)throw new Error('Konfiguration nicht verfügbar');return r.json()}).then(books=>{
 const valid=u=>{try{const x=new URL(u);return x.protocol==='https:'&&['amazon.de','www.amazon.de','amzn.to','amzn.eu'].includes(x.hostname)}catch{return false}};
 document.querySelectorAll('a[data-book]').forEach(a=>{const u=books[a.dataset.book]?.amazonUrl;if(valid(u)){a.href=u;a.hidden=false;document.querySelector(`[data-soon="${a.dataset.book}"]`)?.remove();}});
}).catch(()=>{});
