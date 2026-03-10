
//Datos locales, simulando la base de datos.

let fotos = [
    {
        "titulo": "Foto aleatoria",
        "album": "Naturaleza",
        "imagen": "https://picsum.photos/200/200?random=1"
    },
    {
        "titulo": "Foto aleatoria 2",
        "album": "Viajes",
        "imagen": "https://picsum.photos/200/200?random=2"
    },
    {
        "titulo": "Foto aleatoria 3",
        "album": "Urbano",
        "imagen": "https://picsum.photos/200/200?random=3"
    }
]

//funcion server: para simular la consulta a una base de datos

function getData(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (data.length > 0) {
                resolve(data);
            } else {
                reject("No hay datos en la base de datos");
            }
        }, 2000);
    });
}

// Función cliente: muestra los datos en el HTML

async function showData(galeria) {
    try {
        let data = await getData(galeria);
        console.log(data);
        contenedor.innerHTML = "";

        data.forEach((foto) => {
            contenedor.innerHTML += `
                <div style="margin-bottom: 20px;">
                    <img src="${foto.imagen}" width="150px">
                    <h3>${foto.titulo}</h3>
                    <p><strong>Álbum:</strong> ${foto.album}</p>
                    <hr>
                </div>
            `;
        });
    } catch (error){
        console.log(error)
    }
}

// Selección de elementos del HTML

let contenedor = document.querySelector("#contenedor");
let boton = document.querySelector("button");

boton.addEventListener("click", () => {
    showData(fotos); 
});

