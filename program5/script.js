const form = document.getElementById('regForm');
const message = document.getElementById('message');

form.addEventListener('submit', function(e){
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    const department = document.getElementById('department').value;

    if(!name || !email || !password || !gender || !department){
        message.style.color = 'red';
        message.textContent = 'Please fill all fields!';
        return;
    }

    message.style.color = 'green';
    message.textContent = `Thank you ${name}, you have successfully registered!`;

    form.reset();
});
