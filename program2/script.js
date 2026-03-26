const form = document.getElementById('entryForm');
const messageDiv = document.getElementById('message');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get values
    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    const department = document.getElementById('department').value;
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();

    // Validation
    if(!name || !age || !gender || !department || !email || !phone || !address){
        messageDiv.style.color = 'red';
        messageDiv.textContent = 'Please fill all the fields!';
        return;
    }

    if(isNaN(age) || age <= 0){
        messageDiv.style.color = 'red';
        messageDiv.textContent = 'Please enter a valid age!';
        return;
    }

    // Display success message
    messageDiv.style.color = 'green';
    messageDiv.textContent = `Thank you, ${name}! Your entry has been recorded.`;

    // Reset form
    form.reset();
});
