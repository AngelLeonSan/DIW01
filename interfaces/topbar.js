//Definimos que herede las funciones y propiedades de el formato HTML
class topbar extends HTMLElement {
//Definimos que se ejecute cuando el componente se inserte
    connectedCallback() { 
        //Insertamos el contenido HTML
        this.innerHTML = `
        <!-- LOGO PNG + Fondo + Capa Oscura -->
        <div class="banner-principal">

            <img src="imagenes/panaderia.jpg" alt="Fondo Encabezado" class="imagen-fondo-encabezado">

            <div class="capa-oscura"></div>

            <div class="contenedor-logo">
                <a href="index.html">
                    <img src="imagenes/logo.png" alt="Migas Amigas Logo" />
                </a>
            </div>

            <div class="selector-idioma">
                <select class="desplegable-idioma" aria-label="Idioma">
                    <option value="es">Español</option>
                    <option value="pt">Português</option>
                </select>
            </div>
        </div>

        <!-- Navegación que se encuentra por debajo de la imagen y el logo -->
        <nav class="navegacion-principal">
            <div class="contenedor-nav">
                <ul class="menu-paginas">
                    <li><a href="index.html">Inicio</a></li>
                    <li><a href="panaderia.html">Panadería</a></li>
                    <li><a href="pasteleria-bolleria.html">Pastelería y Bollería</a></li>
                    <li><a href="empanadas.html">Empanadas</a></li>
                    <li><a href="contacto.html">Contacto</a></li>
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
