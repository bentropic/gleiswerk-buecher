// Herkunft der Besucher (TikTok, Instagram …) für GoatCounter bestimmen.
// Reihenfolge: Link-Parameter utm_source, Instagram-/TikTok-App, verweisende Seite.
// Muss vor count.js geladen werden. Es wird nichts im Browser gespeichert.
(function(){
 var namen={tiktok:'TikTok',tt:'TikTok',ig:'Instagram',instagram:'Instagram',fb:'Facebook',facebook:'Facebook'};
 function erkenne(){
  var q=new URLSearchParams(location.search),s=(q.get('utm_source')||'').trim();
  if(s)return namen[s.toLowerCase()]||s;
  var ua=navigator.userAgent||'';
  if(/tiktok|musical_ly|bytedance|trill_/i.test(ua))return 'TikTok';
  if(/instagram/i.test(ua))return 'Instagram';
  if(/FBAN|FBAV|FB_IAB/.test(ua))return 'Facebook';
  var h='';try{h=new URL(document.referrer).hostname}catch(e){}
  if(/(^|\.)tiktok\.com$/.test(h))return 'TikTok';
  if(/(^|\.)instagram\.com$/.test(h))return 'Instagram';
  if(/(^|\.)facebook\.com$/.test(h))return 'Facebook';
  return '';
 }
 var quelle=erkenne(),kurzlink=document.documentElement.dataset.ziel;
 // Kurzlink-Seiten (/shirt/, /tt/): mit Herkunft zur Hauptseite weiterleiten.
 if(kurzlink!==undefined){
  var d=document.documentElement.dataset,p=new URLSearchParams();
  quelle=quelle||d.quelle||'';
  if(quelle)p.set('utm_source',quelle);
  p.set('utm_campaign',d.kampagne);
  location.replace('../?'+p+kurzlink);
  return;
 }
 if(!quelle)return;
 // Seitenbesuch: GoatCounter liest utm_source aus der Adresse, daher dort den einheitlichen Namen setzen.
 var q=new URLSearchParams(location.search);
 q.set('utm_source',quelle);q.delete('fbclid');
 try{history.replaceState(null,'',location.pathname+'?'+q+location.hash)}catch(e){}
 // Klicks: GoatCounter wertet utm_source bei Ereignissen nicht aus, daher Herkunft am Button mitgeben.
 // Der Zusatz „Klick“ trennt in „Top referrers“ Amazon-Klicks von Seitenbesuchen.
 document.querySelectorAll('[data-goatcounter-click]').forEach(function(a){a.dataset.goatcounterReferrer=quelle+' Klick'});
})();
