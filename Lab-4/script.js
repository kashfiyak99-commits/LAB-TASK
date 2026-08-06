 let attempts = 0;
 let locked = false;

function login() {

    if (locked) {
        document.getElementById("message").innerHTML =
        "You are locked. Please try again later.";
        return false;
    }

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username == "" || username.length < 3) {
        document.getElementById("message").innerHTML =
        "Username must be at least 3 characters.";
        return false;
    }

    if (password == "" || password.length < 6) {
        document.getElementById("message").innerHTML =
        "Password must be at least 6 characters.";
        return false;
    }

    if (username == "aiub" && password == "student") {
        attempts = 0;
        document.getElementById("message").innerHTML =
        "Login Successful!";
        return false;
    }

    attempts++;

    if (attempts == 1) {
        document.getElementById("message").innerHTML =
        "Invalid credentials. You have 3 attempts left.";
    }
    else if (attempts == 2) {
        document.getElementById("message").innerHTML =
        "Invalid credentials. You have 2 attempts left.";
    }
    else if (attempts == 3) {
        document.getElementById("message").innerHTML =
        "Invalid credentials. You have 1 attempt left.";
    }
    else {
        locked = true;
        document.getElementById("message").innerHTML =
        "You are locked for 5 minutes.";

        setTimeout(function () {
            locked = false;
            attempts = 0;
            document.getElementById("message").innerHTML =
            "Lock removed. You can login again.";
        }, 300000); 
    }

    return false;
}
