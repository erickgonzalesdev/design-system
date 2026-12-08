import { Controller } from "@hotwired/stimulus"

// Arm / capture pattern used by instrument chrome.
//
// <div data-controller="hci--arm"
//      data-hci--arm-armed-value="false"
//      data-hci--arm-frames-value="0">
//   <button data-action="hci--arm#toggle" data-hci--arm-target="arm">Arm</button>
//   <button data-action="hci--arm#capture" data-hci--arm-target="capture">Capture</button>
//   <span data-hci--arm-target="status"></span>
//   <span data-hci--arm-target="frames"></span>
// </div>
export default class extends Controller {
  static targets = ["arm", "capture", "status", "frames"]
  static values = {
    armed: { type: Boolean, default: false },
    frames: { type: Number, default: 0 },
  }

  connect() {
    this.render()
  }

  toggle() {
    this.armedValue = !this.armedValue
    this.dispatch("change", { detail: { armed: this.armedValue } })
  }

  capture() {
    if (!this.armedValue) return
    this.framesValue += 1
    this.dispatch("capture", { detail: { frames: this.framesValue } })
  }

  reset() {
    this.armedValue = false
    this.framesValue = 0
  }

  armedValueChanged() {
    this.render()
  }

  framesValueChanged() {
    this.render()
  }

  render() {
    if (this.hasArmTarget) {
      this.armTarget.textContent = this.armedValue ? "Disarm" : "Arm"
      this.armTarget.classList.toggle("hci-button--accent", this.armedValue)
    }
    if (this.hasCaptureTarget) {
      this.captureTarget.disabled = !this.armedValue
      this.captureTarget.setAttribute("aria-disabled", this.armedValue ? "false" : "true")
    }
    if (this.hasStatusTarget) {
      this.statusTarget.textContent = this.armedValue ? "Armed" : "Safe"
      this.statusTarget.classList.toggle("hci-label--accent", this.armedValue)
      this.statusTarget.classList.toggle("hci-label--muted", !this.armedValue)
    }
    if (this.hasFramesTarget) {
      this.framesTarget.textContent = `FRAMES ${String(this.framesValue).padStart(3, "0")}`
    }
  }
}
