function iniciarSesion() {
    const nombre = document.getElementById('nombre').value.trim();
    const tipo = document.getElementById('tipoDocumento').value;
    const numero = document.getElementById('numeroDocumento').value.trim();
    const habitacion = document.getElementById('habitacion').value.trim();
    const servicio = document.getElementById('servicio').value.trim();
  
    if (nombre && tipo && numero && habitacion && servicio) {
      document.getElementById('login-form').classList.add('hidden');
      document.getElementById('informacion').classList.remove('hidden');
  
      const registro = document.getElementById('registroPacientes');
      const tarjeta = document.createElement('div');
      tarjeta.className = 'card';
      tarjeta.innerHTML = `<strong>Nombre:</strong> ${nombre}<br>
      <strong>Tipo Documento:</strong> ${tipo}<br>
      <strong>Número:</strong> ${numero}<br>
      <strong>Habitación:</strong> ${habitacion}<br>
      <strong>Servicio:</strong> ${servicio}`;

      registro.appendChild(tarjeta);
    } else {
      alert('Por favor, complete todos los campos.');
    }
  }
  
  function eliminarPaciente(boton) {
    boton.parentElement.remove();
  }
  
  function cerrarSesion() {
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('informacion').classList.add('hidden');
  
    document.getElementById('nombre').value = "";
    document.getElementById('tipoDocumento').value = "";
    document.getElementById('numeroDocumento').value = "";
    document.getElementById('habitacion').value = "";
    document.getElementById('servicio').value = "";
  }

document.getElementById('numeroDocumento').addEventListener('input', function () {
  this.value = this.value.replace(/\D/g, '');
});

document.getElementById('habitacion').addEventListener('input', function () {
  this.value = this.value.replace(/\D/g, '');
});

document.getElementById('servicio').addEventListener('input', function () {
  this.value = this.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]/g, '');
});
 
const frases = [
  { texto: "Conocer todos los trámites administrativos", tipo: "Derecho" },
  { texto: "Mantener el buen orden y aseo en la institución", tipo: "Deber" },
  { texto: "Ser informado de todo lo relacionado con su atención", tipo: "Derecho" },
  { texto: "Cumplir las normas y actuar de buena fe", tipo: "Deber" },
  { texto: "Recibir atención que salvaguarde su dignidad", tipo: "Derecho" },
  { texto: "Seguir las recomendaciones médicas", tipo: "Deber" },
  { texto: "Aceptar o rechazar procedimientos dejando constancia escrita", tipo: "Derecho" },
  { texto: "No solicitar servicios con información engañosa", tipo: "Deber" }
];

let fraseActual = {};
let puntaje = 0;
let frasesRestantes = [];

function iniciarJuego() {
  document.getElementById('informacion').classList.add('hidden');
  document.getElementById('juego').classList.remove('hidden');
  puntaje = 0;
  document.getElementById('puntaje').textContent = "Puntaje: 0";
  siguienteFrase();
}

function siguienteFrase() {
  const aleatoria = frases[Math.floor(Math.random() * frases.length)];
  fraseActual = aleatoria;
  document.getElementById('fraseJuego').textContent = aleatoria.texto;
  document.getElementById('resultado').textContent = "";

  // Habilitar botones de respuesta
  document.querySelectorAll('#juego button.respuesta').forEach(btn => {
    btn.disabled = false;
  });
}

function responder(respuesta) {
  // Desactivar botones tras responder
  document.querySelectorAll('#juego button.respuesta').forEach(btn => {
    btn.disabled = true;
  });

  if (respuesta === fraseActual.tipo) {
    document.getElementById('resultado').textContent = "¡Correcto!";
    puntaje++;
  } else {
    document.getElementById('resultado').textContent = "Incorrecto. Era un " + fraseActual.tipo + ".";
  }

  document.getElementById('puntaje').textContent = "Puntaje: " + puntaje;
}

function cerrarJuego() {
  document.getElementById('juego').classList.add('hidden');
  document.getElementById('informacion').classList.remove('hidden');
}

