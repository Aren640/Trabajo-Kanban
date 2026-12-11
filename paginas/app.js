let proyectos = [];
let proyectoActual = 0;
let tarjetaArrastrada = null;
let tarjetaEditar = null;
let tarjetaBorrar = null;

mostrarProyectos();

document.getElementById('form-proyecto').onsubmit = function(evento) {
  evento.preventDefault();
  let nombre = document.getElementById('nombre-proyecto').value.trim();
  if (nombre === '') {
    return;
  }
  proyectos.push({nombre: nombre, tarjetas: []});
  document.getElementById('form-proyecto').reset();
  mostrarProyectos();
};

function mostrarProyectos() {
  let lista = document.getElementById('lista-proyectos');
  lista.innerHTML = '';
  if (proyectos.length === 0) {
    lista.textContent = 'Todavia no tienes proyectos.';
  }
  for (let i = 0; i < proyectos.length; i++) {
    let boton = document.createElement('button');
    boton.textContent = proyectos[i].nombre;
    boton.className = 'proyecto';
    boton.onclick = function() {
      proyectoActual = i;
      document.getElementById('proyectos').hidden = true;
      document.getElementById('tablero').hidden = false;
      mostrarTarjetas();
    };
    lista.appendChild(boton);
  }
}

document.getElementById('volver').onclick = function() {
  document.getElementById('tablero').hidden = true;
  document.getElementById('proyectos').hidden = false;
};

document.getElementById('form-tarjeta').onsubmit = function(evento) {
  evento.preventDefault();
  let titulo = document.getElementById('nombre-tarjeta').value.trim();
  if (titulo === '') {
    return;
  }
  proyectos[proyectoActual].tarjetas.push({titulo: titulo, columna: 0});
  document.getElementById('form-tarjeta').reset();
  mostrarTarjetas();
};

function mostrarTarjetas() {
  document.getElementById('form-editar').hidden = true;
  document.getElementById('confirmar-borrado').hidden = true;
  tarjetaEditar = null;
  tarjetaBorrar = null;
  document.getElementById('titulo-proyecto').textContent = proyectos[proyectoActual].nombre;
  for (let i = 0; i < 3; i++) {
    document.getElementById('columna-' + i).innerHTML = '';
  }
  let tarjetas = proyectos[proyectoActual].tarjetas;
  for (let i = 0; i < tarjetas.length; i++) {
    let tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta';
    let texto = document.createElement('p');
    texto.textContent = tarjetas[i].titulo;
    tarjeta.appendChild(texto);

    let editar = document.createElement('button');
    editar.textContent = 'Editar';
    editar.onclick = function() {
      tarjetaEditar = i;
      tarjetaBorrar = null;
      document.getElementById('titulo-editar').value = tarjetas[i].titulo;
      document.getElementById('form-editar').hidden = false;
      document.getElementById('confirmar-borrado').hidden = true;
      document.getElementById('titulo-editar').focus();
    };
    tarjeta.appendChild(editar);

    let borrar = document.createElement('button');
    borrar.textContent = 'Borrar';
    borrar.onclick = function() {
      tarjetaBorrar = i;
      tarjetaEditar = null;
      document.getElementById('confirmar-borrado').hidden = false;
      document.getElementById('form-editar').hidden = true;
    };
    tarjeta.appendChild(borrar);
    tarjeta.draggable = true;
    tarjeta.ondragstart = function(evento) {
      tarjetaArrastrada = i;
      evento.dataTransfer.setData('text/plain', String(i));
    };
    tarjeta.ondragend = function() {
      tarjetaArrastrada = null;
    };
    document.getElementById('columna-' + tarjetas[i].columna).appendChild(tarjeta);
  }
  for (let i = 0; i < 3; i++) {
    let columna = document.getElementById('columna-' + i);
    if (columna.children.length === 0) {
      columna.textContent = 'Sin tarjetas';
    }
  }
}

document.getElementById('form-editar').onsubmit = function(evento) {
  evento.preventDefault();
  let titulo = document.getElementById('titulo-editar').value.trim();
  if (titulo === '' || tarjetaEditar === null) {
    return;
  }
  proyectos[proyectoActual].tarjetas[tarjetaEditar].titulo = titulo;
  document.getElementById('form-editar').hidden = true;
  tarjetaEditar = null;
  mostrarTarjetas();
};

document.getElementById('cancelar-edicion').onclick = function() {
  document.getElementById('form-editar').hidden = true;
  tarjetaEditar = null;
};

document.getElementById('borrar-tarjeta').onclick = function() {
  if (tarjetaBorrar === null) {
    return;
  }
  proyectos[proyectoActual].tarjetas.splice(tarjetaBorrar, 1);
  document.getElementById('confirmar-borrado').hidden = true;
  tarjetaBorrar = null;
  mostrarTarjetas();
};

document.getElementById('cancelar-borrado').onclick = function() {
  document.getElementById('confirmar-borrado').hidden = true;
  tarjetaBorrar = null;
};

for (let i = 0; i < 3; i++) {
  let columna = document.getElementById('columna-' + i);
  columna.ondragover = function(evento) {
    evento.preventDefault();
  };
  columna.ondrop = function(evento) {
    evento.preventDefault();
    if (tarjetaArrastrada === null) {
      return;
    }
    proyectos[proyectoActual].tarjetas[tarjetaArrastrada].columna = i;
    tarjetaArrastrada = null;
    mostrarTarjetas();
  };
}
