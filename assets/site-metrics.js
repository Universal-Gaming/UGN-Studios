/* Public page-visit counter; one shared key for Studios, all canonical pages. */
(() => {
  'use strict';
  if(location.protocol !== 'https:' || location.hostname !== 'studios.universalgaming.us') return;
  const badge=document.getElementById('studio-visitor-badge');
  const fallback=document.getElementById('studio-visitor-fallback');
  if(!badge || !fallback)return;
  badge.addEventListener('load',()=>{badge.hidden=false;fallback.hidden=true;});
  badge.addEventListener('error',()=>{badge.hidden=true;fallback.hidden=false;fallback.textContent='Unavailable';});
  badge.referrerPolicy='no-referrer';
  badge.src='https://hits.sh/studios.universalgaming.us.svg?view=total&style=flat-square&label=Total&color=493580&labelColor=10162a';
})();
