const passwordInput = document.getElementById('password');
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('strength-text');

passwordInput.addEventListener('input', () => {
  const password = passwordInput.value;
  const strength = calculateStrength(password);
  updateStrengthMeter(strength);
});

function calculateStrength(password) {
  let score = 0;

  if(password.length >= 8) score += 1;
  if(/[A-Z]/.test(password)) score += 1;
  if(/[a-z]/.test(password)) score += 1;
  if(/\d/.test(password)) score += 1;
  if(/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 1;

  return score;
}

function updateStrengthMeter(score) {
  let width = 0;
  let color = '';
  let text = '';

  switch(score) {
    case 0:
    case 1:
    case 2:
      width = '40%';
      color = '#ff4d4d'; // red
      text = 'Weak';
      break;
    case 3:
    case 4:
      width = '70%';
      color = '#ffa500'; // orange
      text = 'Medium';
      break;
    case 5:
      width = '100%';
      color = '#4caf50'; // green
      text = 'Strong';
      break;
  }

  strengthBar.style.backgroundColor = '#ddd';
  strengthBar.style.position = 'relative';
  strengthBar.style.setProperty('--strength-color', color);

  // Use after pseudo element to adjust width and color
  strengthBar.style.setProperty('--width', width);
  // Manually update the inline ::after styles
  strengthBar.querySelector('::after');
  strengthBar.style.backgroundColor = '#ddd';
  strengthBar.style.background = `linear-gradient(to right, ${color} ${width}, #ddd 0)`;

  // Since ::after cannot be easily styled here via JS, use inner div approach
  updateInnerBarColor(width, color);

  strengthText.textContent = text;
}

function updateInnerBarColor(width, color) {
  let innerBar = document.getElementById('inner-bar');
  if(!innerBar) {
    innerBar = document.createElement('div');
    innerBar.id = 'inner-bar';
    innerBar.style.height = '100%';
    innerBar.style.borderRadius = '5px';
    innerBar.style.transition = 'width 0.3s ease';
    strengthBar.appendChild(innerBar);
  }
  innerBar.style.width = width;
  innerBar.style.backgroundColor = color;
}
