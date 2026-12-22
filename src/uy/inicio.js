const AULA = window.SG_ED === 'aula' || /[?&]aula(=|&|$)/.test(location.search);
if (AULA) document.documentElement.classList.add('aula');
const PRUEBA = !AULA && (window.SG_ED === 'prueba' || /[?&]prueba(=|&|$)/.test(location.search));
if (PRUEBA) document.documentElement.classList.add('prueba');
function colabKey() {
  try {
    return 'sg_colab:' + curKey();
  } catch (e) {
    return 'sg_colab';
  }
}
function COLAB() {
  if (AULA) return false;
  try {
    return localStorage.getItem(colabKey()) === '1';
  } catch (e) {
    return false;
  }
}