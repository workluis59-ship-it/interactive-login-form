const username = document.querySelector('#username');
const password = document.querySelector('#password');
const btnZone = document.querySelector('.btn-zone');
const submitBtn = document.querySelector('#submit-btn');
const form = document.querySelector('.login-box');
const notice = document.querySelector('.notice');

submitBtn.disabled = true;

function moveBtn() {
  showNotice();
  const moves = ['left', 'up', 'right', 'down'];
  const current = moves.find(pos => submitBtn.classList.contains(pos));
  const next = moves[(moves.indexOf(current) + 1) % moves.length];
  submitBtn.classList.remove(current);
  submitBtn.classList.add(next);
}

function showNotice() {
  const empty = username.value === '' || password.value === '';
  submitBtn.classList.toggle('stay', !empty);
  
  if (empty) {
    submitBtn.disabled = true;
    notice.style.color = 'rgb(218,49,49)';
    notice.innerText = 'Fields cannot be empty';
  } else {
    submitBtn.disabled = false;
    notice.style.color = '#92ff92';
    notice.innerText = 'Ready to continue';
    submitBtn.classList.add('stay');
  }
}

btnZone.addEventListener('mouseover', moveBtn);
submitBtn.addEventListener('mouseover', moveBtn);
submitBtn.addEventListener('touchstart', moveBtn);
form.addEventListener('input', showNotice);
