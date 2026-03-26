// Select the form and message paragraph
const form = document.getElementById('myForm');
const message = document.getElementById('message');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent form submission

    // Get input values
    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value.trim();
    const email = document.getElementById('email').value.trim();

    // Validation
    if(name === '' || age === '' || email === '') {
        message.style.color = 'red';
        message.textContent = 'All fields are required!';
        return;
    }

    if(isNaN(age) || age <= 0) {
        message.style.color = 'red';
        message.textContent = 'Please enter a valid age!';
        return;
    }

    // Simple email regex
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!email.match(emailPattern)) {
        message.style.color = 'red';
        message.textContent = 'Please enter a valid email!';
        return;
    }

    // If all validations pass
    message.style.color = 'green';
    message.textContent = `Thank you, ${name}! Your data is valid.`;

    // Optional: Reset the form
    form.reset();
});
