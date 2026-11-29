class footer extends HTMLElement {
    //Definimos que se ejecute cuando el componente se inserte
    connectedCallback() { 
        //Insertamos el contenido HTML
        this.innerHTML = `
        <footer class="bg-success text-white text-center p-3">
            <p class="mb-0">&copy; 2026 Panadería Migas Amigas — Negocio Familiar de Frontera.</p>
        </footer>
        `;
    }
}
//Asociamos la etiqueta como un elemento propio
customElements.define('mi-footer', footer);
