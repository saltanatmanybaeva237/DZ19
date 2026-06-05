
function generateOTP() {
  const container = document.getElementById('otp-container');

  container.innerHTML = '';

  const code = Math.floor(1000 + Math.random() * 9000).toString();

  for (let i = 0; i < code.length; i++) {
    const div = document.createElement('div');
    div.classList.add('otp-digit');
    div.textContent = code[i];
    container.appendChild(div);
  }
}

generateOTP();