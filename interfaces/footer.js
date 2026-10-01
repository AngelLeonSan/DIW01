class footer extends HTMLElement {
    //Definimos que se ejecute cuando el componente se inserte
    connectedCallback() { 
        //Insertamos el contenido HTML
        this.innerHTML = `<tr>
           <div align="center" style="background-color: #333333; padding: 15px;">
            <footer>
                <p style="color: #FFFFFF; font-size: 12px; margin: 0;">
                    &copy; 2026 Panadería Migas Amigas — Negocio Familiar de Frontera. Todos los derechos reservados.
                </p>
            </footer>
        </div>
        `;
    }
}
//Asociamos la etiqueta como un elemento propio
customElements.define('mi-footer', footer);
