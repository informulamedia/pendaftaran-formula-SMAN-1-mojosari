/* ============================================================
   FORMULA — Global Redirect Guard
   Taruh di <head> semua halaman selain maintenance.html & 404.html
   ============================================================ */
(function(){
  'use strict';
  // ====== KONFIGURASI — samakan dengan maintenance.html ======
  var MODE = 'closed';                                  // 'closed' | 'maintenance' | 'open'
  var OPEN_AT  = '2027-06-01T08:00:00+07:00';
  var CLOSE_AT = '2027-06-30T23:59:59+07:00';
  var MAINTENANCE = 'maintenance.html';
  // ==========================================================

  var here = location.pathname.split('/').pop() || 'index.html';
  // jangan guard halaman khusus
  if (here === MAINTENANCE || here === '404.html') return;

  var now = Date.now();
  var open = new Date(OPEN_AT).getTime();
  var close = new Date(CLOSE_AT).getTime();

  var shouldRedirect = false;
  if (MODE === 'maintenance') shouldRedirect = true;
  else if (MODE === 'closed' && now < open) shouldRedirect = true;
  else if (MODE === 'closed' && now >= close) shouldRedirect = true;
  else if (MODE === 'open' && (now < open || now >= close)) shouldRedirect = true;

  if (shouldRedirect) {
    // simpan halaman asal agar bisa kembali saat dibuka (opsional)
    try { sessionStorage.setItem('formula_from', location.href); } catch(e){}
    location.replace(MAINTENANCE);
  }
})();