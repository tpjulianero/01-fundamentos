//Definir una funcion de busqueda
let getUsuarioById =(id, callback) => {
    //Suponer que realiza una busqueda en Base de Datos
    let usuario = {
        id, //== id:id 
        nombre: "Julian"
    };

    //Cuando se termina la busqueda, se invoca
    //el resultado. Un objeto ´usuario´
    callback(usuario);
};

//Utilizar la funcion
getUsuarioById(10, (usuario) => {
    console.log(usuario);
});
