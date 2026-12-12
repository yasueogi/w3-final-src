import gsap from "gsap"

export function gsapAnimations() {
  gsap.from(".navbar", { y: -50, opacity: 0, duration: 0.6 })
}