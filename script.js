// Show / Hide Password

function togglePassword(inputId, icon) {
    const passwordInput = document.getElementById(inputId);

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        passwordInput.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}

// Signup

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("signupPassword").value;

        let students =
            JSON.parse(localStorage.getItem("students")) || [];

        students.push({
            name,
            email,
            password
        });

        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );

        alert("Signup Successful");

        window.location.href = "login.html";
    });
}

// Login

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email =
            document.getElementById("loginEmail").value;

        const password =
            document.getElementById("loginPassword").value;

        let students =
            JSON.parse(localStorage.getItem("students")) || [];

        const user = students.find(
            student =>
                student.email === email &&
                student.password === password
        );

        if (user) {
            alert("Login Successful");
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid Email or Password");
        }
    });
}

// Dashboard Student Count

function displayStudentCount() {
    const countElement =
        document.getElementById("studentCount");

    if (countElement) {
        let students =
            JSON.parse(localStorage.getItem("students")) || [];

        countElement.textContent = students.length;
    }
}

displayStudentCount();

// Logout

function logout() {
    alert("Logged Out Successfully");
    window.location.href = "login.html";
}