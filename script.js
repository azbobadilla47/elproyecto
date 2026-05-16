function buscar(){
    const texto = document.getElementById("busqueda").value;

    //guardar lo que se buscó//
    localStorage.setItem("busqueda", texto);

    window.location.href = "resultado.html";
}