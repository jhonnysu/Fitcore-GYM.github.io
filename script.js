// script.js - shared JS for mobile menu, forms, schedule filtering & modals
document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  /* Membership form handling (client-side) */
  const membershipForm = document.getElementById('membershipForm');
  if (membershipForm) {
    membershipForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = membershipForm.querySelector('[name="fullname"]').value.trim();
      const email = membershipForm.querySelector('[name="email"]').value.trim();
      const plan = membershipForm.querySelector('[name="plan"]').value;
      if (!name || !email) {
        alert('Please provide your full name and email.');
        return;
      }
      // Simulate success
      membershipForm.reset();
      alert(`Thanks, ${name}! You selected the ${plan} plan. We'll contact you at ${email}.`);
    });
  }

  /* Schedule filtering & sign-up */
  const filters = document.querySelectorAll('.filter-btn');
  const classCards = Array.from(document.querySelectorAll('.class-card'));
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const tag = btn.dataset.tag;
      filterClasses(tag);
    });
  });

  function filterClasses(tag){
    classCards.forEach(card => {
      const tags = card.dataset.tags.split(',');
      if (tag === 'all' || tags.includes(tag)) card.style.display = '';
      else card.style.display = 'none';
    });
  }

  // initial show all
  filterClasses('all');

  // class sign up (modal style)
  const signUpButtons = document.querySelectorAll('.sign-up-btn');
  signUpButtons.forEach(b => b.addEventListener('click', function(){
    const className = this.dataset.class;
    const trainer = this.dataset.trainer;
    const time = this.dataset.time;
    const info = `You signed up for "${className}" with ${trainer} at ${time}. (This is a demo; implement backend to persist.)`;
    alert(info);
  }));

});
