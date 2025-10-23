/*function sumar (a,b){
    return a + b; 
}*/

//2. Declarar la funcion a una constante

/*const sumar = function(a, b){
    return a + b;
}
*/

//3. Funcion flecha
/*const sumar = (a, b) =>{
    return a+ b;
}   
*/

//4. Cuando dentro del cuerpo de la funcion solo existe una instruccion
/*const sumar =(a, b) => a + b;

//Ejercicio 
function saludar(nombre){
    //Que salude al nombre que recibe
}
console.log(sumar(3, 5));
*/
/*function saludar(nombre) {
    return "Hola, " + nombre;
}

let saludo = saludar("Julian");
console.log (saludo) 

*/

let saludar =(nombre) => `Hola ${nombre}`;
console.log(saludar("Julian"));
