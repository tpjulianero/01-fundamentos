let deadpool = {
    nombre: 'Wade',
    apellido: 'Winston',
    poder: 'Regeneracion',
    getNombre: function(){
        return `${this.nombre} ${this.apellido} - poder: ${this.poder}`;
    }
}

//1. Invocar una funcion

console.log(deadpool.getNombre());

//2. Obtener los atributos uno por uno

let nom = deadpool.nombre;
let ape = deadpool.apellido;
let pod = deadpool.poder;

console.log(nom, ape, pod);

//3. Restructuracion (cambiar nombre por primer nombre)
let {nombre: primerNombre, apellido, poder} = deadpool;

console.log(primerNombre, apellido, poder);