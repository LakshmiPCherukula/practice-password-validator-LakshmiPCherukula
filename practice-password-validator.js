const readlineSync = require('readline-sync');

function validatePassword() {
    let isValid = false;
    let password = "";

     do {
        password = readlineSync.question("Please enter a new password: ");

        let hasMinLength = password.length >= 8;
        let hasUpperCase = false;
        let hasNumber = false;
        for (let i = 0; i < password.length; i++) {
            let char = password[i];
            if (char >= 'A' && char <= 'Z') {
                hasUpperCase = true;
            }

            // Check for a number
            if (char >= '0' && char <= '9') {
                hasNumber = true;
            }
        }
        if (hasMinLength && hasUpperCase && hasNumber) {
            console.log("Success! Your password meets all requirements.");
            isValid = true; 
        } else {
            console.log("Error: Your password does not meet the requirements.");
            console.log("Requirements: 8+ characters, 1 uppercase letter, and 1 number.\n");
        }

    } while (!isValid);
}

validatePassword();