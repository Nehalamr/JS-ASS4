var userName = sessionStorage.getItem("loggedIn");

        if (!userName) {

            window.location.href = "login.html";
        } else {
     
            document.getElementById("welcomeMsg").textContent = "Welcome, " + userName + "!";
        }

 
        document.getElementById("logoutBtn").addEventListener("click", function() {
            sessionStorage.removeItem("loggedIn"); 
            window.location.href = "login.html";   
        });