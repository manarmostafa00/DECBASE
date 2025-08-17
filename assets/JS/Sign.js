const signupForm = document.getElementById('signupForm');
const message = document.getElementById('message');

signupForm.addEventListener('submit', function(e) {
    e.preventDefault(); 

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!name || !email || !password) {
        message.style.color = "red";
        message.textContent = "Please fill in all fields.";
    } 
    else if (password.length < 6) {
        message.style.color = "red";
        message.textContent = "Password must be at least 6 characters.";
    } 
    else {
        message.style.color = "green";
        message.textContent = "Successfully registered!";
        signupForm.reset(); 
    }
});
