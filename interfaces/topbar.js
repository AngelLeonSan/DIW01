//Definimos que herede las funciones y propiedades de el formato HTML
class topbar extends HTMLElement {
//Definimos que se ejecute cuando el componente se inserte
    connectedCallback() { 
        //Insertamos el contenido HTML
        this.innerHTML = `
        <!-- LOGO PNG + Fondo + Capa -->
        <!-- Aqui lo que hacemos es centrar los elementos manteniendolos juntos --> 
        <div class="position-relative overflow-hidden bg-success py-4 text-center">

            <img src="imagenes/panaderia.jpg" alt="Fondo Encabezado" class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover">

            <div class="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>
            <!-- Mantenemos el logo delante de la imagen y lo hacwemos adaptable -->
            <div class="position-relative">
                <a href="index.html">
                    <img src="imagenes/logo.png" alt="Migas Amigas Logo" class="img-fluid w-25" />
                </a>
            </div>

            <div class="position-absolute top-0 end-0 m-3">
                <select class="form-select form-select-sm w-auto" aria-label="Idioma">
                    <option value="es">Español</option>
                    <option value="pt">Português</option>
                </select>
            </div>
        </div>

        <!-- Navegación que se encuentra por debajo de la imagen y el logo -->
        <nav class="navbar bg-warning px-3 py-2">
            <div class="container-fluid justify-content-center">

            <!-- Definimos los siguientes atributos
            navbar-xav -> Estilo base de lista
            flex-column -> en telefono se apilan en vertical
            flex-md-row -> En pantallas medianas horizontal
            flex-wrap -> si no cabe en una linea, en la siguiente
            justify-content-center -> centramos horizontalmnte
            gap-2 -> Separacion entre lineas
            -->

                <ul class="navbar-nav flex-column flex-md-row flex-wrap justify-content-center gap-3 gap-md-4">
                    <li class="nav-item"><a class="nav-link text-dark" href="index.html">Inicio</a></li>
                    <li class="nav-item"><a class="nav-link text-dark" href="panaderia.html">Panadería</a></li>
                    <li class="nav-item"><a class="nav-link text-dark" href="pasteleria-bolleria.html">Pastelería y Bollería</a></li>
                    <li class="nav-item"><a class="nav-link text-dark" href="empanadas.html">Empanadas</a></li>
                    <li class="nav-item"><a class="nav-link text-dark" href="contacto.html">Contacto</a></li>
                </ul>
            </div>
        </nav>
        `;
        //Obtenemos la ruta de la pagina actual para decidir cual marcar
        const ficheroActual = location.pathname.split("/").pop(); 
        //Buscamos los enlaces recorriendolos 
        this.querySelectorAll('nav a').forEach(a => {
            //Comparamos la ruta y aplicamos
            if (a.getAttribute('href') === ficheroActual) a.classList.add('active');
        });
    }
}

//Asociamos la etiqueta como un elemento propio
customElements.define('mi-topbar', topbar);
