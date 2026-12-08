import { Controller } from "@hotwired/stimulus"

// Mode strip for instrument UIs — keeps selection visible (never hover-only).
//
// <div data-controller="hci--mode" data-hci--mode-active-value="EDIT">
//   <button data-hci--mode-target="tab" data-mode="EDIT">EDIT</button>
//   <button data-hci--mode-target="tab" data-mode="SCOPE">SCOPE</button>
//   <span data-hci--mode-target="readout"></span>
// </div>
export default class extends Controller {
  static targets = ["tab", "readout"]
  static values = {
    active: { type: String, default: "" },
  }

  connect() {
    if (!this.activeValue && this.hasTabTarget) {
      this.activeValue = this.tabTargets[0].dataset.mode || ""
    }
    this.render()
  }

  select(event) {
    const mode = event.currentTarget.dataset.mode
    if (!mode) return
    this.activeValue = mode
    this.dispatch("change", { detail: { mode } })
  }

  activeValueChanged() {
    this.render()
  }

  render() {
    this.tabTargets.forEach((tab) => {
      const on = tab.dataset.mode === this.activeValue
      tab.classList.toggle("is-active", on)
      tab.setAttribute("aria-selected", on ? "true" : "false")
    })
    if (this.hasReadoutTarget) {
      this.readoutTarget.textContent = this.activeValue
        ? `MODE · ${this.activeValue}`
        : ""
    }
  }
}
