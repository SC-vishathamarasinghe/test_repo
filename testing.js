class StaticAlert extends HTMLElement {
  connectedCallback() {
    // Avoid re-rendering if moved in the DOM
    if (this.childNodes.length > 0) return;

    this.innerHTML = `
      <div style="background: yellow; border: 1px solid black; padding: 10px;">
        <strong>Notice:</strong> This is a static web component.
      </div>
    `;
  }
}

customElements.define('static-alert', StaticAlert);