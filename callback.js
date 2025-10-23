/*Definicion de callback: Una funcion que se envia como parametro 
//a otra funcion y se ejecuta cuando la primera funcion (Fun2)
//Cuando la Fun2 termina de hacer lo que debe, se invoca al callbak
setTimeout(function(){
    console.log("Hola");
} , 2000);
*/


/*Mismo ejemplo con funcion flecha
let saluda = () => console.log("Hola");
setTimeout(saluda , 2000);
*/