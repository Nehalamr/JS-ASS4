var Nameinput= document.getElementById("nameInput");
var Floatinginput =document.getElementById("floatingInput");
var FloatingPassword = document.getElementById("floatingPassword");
var formcontrollist= []
 if( localStorage.getItem("formcontrollist")){
    formcontrollist=  JSON.parse(localStorage.getItem("formcontrollist"))
 }
 else{
    formcontrollist= [] 
 }
function addformcontrols() {
  if (handlenamevalidation() && handleemailvalidation() && handelpasswordvalidation()) {
       var exists = formcontrollist.some(
      (user) => user.email.toLowerCase() === Floatinginput.value.toLowerCase()
    );

    if (exists) {
      showMessage("Email already exists!", "red"); 
      return; 
    }
   var formcontrol = {
      name: Nameinput.value,
      email: Floatinginput.value,
      password: FloatingPassword.value
    };

    formcontrollist.push(formcontrol);
    localStorage.setItem("formcontrollist", JSON.stringify(formcontrollist));
    console.log(formcontrollist);

    showMessage("success!", "green");
    clearformcontrols();
  } else {
    showMessage("All inputs are required", "red"); 
  }
}

function handlenamevalidation(){
   var pattern=/^[A-Za-z0-9 ]{3,}$/;
   var text= Nameinput.value
   if(pattern.test(text)){
    Nameinput.classList.add("is-valid")
    Nameinput.classList.remove("is-invalid")
      return true;
   }
   else{
     Nameinput.classList.add("is-invalid")  
     Nameinput.classList.remove("is-valid")
      return false;
   }
}
function handleemailvalidation(){
   var pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   var text =Floatinginput.value;
  if (pattern.test(text)) {
    Floatinginput.classList.add("is-valid")
    Floatinginput.classList.remove("is-invalid")
     return true;
   }
   else{
      Floatinginput.classList.add("is-invalid") 
       Floatinginput.classList.remove("is-valid")
   return false;
      }
}

function handelpasswordvalidation() {
var pattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
  var text = FloatingPassword.value;
  if (pattern.test(text)) {
    FloatingPassword.classList.add("is-valid");
    FloatingPassword.classList.remove("is-invalid");
    return true;
  } else {
    FloatingPassword.classList.add("is-invalid");
    FloatingPassword.classList.remove("is-valid");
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
Nameinput.value=null,
Floatinginput.value=null,
FloatingPassword.value=null
     Nameinput.classList.remove("is-valid")
      Floatinginput.classList.remove("is-valid")
       FloatingPassword.classList.remove("is-valid")
}