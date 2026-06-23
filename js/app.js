const menu = [
  { nombre: 'Bruschetta Clásica',     descripcion: 'Pan tostado con tomate y albahaca fresca',    precio: 4500,  categoria: 'Entrada'      },
  { nombre: 'Tabla de Quesos',         descripcion: 'Selección de quesos importados con mermelada', precio: 7800,  categoria: 'Entrada'      },
  { nombre: 'Lomo al Vino Tinto',      descripcion: 'Lomo de res en reducción de vino tinto',       precio: 15500, categoria: 'Plato Fuerte' },
  { nombre: 'Pasta Carbonara',         descripcion: 'Pasta con tocino, huevo y queso parmesano',    precio: 10200, categoria: 'Plato Fuerte' },
  { nombre: 'Salmón a la Plancha',     descripcion: 'Filete de salmón con vegetales al vapor',      precio: 13800, categoria: 'Plato Fuerte' },
  { nombre: 'Tiramisú',               descripcion: 'Postre italiano con café y mascarpone',          precio: 5200,  categoria: 'Postre'       },
  { nombre: 'Cheesecake de Maracuyá', descripcion: 'Cheesecake cremoso con coulis de maracuyá',    precio: 4800,  categoria: 'Postre'       },
];

const reservas = [];

//funcion para ver el menú
function renderMenu() {
  let contenedor = document.getElementById('contenedor-menu');

  contenedor.innerHTML = '';

  menu.forEach(function (plato) {
    crearCardPlato(plato);
  });
}

//funcion para buscar platillos por lo que a gente busque
function filtrarCategoria(categoria) {
let contenedor = document.getElementById('contenedor-menu');
  let botones = document.querySelectorAll('.boton-filtro');

  contenedor.innerHTML = '';

  botones.forEach(function (boton) {
    boton.classList.remove('activo');
  });

  if (categoria == 'Todos') {
    document.getElementById('btnTodos').classList.add('activo');

    menu.forEach(function (plato) {
      crearCardPlato(plato);
    });
  } else {
    if (categoria == 'Entrada') {
      document.getElementById('btnEntradas').classList.add('activo');
    } else if (categoria == 'Plato Fuerte') {
      document.getElementById('btnPlatos').classList.add('activo');
    } else if (categoria == 'Postre') {
      document.getElementById('btnPostres').classList.add('activo');
    }

    menu.forEach(function (plato) {
      if (plato.categoria == categoria) {
        crearCardPlato(plato);
      }
    });
  }

}

//funcion para crear una card para un platillo
function crearCardPlato(plato) {
  let contenedor = document.getElementById('contenedor-menu');

  let columna = document.createElement('div');
  columna.className = 'col-md-4 mb-4';

  let card = document.createElement('article');
  card.className = 'card-plato';

  let imagen = document.createElement('img');
  imagen.src = Imagen(plato.nombre);
  imagen.alt = plato.nombre;
  imagen.className = 'imagen-plato';

  let nombre = document.createElement('h3');
  nombre.innerText = plato.nombre;

  let descripcion = document.createElement('p');
  descripcion.innerText = plato.descripcion;

  let precio = document.createElement('p');
  precio.className = 'precio';
  precio.innerText = '₡' + plato.precio;

  let categoria = document.createElement('p');
  categoria.className = 'categoria';
  categoria.innerText = plato.categoria;

  card.appendChild(imagen);
  card.appendChild(nombre);
  card.appendChild(descripcion);
  card.appendChild(precio);
  card.appendChild(categoria);

  columna.appendChild(card);
  contenedor.appendChild(columna);
}


//func para validar formularios
function validarFormulario() {
let nombre = document.getElementById('nombre').value;
  let correo = document.getElementById('correo').value;
  let fecha = document.getElementById('fecha').value;
  let hora = document.getElementById('hora').value;
  let personas = document.getElementById('personas').value;

  let errorNombre = document.getElementById('error-nombre');
  let errorCorreo = document.getElementById('error-correo');
  let errorFecha = document.getElementById('error-fecha');
  let errorHora = document.getElementById('error-hora');
  let errorPersonas = document.getElementById('error-personas');

  let expresionNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;
  let expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let formularioValido = true;

  errorNombre.innerText = '';
  errorCorreo.innerText = '';
  errorFecha.innerText = '';
  errorHora.innerText = '';
  errorPersonas.innerText = '';

  if (nombre == '') {
    errorNombre.innerText = 'El nombre es obligatorio.';
    formularioValido = false;
  } else if (nombre.length < 5) {
    errorNombre.innerText = 'El nombre debe tener mínimo 5 caracteres.';
    formularioValido = false;
  } else if (!expresionNombre.test(nombre)) {
    errorNombre.innerText = 'El nombre solo puede tener letras y espacios.';
    formularioValido = false;
  }

  if (correo == '') {
    errorCorreo.innerText = 'El correo es obligatorio.';
    formularioValido = false;
  } else if (!expresionCorreo.test(correo)) {
    errorCorreo.innerText = 'El correo no tiene un formato válido.';
    formularioValido = false;
  }

  if (fecha == '') {
    errorFecha.innerText = 'La fecha es obligatoria.';
    formularioValido = false;
  } else {
    let fechaSeleccionada = new Date(fecha);
    let fechaActual = new Date();

    fechaActual.setHours(0, 0, 0, 0);

    if (fechaSeleccionada < fechaActual) {
      errorFecha.innerText = 'La fecha no puede ser pasada.';
      formularioValido = false;
    }
  }

  if (hora == '') {
    errorHora.innerText = 'Debe seleccionar una hora.';
    formularioValido = false;
  }

  if (personas == '') {
    errorPersonas.innerText = 'El número de personas es obligatorio.';
    formularioValido = false;
  } else if (personas < 1 || personas > 20) {
    errorPersonas.innerText = 'El número de personas debe estar entre 1 y 20.';
    formularioValido = false;
  }

  document.getElementById('btn-reservar').disabled = !formularioValido;

  return formularioValido;

}


// funcion para agregar reservas que guarda nombre, correo, fecha, hora y numero de personas en un arreglo y lo muestra en una tabla
function agregarReserva() {
let nombre = document.getElementById('nombre').value;
  let correo = document.getElementById('correo').value;
  let fecha = document.getElementById('fecha').value;
  let hora = document.getElementById('hora').value;
  let personas = document.getElementById('personas').value;

  let reserva = {
    nombre: nombre,
    correo: correo,
    fecha: fecha,
    hora: hora,
    personas: parseInt(personas)
  };

  reservas.push(reserva);

  let tabla = document.getElementById('tabla-reservas');

  let fila = document.createElement('tr');
  fila.className = 'fila-reserva';

  if (reserva.personas >= 6) {
    fila.classList.add('reserva-grande');
  }

  let celdaNombre = document.createElement('td');
  celdaNombre.innerText = reserva.nombre;

  let celdaCorreo = document.createElement('td');
  celdaCorreo.innerText = reserva.correo;

  let celdaFecha = document.createElement('td');
  celdaFecha.innerText = reserva.fecha;

  let celdaHora = document.createElement('td');
  celdaHora.innerText = reserva.hora;

  let celdaPersonas = document.createElement('td');
  celdaPersonas.innerText = reserva.personas;

  fila.appendChild(celdaNombre);
  fila.appendChild(celdaCorreo);
  fila.appendChild(celdaFecha);
  fila.appendChild(celdaHora);
  fila.appendChild(celdaPersonas);

  tabla.appendChild(fila);

  document.getElementById('mensaje-confirmacion').innerText = 'Reserva registrada correctamente.';

  document.getElementById('form-reserva').reset();
  document.getElementById('btn-reservar').disabled = true;

  actualizarResumen();
}




//funcion para actualizar reservas para eso usamos un arreglo y sumamos el total de reservas y total de personas.
function actualizarResumen() {
  let totalReservas = reservas.length;
  let totalPersonas = 0;
  let mayorReserva = 0;

  reservas.forEach(function (reserva) {
    totalPersonas = totalPersonas + reserva.personas;

    if (reserva.personas > mayorReserva) {
      mayorReserva = reserva.personas;
    }
  });

  let resumen = document.getElementById('resumen-reservas');

  resumen.innerHTML = '';

  let textoReservas = document.createElement('p');
  textoReservas.innerText = 'Total de reservas registradas: ' + totalReservas;

  let textoPersonas = document.createElement('p');
  textoPersonas.innerText = 'Total de personas esperadas: ' + totalPersonas;

  let textoMayor = document.createElement('p');
  textoMayor.innerText = 'Reserva con mayor número de personas: ' + mayorReserva;

  resumen.appendChild(textoReservas);
  resumen.appendChild(textoPersonas);
  resumen.appendChild(textoMayor);

}

// funcion para las fotos de los platos 
function Imagen(nombre) {
  if (nombre == 'Bruschetta Clásica') {
    return 'img/bruschetta.jpg';
  } else if (nombre == 'Tabla de Quesos') {
    return 'img/quesos.jpg';
  } else if (nombre == 'Lomo al Vino Tinto') {
    return 'img/lomo.jpg';
  } else if (nombre == 'Pasta Carbonara') {
    return 'img/pasta.jpg';
  } else if (nombre == 'Salmón a la Plancha') {
    return 'img/salmon.jpg';
  } else if (nombre == 'Tiramisú') {
    return 'img/tiramisu.jpg';
  } else if (nombre == 'Cheesecake de Maracuyá') {
    return 'img/cheesecake.jpg';
  } else {
    return 'img/bruschetta.jpg';
  }
}

document.addEventListener('DOMContentLoaded', function () {
  renderMenu();
 document.getElementById('btnTodos').addEventListener('click', function () {
    filtrarCategoria('Todos');
  });

  document.getElementById('btnEntradas').addEventListener('click', function () {
    filtrarCategoria('Entrada');
  });

  document.getElementById('btnPlatos').addEventListener('click', function () {
    filtrarCategoria('Plato Fuerte');
  });

  document.getElementById('btnPostres').addEventListener('click', function () {
    filtrarCategoria('Postre');
  });

  document.getElementById('nombre').addEventListener('input', validarFormulario);
  document.getElementById('correo').addEventListener('input', validarFormulario);
  document.getElementById('fecha').addEventListener('change', validarFormulario);
  document.getElementById('hora').addEventListener('change', validarFormulario);
  document.getElementById('personas').addEventListener('input', validarFormulario);

});


document.getElementById('form-reserva').addEventListener('submit', function (e) {
  e.preventDefault(); // Evitar recarga de página
if (validarFormulario()) {
      agregarReserva();
}
});
