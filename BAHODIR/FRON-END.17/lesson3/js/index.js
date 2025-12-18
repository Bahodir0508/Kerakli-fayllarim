

const passwordInput = document.querySelector('input[type="password"]');
const eyeIcon = document.querySelector('[name="eye"]');
const eyeIconOff = document.querySelector('[name="eye-off]');

eyeIcon.onclick = function() {
	eyeIcon.sytle.display = 'none';
	eyeIconOff.sytle.display = 'inline-block';

	passwordInput.type = 'text';
}

eyeIcon.onclick = function() {
	eyeIconOff.sytle.display = 'none';
	eyeIcon.sytle.display = 'inline-block';

	passwordInput.type = 'password';
}