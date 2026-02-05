const loginForm = document.querySelector(".loginForm");
const regForm = document.querySelector(".regForm");
const loginBtn = document.querySelector(".loginBtn");
const regBtn = document.querySelector(".regBtn");

if (loginBtn && regBtn && loginForm && regForm) {
    loginBtn.addEventListener('click', () => {
        loginForm.style.left = "0";
        regForm.style.left = "600px";
        loginBtn.classList.add("activate");
        regBtn.classList.remove("activate");
    });

    regBtn.addEventListener('click', () => {
        loginForm.style.left = "-600px";
        regForm.style.left = "0";
        loginBtn.classList.remove("activate");
        regBtn.classList.add("activate");
    });
};

// loginBtn.addEventListener('click', () => {
//     loginForm.style.left = "0";
//     regForm.style.left = "400px";
//     loginBtn.classList.add("activate");
//     regBtn.classList.remove("activate");
// });

// regBtn.addEventListener('click', () => {
//     loginForm.style.left = "-400px";
//     regForm.style.left = "0";
//     loginBtn.classList.remove("activate");
//     regBtn.classList.add("activate");
// });