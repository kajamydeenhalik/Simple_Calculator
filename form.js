function validate(event) {
    // Prevent form submission
    event.preventDefault();

    // Clear previous error messages
    document.getElementById("nameerror").innerText = '';
    document.getElementById("passworderror").innerText = '';
    document.getElementById("mailerror").innerText = '';

    // Get input values
    const name = document.getElementById("name1").value.trim();
    const password = document.getElementById("pass").value.trim();
    const mail = document.getElementById("mail1").value.trim();

    let isValid = true;

    // Validate name
    if (name === '') {
        document.getElementById("nameerror").innerText = 'Name is required';
        isValid = false;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (mail === '') {
        document.getElementById("mailerror").innerText = 'Email is required';
        isValid = false;
    } else if (!emailPattern.test(mail)) {
        document.getElementById("mailerror").innerText = 'Enter a valid email';
        isValid = false;
    }

    // Validate password
    if (password === '') {
        document.getElementById("passworderror").innerText = 'Password is required';
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById("passworderror").innerText = 'Password length must be at least 6 characters';
        isValid = false;
    }

    // If valid, alert success
    if (isValid) {
        alert("Form submitted successfully");
    }
}
