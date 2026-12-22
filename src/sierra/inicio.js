const AULA = window.SG_ED === 'aula' || /[?&]aula(=|&|$)/.test(location.search);
if (AULA) document.documentElement.classList.add('aula');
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