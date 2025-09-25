
//creamos la función llamada login 
function Login(){
  //capturo la info del input del email
let email = document.getElementById("email"). value;

//capturamos la info del password
let password = document.getElementById("Password"). value;
//imprimo el dato
console.log(email);

console.log(password);


//verificamos si el email y el password son correctos
  if(email == "pepe@gmail.com" && password == "1234"){

    //alert("te vas a loguear");

    //verificamos a la página perfil.html
    location.href = "error.html";
  }else{
    alert("email o password incorrectos");
    location.href = "error.html"

}
}