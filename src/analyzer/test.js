




/*

PATCH
const cambios = { username: "nuevoUser123", email: "nuevo@mail.com" };

async function actualizarDato(id, user){

    try{
    const respuesta = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
        method : "PATCH",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify(user)
    });

    if(!respuesta.ok){
        throw new Error("Error al enviar la información")
    }

    const data = await respuesta.json();
    console.log("Usuario actualizado:", data);
    }
    catch(error){
        console.log("Hubo un error", error);

    }
    finally{
        console.log("Peticion finalizada")
    }
}

actualizarDato(3, cambios);



*/





/*
    POST

// 1️⃣ Creamos el objeto con los datos del usuario
const usuario = {
  name: "Nicolas Rincon",
  username: "nicoDev",
  email: "nicolas@example.com",
  phone: "123-456-789",
  website: "nicodev.com"
};

// 2️⃣ Creamos la función async que hará el POST
async function crearUsuario(obj) {
  try {
    // 3️⃣ Usamos fetch para enviar el objeto al endpoint
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST", // método POST
      headers: {
        "Content-Type": "application/json" // indicamos que enviamos JSON
      },
      body: JSON.stringify(obj) // convertimos el objeto a texto JSON
    });

    // 4️⃣ Validamos que la respuesta sea correcta
    if (!respuesta.ok) {
      throw new Error("Error al crear el usuario");
    }

    // 5️⃣ Obtenemos y mostramos la respuesta del servidor
    const data = await respuesta.json();
    console.log("Usuario creado (respuesta del servidor):", data);

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    console.log("Petición finalizada");
  }
}

// 6️⃣ Llamamos la función pasando el objeto
crearUsuario(usuario);

*/






/*
EJERCICIO 7



async function pruebaAsync() {

    try{
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/users/3");
        
        if(!respuesta.ok){
            throw new Error("Hubo un problema con la petición")
        }else{
            const info = await respuesta.json();
            console.log(JSON.stringify(info.email))
        }

    }catch(error){
        console.log(error)
    }
    finally{
        console.log("la peticion ha terminado")
    }
}

pruebaAsync()

*/






/*

function simularOperacion(probabilidad, tiempo) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < probabilidad) {
        resolve("Operación completada con éxito ✅");
      } else {
        reject(new Error("La operación falló ❌"));
      }
    }, tiempo);
  });
}

async function ejecutarOperacion() {
  try {
    const resultado = await simularOperacion(0.8, 5000); // Espera la promesa
    console.log(resultado);
  } catch (error) {
    console.log(error.message);
  } finally {
    console.log("Proceso finalizado 🔚");
  }
}
  

ejecutarOperacion();

*/
  
/*
const Objeto = {
    nombre : "Polu",
    edad : 22,
    carrera : "Ing sistemas"
}

function convertirJSON(objeto){
    try{
        if(typeof objeto != "object" || objeto == undefined || objeto == null){
           
            throw new Error ("El objeto no es valido")
    
        }
        else{
            
            const json = JSON.stringify(objeto)
            
            return json
        }

    }
    catch(error){
        console.log(error)
    }

    
}

console.log(convertirJSON(Objeto));

*/









/*
let data = "edad"

const identidad= {
    nombre : "nicolas",
    edad : "25"
}


function obtenerPropiedad(obj, clave){
    try{

        if(obj == null || obj == undefined){
            throw new Error("El objeto no es valido")           
        }
        
        return obj[clave];
        
    }catch(error){
        console.log(error.message)
    }
    finally{
        console.log("Operacion finalizada")
    }
}

console.log(obtenerPropiedad(identidad,data))

*/



/*
EJERCICIO 6
const producto = { id: 1, nombre: "Laptop", precio: 2500, stock: 5 };

const copia = { ...producto, stock : 1}

console.log(copia)
/*







/*

EJERCICIO 5
const Usuario = {
    nombre: "Nicolas",
    edad: 28,
    pais : "Colombia"
}

const Usuario2 = {...Usuario, edad : 22};

console.log(Usuario2)


*/









/*

EJERCICIO 4

let arreglo = [10,25, 23, 4, 8, 30, 50, 40, 70];

function duplicarNumbers(array){
    let nuevoarray =[]
    for(let i =0; i < array.length; i++){
        nuevoarray.push(array[i]*2)

    }

    return nuevoarray;
}

console.log(duplicarNumbers(arreglo));

*/










/*

EJERCICIO 3
let nMayor = 25;
let arreglo = [10,25, 23, 4, 8, 30, 50, 40, 70]

function filtrarMayores(array, mayor){
    let nuevoArray = [];

    for(let i =0; i < array.length; i++){
        if(array[i] > mayor){
            nuevoArray.push(array[i]) 
        }
    }

    return nuevoArray

}

console.log(filtrarMayores(arreglo,nMayor));

*/







/*

EJERCICIO 2
let arreglo = [10,12,10,11,20,25,2,36,4,8,69,12,55]

function sumaArray(array){
    let resultado=0;

    for(let i =0 ; i < array.length; i++){
        resultado = resultado + array[i]
    }

    return resultado;
}

console.log(sumaArray(arreglo));¨
*/





/*

EJERCICIO 1

let nombre = "Nicolas";

let arreglo = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];

function contarPares(array){
    

    let contador = 0;
    for(let i=0; i<array.length; i++){
            if(array[i]%2==0){
                contador++;
            }
    }

        return contador;
}

console.log(contarPares(arreglo));
*/


