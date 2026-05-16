const busqueda = localStorage.getItem("busqueda");

fetch("base.json")
    .then(res => res.json())
    .then(data => {

        const peliculas = data.filter(p =>
            p.descripcion.toLowerCase().includes(busqueda.toLowerCase()) ||
            p.genero.toLowerCase().includes(busqueda.toLowerCase())
        );

        const datos = document.getElementById("datos");

        if (peliculas.length === 0) {
            datos.innerHTML = "<h1>No se encontraron resultados</h1>";
            return;
        }

        peliculas.forEach(pelicula => {

            datos.innerHTML += `
                <div class="pelicula">
                    <div 
                        class="cartel"
                        style="background-image: url(${pelicula.cartel})">
                    </div>

                    <div class="info">
                        <p><strong>Nombre:</strong> ${pelicula.pelicula}</p>
                        <p><strong>Lanzamiento:</strong> ${pelicula.lanzamiento}</p>
                        <p><strong>Género:</strong> ${pelicula.genero}</p>
                        <p><strong>Descripción:</strong> ${pelicula.descripcion}</p>
                        <p><strong>Rating:</strong> ${pelicula.rating}</p>
                    </div>
                </div>
            `;
        });

    });