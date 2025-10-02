const userNameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const passwordConfInput = document.getElementById('passwordconf');
const submitBtn = document.getElementById("Sign");

const nameRegex = /\w{3,25}/;
const emailRegex = /\w+@(\w+\.)+[\w]{2,4}/i;
const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/;

function setInvalidInputStyle(inputElement) {
    inputElement.style.borderStyle = "solid";
    inputElement.style.borderWidth = "2px";
    inputElement.style.borderColor = "red";
}

function clearInputStyles() {
    const inputs = [userNameInput, emailInput, passwordInput, passwordConfInput];
    inputs.forEach(input => {
        input.style.border = "";
    });
}

async function validateForm(event) {
    event.preventDefault();
    clearInputStyles();
    let isValid = true;

    if (!userNameInput.value.match(nameRegex)) {
        setInvalidInputStyle(userNameInput);
        isValid = false;
    }

    if (!emailInput.value.match(emailRegex)) {
        setInvalidInputStyle(emailInput);
        isValid = false;
    }

    if (!passwordInput.value.match(passwordRegex)) {
        setInvalidInputStyle(passwordInput);
        isValid = false;
    }

    if (passwordConfInput.value !== passwordInput.value) {
        setInvalidInputStyle(passwordConfInput);
        isValid = false;
    }

    if (isValid) {
        try {
            const response = await fetch('http://localhost:3000/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: userNameInput.value,
                    email: emailInput.value,
                    password: passwordInput.value
                })
            });
            if (response.ok) {
                alert('You have successfully registered!');
                location.reload();
            } else {
                alert('Error registering user');
            }
        } catch (error) {
            alert('Error registering user');
        }
    }
}

submitBtn.addEventListener('click', validateForm);
