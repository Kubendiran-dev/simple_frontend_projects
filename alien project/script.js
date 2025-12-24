
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}


const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    tabContents.forEach(c => c.classList.remove('active'));
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  });
});


window.addEventListener('scroll', () => {
  const elements = document.querySelectorAll('.team-card, .achievement');
  const scrollY = window.scrollY + window.innerHeight * 0.8;
  elements.forEach(el => {
    if(el.offsetTop < scrollY){
      el.style.transform = 'translateY(0)';
      el.style.opacity = '1';
      el.style.transition = '0.5s';
    }
  });
});


const form = document.querySelector('.contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Message sent! Thank you for contacting us.');
  form.reset();
});
