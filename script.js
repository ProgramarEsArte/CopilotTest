// Obtener referencias
const form = document.getElementById('nameForm');
const input = document.getElementById('nameInput');
const greeting = document.getElementById('greeting');
const clearBtn = document.getElementById('clearBtn');

function escapeHtml(str){
  // Evita inyección de HTML simple al mostrar el nombre
  return String(str).replace(/[&<>"'`]/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','`':'&#96;'})[s]);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const raw = input.value.trim();
  if(!raw){
    greeting.innerHTML = '<span style="color:#ef4444">Por favor ingresa tu nombre.</span>';
    greeting.classList.remove('show');
    return;
  }

  const safe = escapeHtml(raw);
  greeting.innerHTML = `¡Hola, <span class="name">${safe}</span>! Bienvenido/a.`;
  // pequeña animación (activar clase)
  void greeting.offsetWidth;
  greeting.classList.add('show');
});

clearBtn.addEventListener('click', () => {
  input.value = '';
  greeting.innerHTML = '';
  greeting.classList.remove('show');
  input.focus();
});

// Accesibilidad: enviar con Enter desde el input
input.addEventListener('keydown', (e) => {
  if(e.key === 'Enter'){
    e.preventDefault();
    form.dispatchEvent(new Event('submit', {cancelable:true}));
  }
});
