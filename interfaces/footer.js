class footer extends HTMLElement {
    //Definimos que se ejecute cuando el componente se inserte
    connectedCallback() { 
        //Insertamos el contenido HTML
        this.innerHTML = `
        <footer class="footer-principal">
            <p>&copy; 2026 Panadería Migas Amigas — Negocio Familiar de Frontera.</p>
        </footer>
        `;
    }
}
//Asociamos la etiqueta como un elemento propio
customElements.define('mi-footer', footer);
