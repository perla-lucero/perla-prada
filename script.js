// Simulación de registro de pacientes
document.getElementById('formRegistro').addEventListener('submit', function(e) {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value;
  const dni = document.getElementById('dni').value;
  const edad = document.getElementById('edad').value;
  const motivo = document.getElementById('motivo').value;

  document.getElementById('mensajeRegistro').textContent =
    'Paciente ${nombre} de $ {edad} años fue registrado con motivo: ${motivo}.' ;
  
  this.reset();
});

// Simulación de agendar cita
document.getElementById('formCita').addEventListener('submit', function(e) {
  e.preventDefault();
  const nombre = document.getElementById('nombreCita').value;
  const psicologo = document.getElementById('psicologo').value;
  const fecha = document.getElementById('fecha').value;
  const hora = document.getElementById('hora').value;

  document.getElementById('mensajeCita').textContent =
    'Cita agendada para ${nombre} con ${psicologo} el ${fecha} a las ${hora}.';
  
  this.reset();
});  