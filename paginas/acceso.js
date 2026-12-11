let formulario = document.getElementById('form-login');

if (formulario === null) {
  formulario = document.getElementById('form-registro');
}

formulario.onsubmit = function(evento) {
  evento.preventDefault();
  window.location.href = 'index.html';
};
