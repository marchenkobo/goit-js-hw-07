const form = document.querySelector('.login-form');

form.addEventListener('submit', e => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const email = formData.get('email').trim();
  const password = formData.get('password').trim();

  if (email === '' || password === '') {
    alert('All form fields must be filled in');
  } else {
    let info = {
      email,
      password,
    };
    console.log(info);
    form.reset();
  }
});
