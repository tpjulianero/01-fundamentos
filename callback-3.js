//Definir una funcion de busqueda
let getUsuarioById =(id, callback) => {
    //Suponer que realiza una busqueda en Base de Datos
    let usuario = {
        id, //== id:id 
        nombre: "Julian"
    };

    //Simular un error
    if (id === 20){
        callback( `El usuario con id${id} no existe`)
    }else{
        //El primer parametro del callback es el error
        //Si todo esta correcto, se indica un null
        callback(null, usuario);
    }

    //Cuando se termina la busqueda, se invoca
    //el resultado. Un objeto ´usuario´
};

//Utilizar la funcion
getUsuarioById(5, (error, usuario) => {
    if (error){
        return console.log(error);
    }
    console.log(usuario);
});
