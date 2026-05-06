const root = document.documentElement;
const toggleBtn = document.querySelector('[data-theme-toggle]');
let currentTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
root.setAttribute('data-theme', currentTheme);
function setToggleIcon() {
  if (!toggleBtn) return;
  toggleBtn.innerHTML = currentTheme === 'dark' ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
}
setToggleIcon();
if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', currentTheme);
    setToggleIcon();
  });
}
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
if (form) {
  const validators = {
    name: value => value.trim().length >= 2,
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message: value => value.trim().length >= 10
  };
  ['name','email','message'].forEach(id => {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener('input', () => {
      input.classList.toggle('is-invalid', !validators[id](input.value));
      input.classList.toggle('is-valid', validators[id](input.value));
    });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const valid = validators.name(name.value) && validators.email(email.value) && validators.message(message.value);
    [name,email,message].forEach(input => {
      const key = input.id;
      input.classList.toggle('is-invalid', !validators[key](input.value));
      input.classList.toggle('is-valid', validators[key](input.value));
    });
    if (!valid) {
      formMessage.className = 'alert alert-danger mt-3';
      formMessage.textContent = 'Merci de vérifier les champs du formulaire avant l’envoi.';
      formMessage.classList.remove('d-none');
      return;
    }
    formMessage.className = 'alert alert-success mt-3';
    formMessage.textContent = 'Message validé avec succès. Ton formulaire est prêt pour une soutenance ou un envoi AJAX.';
    formMessage.classList.remove('d-none');
    form.reset();
    document.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));
  });
}
const projectModal = document.getElementById('projectModal');
if (projectModal) {
  projectModal.addEventListener('show.bs.modal', event => {
    const button = event.relatedTarget;
    const title = button.getAttribute('data-title');
    const desc = button.getAttribute('data-desc');
    const stack = button.getAttribute('data-stack');
    const link = button.getAttribute('data-link');
    const image = button.getAttribute('data-image');
    projectModal.querySelector('.modal-title').textContent = title;
    projectModal.querySelector('.modal-body img').src = image;
    projectModal.querySelector('.modal-body img').alt = title;
    projectModal.querySelector('[data-project-desc]').textContent = desc;
    projectModal.querySelector('[data-project-stack]').textContent = stack;
    projectModal.querySelector('[data-project-link]').href = link || '#';
  });
}
