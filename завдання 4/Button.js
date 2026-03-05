class Button {
  constructor(text, border, color, background) {
    this.text       = text;
    this.border     = border;
    this.color      = color;
    this.background = background;
  }
  render() {
    const btn = document.createElement("button");
    btn.textContent      = this.text;
    btn.style.border     = this.border;
    btn.style.color      = this.color;
    btn.style.background = this.background;
    btn.style.padding    = "10px 20px";
    btn.style.margin     = "10px";
    btn.style.cursor     = "pointer";
    btn.style.fontSize   = "16px";

    btn.addEventListener("click", () => {
      console.log("Button Clicked: " + this.text + ". Color of the button: " + this.background);
    });
    document.body.appendChild(btn);
  }
}
class RoundedButton extends Button {
  constructor(text, border, color, background, borderRadius) {
    super(text, border, color, background);
    this.borderRadius = borderRadius;
  }
  render() {
    const btn = document.createElement("button");
    btn.textContent         = this.text;
    btn.style.border        = this.border;
    btn.style.color         = this.color;
    btn.style.background    = this.background;
    btn.style.borderRadius  = this.borderRadius;
    btn.style.padding       = "10px 20px";
    btn.style.margin        = "10px";
    btn.style.cursor        = "pointer";
    btn.style.fontSize      = "16px";
    btn.style.transition    = "box-shadow 0.3s";

    btn.addEventListener("click", () => {
      console.log("Button Clicked: " + this.text + ". Color of the button: " + this.background);
    });

    this.dropShadow(btn);
    document.body.appendChild(btn);
  }
  dropShadow(btn) {
    btn.addEventListener("mouseover", () => {
      btn.style.boxShadow = "4px 4px 10px rgba(0,0,0,0.4)";
    });
    btn.addEventListener("mouseout", () => {
      btn.style.boxShadow = "none";
    });
  }
}