//gestion du thème clair/sombre
const root = document.documentElement;
// Bouton de bascule du thème
const toggleBtn = document.querySelector('[data-theme-toggle]');
let currentTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
root.setAttribute('data-theme', currentTheme); //applique le theme au html
// fct qui verif que le btn exist et change son contenu dans html
function setToggleIcon() {
  if (!toggleBtn) return;
  toggleBtn.innerHTML = currentTheme === 'dark' ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
}
//appel de la fct pour afficher le bon icone au chargement
setToggleIcon();

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => { //ajoute un event click sur le btn
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark'; //change le theme
    root.setAttribute('data-theme', currentTheme); //applique le theme au html
    setToggleIcon(); //met à jour l'icône du bouton
  });
}

// animation d'apparition des éléments au scroll
const observer = new IntersectionObserver((entries) => { //observe les éléments avec la classe .reveal
  entries.forEach(entry => { //pour chaque élément observé
    if (entry.isIntersecting) entry.target.classList.add('visible'); //ajoute la classe .visible si l'élément est visible dans le viewport
  });
}, { threshold: 0.15 }); 

//observe tous les éléments avec la classe .reveal
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
const form = document.getElementById('contactForm'); //Recup le formulaire de contact
const formMessage = document.getElementById('formMessage'); // Recup l'élément pour afficher les messages de validation du formulaire
if (form) {
  const validators = {
    name: value => value.trim().length >= 2, // Au moins 2 caractères pour le nom
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message: value => value.trim().length >= 10
  };
  ['name','email','message'].forEach(id => {
    const input = document.getElementById(id);
    if (!input) return; // Si l'input n'existe pas, on ignore
    input.addEventListener('input', () => { 
      // Valide le champ en temps réel et met à jour les classes d'état
      input.classList.toggle('is-invalid', !validators[id](input.value));
      input.classList.toggle('is-valid', validators[id](input.value));
    });
  });

  // Gestion de la soumission du formulaire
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
    // Affiche un message d'erreur ou de succès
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
// Gestion de la modale de projet
const projectModal = document.getElementById('projectModal');
if (projectModal) {
  projectModal.addEventListener('show.bs.modal', (event) => {
    const button = event.relatedTarget;
    const title = button.getAttribute('data-title');
    const desc = button.getAttribute('data-desc');
    const stack = button.getAttribute('data-stack');
    const link = button.getAttribute('data-link');
    const image = button.getAttribute('data-image');
    // Met à jour le titre de la modale avec celui du projet
    projectModal.querySelector('.modal-title').textContent = title;
    projectModal.querySelector('.modal-body img').src = image;
    projectModal.querySelector('.modal-body img').alt = title;
    projectModal.querySelector('[data-project-desc]').textContent = desc;
    projectModal.querySelector('[data-project-stack]').textContent = stack;
    projectModal.querySelector('[data-project-link]').href = link || '#';
  });
}