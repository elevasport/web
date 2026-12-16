const site = new URLSearchParams(location.search).get('sede');
const form = new URL('https://portal.elevasport.pe/reservas');
if (/^[1-9]\d{0,14}$/.test(site ?? '')) form.searchParams.set('sede', site);
document.getElementById('open-reservation').href = form.href;
form.pathname = '/reservas/insertar';
document.getElementById('reservation').src = form.href;
