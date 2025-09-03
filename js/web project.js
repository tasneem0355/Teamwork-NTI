const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});
loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});
// reg
let firstname =document.querySelector("#firstName")
let email =document.querySelector("#email")
let password =document.querySelector("#password")
let register_btn= document.querySelector("#sing-up")
register_btn.addEventListener("click", function (e) {
    e.preventDefault()
    if (firstname.value === "" || email.value === "" || password.value === "") {
        alert("Please fill data")
    }
    else {
        localStorage.setItem("firstname", firstname.value);
        localStorage.setItem("email", email.value);
        localStorage.setItem("password", password.value);

        container.classList.remove('active');
    }
})
// log
let emailL =document.querySelector("#emailL")
let passwordL =document.querySelector("#passwordL")
let login_btn= document.querySelector("#sing-in")
let getEmail =localStorage.getItem("email")
let getPassword =localStorage.getItem("password")

login_btn.addEventListener("click", function (a) {
    a.preventDefault()
    if (emailL.value === "" 
        
        || passwordL.value === "") {
        alert("please fill data") 
    }
    else if ( getEmail && getEmail.trim()=== emailL.value && getPassword &&getPassword === passwordL.value  ) {
            document.querySelector(".container").classList.add("go-index")
        setTimeout( ()=> {
            window.location.href="index.html"
        }, 1500)
    }
    else {
        alert("userName or your password wrong")
    }
})