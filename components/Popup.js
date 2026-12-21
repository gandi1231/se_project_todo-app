class Popup {
  constructor({ popupSelector }) {
    this.popupElement = document.querySelector(popupSelector);
    this.PopupClosebtn = this.popupElement.querySelector(".popup__close");
  }

  handleEscapeClose = (evt) => {
    if (evt.key === "Escape") {
      this.close();
    }
  };

  open() {
    this.popupElement.classList.add("popup_visible");
    document.addEventListener("keyup", this.handleEscapeClose);
  }
  close() {
    this.popupElement.classList.remove("popup_visible");
    document.removeEventListener("keyup", this.handleEscapeClose);
  }
  setEventListeners() {
    this.popupElement.addEventListener("mousedown", (evt) => {
      if (
        evt.target.classList.contains("popup__close") ||
        evt.target === this.popupElement
      ) {
        this.close();
      }
    });
  }
}
export default Popup;
