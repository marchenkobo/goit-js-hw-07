const input = document.querySelector('#name-input');
const output = document.querySelector('#name-output');

input.addEventListener('input', e => {
  let inputValue = e.target.value.trim();
  if (inputValue !== '') {
    output.textContent = inputValue;
  } else {
    output.textContent = 'Anonymous';
  }
});
