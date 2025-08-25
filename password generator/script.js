

function password_generate(length, passwordlowercase, passworduppercase, passwordnumber, passwordsymbol) {
    
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const number = "0123456789";
    const symbol = "!@#$%^&*_+-";
    let append_password = "";
    let generated = "";

    append_password += passwordlowercase ? lowercase: "";
    append_password += passworduppercase ? uppercase: "";
    append_password += passwordnumber ? number: "";
    append_password += passwordsymbol ? symbol : "";
    
    if (length <= 0){
        return `(The password must be of atleast length 1.)`;
    }

    if (append_password === "") {
        return `(Atleast one option must be selected true.)`
    }

    for (let i = 1; i <= length; i++) {
        let rand = Math.floor(Math.random() * append_password.length);
        generated += append_password[rand];
        
    }
    return generated; 
    
}

const btn = document.querySelector('.btn');
const password = document.querySelector('.password');
btn.addEventListener('click', () => {

const passwordlength = 12;
const passwordlowercase = true;
const passworduppercase = true;
const passwordnumber = true;
const passwordsymbol = true;


let generatedPassword = password_generate(passwordlength, passwordlowercase, passworduppercase, passwordnumber, passwordsymbol);
    password.innerHTML = `Generated Password: ${generatedPassword}`;
})

;