// Ícones compartilhados
document.body.insertAdjacentHTML('afterbegin', `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-chat" viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></symbol>
  <symbol id="i-list" viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></symbol>
</svg>`);

const IS_PT = document.documentElement.lang.toLowerCase().startsWith('pt');
const TXT_COPIADO = IS_PT ? 'Pedido copiado' : 'Pedido copiado';
const TXT_ERRO_COPIA = IS_PT
  ? 'Não foi possível copiar. Pressione e segure o texto do resumo.'
  : 'No se pudo copiar. Mantén presionado el texto del resumen.';
const TXT_DATA_VAZIA = IS_PT ? 'A combinar' : 'Por coordinar';

let reloj;
function avisar(texto) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = texto;
  clearTimeout(reloj);
  reloj = setTimeout(() => toast.textContent = '', 3500);
}

// Respaldo para navegadores sem navigator.clipboard
function copiarConRespaldo(texto) {
  const anterior = document.activeElement;
  const area = document.createElement('textarea');
  area.value = texto;
  area.readOnly = true;
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.append(area);
  area.select();
  let copiado = false;
  try {
    copiado = document.execCommand('copy');
  } catch {}
  area.remove();
  anterior?.focus();
  return copiado;
}

async function copiar(texto, exito = TXT_COPIADO) {
  try {
    await navigator.clipboard.writeText(texto);
    avisar(exito);
  } catch {
    avisar(copiarConRespaldo(texto) ? exito : TXT_ERRO_COPIA);
  }
}

const fechaTexto = (valor, vacio = TXT_DATA_VAZIA) =>
  valor ? valor.split('-').reverse().join('/') : vacio;

const hoyLocal = new Date();
hoyLocal.setMinutes(hoyLocal.getMinutes() - hoyLocal.getTimezoneOffset());
document.querySelectorAll('input[type=date]')
  .forEach(i => i.min = hoyLocal.toISOString().slice(0, 10));

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entradas => entradas.forEach(x => {
    if (x.isIntersecting) {
      x.target.classList.add('in');
      io.unobserve(x.target);
    }
  }));
  document.querySelectorAll('main section').forEach(s => {
    s.classList.add('rv');
    io.observe(s);
  });
}
