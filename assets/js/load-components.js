document.addEventListener("DOMContentLoaded", function() {
    // Carregar o sidebar
    fetch("/assets/componentes/sidebar.html")
        .then(response =>{
            if (!response.ok) {
                throw new Error("Erro ao carregar o sidebar: " + response.statusText);
            }
            return response.text();
        })
        .then(html => {
            document.getElementById("sidebar-container").innerHTML = html;

            const currentPage = window.location.pathname.split("/").pop();

            // Selecionar o link correspondente à página atual
            if(currentPage === "grupos.html" || currentPage === "") {
                document.getElementById("nav-grupos").classList.add("active");
            } else if(currentPage === "materias.html"){
                document.getElementById("nav-materias").classList.add("active");
            } else if(currentPage === "calendario.html"){
                document.getElementById("nav-calendario").classList.add("active");
            } else if(currentPage === "mensagens.html"){
                document.getElementById("nav-mensagens").classList.add("active");
            } else if(currentPage === "vocacional.html"){
                document.getElementById("nav-vocacional").classList.add("active");
            }
        })
        .catch(error => console.error("Erro:", error));
}); 