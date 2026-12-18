const site = new URLSearchParams(location.search).get('sede');
const form = new URL('https://portal.elevasport.pe/reservas/insertar');
if (/^[1-9]\d{0,14}$/.test(site ?? '')) form.searchParams.set('sede', site);
document.getElementById('open-reservation').href = form.href;
const frame = document.getElementById('reservation');
window.addEventListener('message', event => {
  if (event.origin !== form.origin || event.source !== frame.contentWindow || event.data?.type !== 'eleva-reservas-visible') return;
  document.getElementById('reservation-status').hidden = true;
  frame.hidden = false;
});
frame.src = form.href;
