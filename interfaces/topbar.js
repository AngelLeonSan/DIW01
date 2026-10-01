//Definimos que herede las funciones y propiedades de el formato HTML
class topbar extends HTMLElement {
//Definimos que se ejecute cuando el componente se inserte
    connectedCallback() { 
        //Insertamos el contenido HTML
        this.innerHTML = `
        <table border="0" width="100%" cellpadding="0" cellspacing="0" align="center">
        
        <!-- 1. ENCABEZADO / IDENTIFICACIÓN -->
        <tr>
            <td align="center" bgcolor="#D4A373" style="padding: 20px;">
                <header>
                    <!-- Cartel del local -->
                    <h1 style="margin: 0; color: #FFFFFF; font-family: Georgia, serif; font-size: 36px;">Migas amigas</h1>
                    <p style="margin: 5px 0 15px 0; color: #FAEDCD; font-style: italic;">Panadería Tradicional en la Frontera</p>
                    
                    <!-- Selector de idioma (Estructura bilingüe) -->
                    <div style="font-size: 14px;">
                        <strong>Idioma / Idioma:</strong> 
                        <a href="index.html" style="color: #FFFFFF;">Castellano</a> | 
                        <a href="index_pt.html" style="color: #FFFFFF;">Português</a>
                    </div>
                </header>
            </td>
        </tr>

        <!-- 2. NAVEGACIÓN PRINCIPAL -->
        <tr>
            <td bgcolor="#A3B18A" style="padding: 10px;">
                <nav>
                    <table border="0" width="80%" align="center" cellpadding="5" cellspacing="0">
                        <tr align="center">
                            <td><a href="index.html" style="color: #FFFFFF; font-weight: bold; text-decoration: none;">Inicio</a></td>
                            <td><a href="panaderia.html" style="color: #FFFFFF; font-weight: bold; text-decoration: none;">Panadería</a></td>
                            <td><a href="empanadas.html" style="color: #FFFFFF; font-weight: bold; text-decoration: none;">Empanadas</a></td>
                            <td><a href="pasteleria-bolleria.html" style="color: #FFFFFF; font-weight: bold; text-decoration: none;">Pastelería y Bollería</a></td>
                            <td><a href="contacto.html" style="color: #FFFFFF; font-weight: bold; text-decoration: none;">Contacto</a></td>
                        
                        </tr>
                    </table>
                </nav>
            </td>
        </tr>
        
        </table>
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
