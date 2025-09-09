const btn = document.getElementById('btn');
const icon = document.getElementById('icon');
let isPower = true;

btn.addEventListener('click', function () {
  isPower = !isPower;

  if (isPower) {
    // Change icon to moon
    icon.textContent = '🌙';
    icon.className = 'moon-icon';
    document.body.classList.add('dark-mode');
  } else {
    // Change icon to sun
    icon.textContent = '☀️';
    icon.className = 'sun-icon';
    document.body.classList.remove('dark-mode');
  }
});
