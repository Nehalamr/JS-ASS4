var Floatinginput = document.getElementById("FloatingInput");
var Floatingpassword=document.getElementById("FloatingPassword")
 var formcontrollist=[]
 if( localStorage.getItem("formcontrollist")){
    formcontrollist=  JSON.parse(localStorage.getItem("formcontrollist"))
 }
else{
formcontrollist=[]    
}
function addformcontrols(){
if ( handleemailvalidation() && handelpasswordvalidation()) {
       var exists = formcontrollist.some(
      (user) =>
        user.email.toLowerCase() === Floatinginput.value.toLowerCase() &&
        user.password === Floatingpassword.value
    );

  if (exists) {
 
  var foundUser = formcontrollist.find(function(user){
    return user.email.toLowerCase() === Floatinginput.value.toLowerCase() && user.password === Floatingpassword.value;
  });
      sessionStorage.setItem("loggedIn", foundUser.name);
      window.location.href = "home.html"; 
    } else {
      showMessage("Incorrect email or password", "red");
    }

  } else {
    showMessage("All inputs are required", "red");
  }
   
  console.log(formcontrollist)
   clearformcontrols()
}

  function handleemailvalidation(){
    var pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var text = Floatinginput.value.trim();
   if (pattern.test(text)){
     Floatinginput.classList.add("is-valid");
    Floatinginput.classList.remove("is-invalid");
     return true;
    }
    else{
    Floatinginput.classList.add("is-invalid");
    Floatinginput.classList.remove("is-valid");
     return false;
    }
  }
  function handelpasswordvalidation() {
var pattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
var text = Floatingpassword.value;
 if (pattern.test(text)){
    Floatingpassword.classList.add("is-valid") 
    Floatingpassword.classList.remove("is-invalid")  
 return true;
}
  else{
      Floatingpassword.classList.add("is-invalid") 
    Floatingpassword.classList.remove("is-valid")
  return false;
}
}
function showMessage(text, color){
   var msg= document.getElementById("nameMsg")
   msg.textContent=text;
   msg.style.color=color;
   msg.classList.remove("d-none");
}
function clearformcontrols(){
   Floatinginput.value = "";
   Floatingpassword.value = "";
    Floatinginput.classList.remove("is-valid")
    Floatingpassword.classList.remove("is-valid")
}
