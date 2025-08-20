import { LitElement, html, css } from "lit";
import { customElement } from "lit/decorators.js";

@customElement("my-button")
export class MyButton extends LitElement {
  static styles = css`
    button {
      padding: 0.5rem 1rem;
      border: 1px solid #333;
      background: #eee;
      cursor: pointer;
    }
  `;

  private _handleClick() {
    const ev = new CustomEvent("open-modal", { bubbles: true, composed: true });
    this.dispatchEvent(ev);
  }

  render() {
    return html`
      <button
        id="openButton"
        class="openButton"
        @click=${this._handleClick}
        @keydown=${(e: KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this._handleClick();
          }
        }}
      >
        Open Modal
      </button>
    `;
  }
}
