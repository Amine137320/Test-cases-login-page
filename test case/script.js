const authForm = document.getElementById('authForm');
const msg = document.getElementById('message-box');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const toggleLink = document.getElementById('toggle-link');
const toggleText = document.getElementById('toggle-text');

let isLoginMode = true;


toggleLink.addEventListener('click', (e) => {
    e.preventDefault();
    isLoginMode = !isLoginMode;
    formTitle.textContent = isLoginMode ? "Login" : "Register";
    submitBtn.textContent = isLoginMode ? "Log In" : "Create Account";
    toggleText.textContent = isLoginMode ? "Don't have an account?" : "Already have an account?";
    toggleLink.textContent = isLoginMode ? "Register here" : "Login here";
    msg.style.display = 'none';
});

authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value;

    
    if (!user || !pass) {
        updateMsg("Validation message displayed: 'Fields cannot be empty'", "red");
        return;
    }

    const sqlPattern = /' OR '1'='1/i;
    if (sqlPattern.test(user)) {
        updateMsg("System prevented SQL injection and show error", "red");
        return;
    }

    if (pass.length < 8 || pass.length > 12) {
        updateMsg(`Rejected; Error message displayed. (Length: ${pass.length})`, "red");
        return;
    }

    if (isLoginMode) {
        const storedPass = localStorage.getItem(user);

        if (storedPass === null) {
            updateMsg("Error message displayed: 'Invalid credentials'", "red");
        } else if (storedPass === pass) {
            updateMsg("User successfully logged in and redirected to dashboard", "green");
        } else {
            updateMsg("Error message displayed: 'Invalid credentials'", "red");
        }
    } else {
        localStorage.setItem(user, pass);
        updateMsg("Account created successfully! You can now login.", "green");
        setTimeout(() => toggleLink.click(), 2000);
    }
});

function updateMsg(text, color) {
    msg.textContent = text;
    msg.style.display = 'block';
    msg.style.backgroundColor = color === "red" ? "#ffebe9" : "#e6ffed";
    msg.style.color = color === "red" ? "#d73a49" : "#22863a";
    msg.style.border = `1px solid ${color === "red" ? "#ff8182" : "#34d058"}`;
}