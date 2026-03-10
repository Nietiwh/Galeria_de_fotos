
//variables globales 

let contenedor = document.querySelector("#contenedor");
let boton = document.querySelector("button");

// evento para realizar la peticion 

boton.addEventListener("click", () => {
    getDataFotos();
});

//Funcion para consultar la API de fotos

async function getDataFotos() {
    try {
        let url = "https://jsonplaceholder.typicode.com/photos";
        let respuesta = await fetch(url);
        let datos = await respuesta.json();

        // Limitamos a solo 10 fotos del array completo
        let diezFotos = datos.slice(0, 10);

        contenedor.innerHTML = ""; // Limpia el contenedor antes de mostrar las nuevas fotos

        //Mostrar datos en el navegador

        diezFotos.forEach((foto) => {
    contenedor.innerHTML += `
        <div style="margin-bottom: 20px;">
            <img src="https://picsum.photos/seed/${foto.id}/200/200" width="200px">
            <h3>${foto.title}</h3>
            <p><strong>ID:</strong> ${foto.id}</p>
            <hr>
        </div>
    `;        
});

    } catch (error) {
        console.log(error);
    }
}
