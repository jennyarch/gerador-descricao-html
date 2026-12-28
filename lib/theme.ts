export const THEME_STORAGE_KEY = 'descrevo-theme'

// Executado antes da primeira pintura para evitar um clarão do tema errado.
// Sem escolha salva, acompanha o tema do sistema.
export const themeScript = `(function () {
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  function apply() {
    var saved = null;
    try { saved = localStorage.getItem('${THEME_STORAGE_KEY}'); } catch (e) {}
    document.documentElement.classList.toggle('dark', saved ? saved === 'dark' : media.matches);
  }
  apply();
  media.addEventListener('change', apply);
})()`
