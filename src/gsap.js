import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin)

export function gsapAnimations() {
  gsap.from(".navbar", { y: -50, opacity: 0, duration: 0.6 })

  if (document.querySelector(".hero")) {
    heroAnimations()
  }

  if (document.querySelector("#lancement")) {
    lancementAnimations()
  }

  if (document.querySelector("#concept")) {
    jeuAnimations()
  }
}

/* ---------- ACCUEIL ---------- */

function heroAnimations() {
  // ScrollTrigger : parallaxe de l'image du hero (pilotée par le défilement)
  gsap.fromTo(
    ".hero-img",
    { yPercent: -8, scale: 1.2 },
    {
      yPercent: 8,
      scale: 1.2,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    }
  )

  // Éléments cachés avant le début de la timeline
  gsap.set([".hero-title", ".hero-text", ".hero-cta"], { autoAlpha: 0 })
  gsap.set("#hero-rope", { drawSVG: "0%" })

  // On attend la police pour que SplitText mesure correctement le titre
  document.fonts.ready.then(() => {
    const split = SplitText.create(".hero-title", { type: "chars" })
    gsap.set(".hero-title", { autoAlpha: 1 })

    // Timeline : titre lettre par lettre, corde SVG, texte, bouton
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

    tl.from(split.chars, {
      yPercent: 100,
      opacity: 0,
      duration: 0.8,
      stagger: 0.04,
    })
      .to("#hero-rope", { drawSVG: "100%", duration: 1 }, "-=0.3")
      .fromTo(
        ".hero-text",
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6 },
        "-=0.5"
      )
      .fromTo(
        ".hero-cta",
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.5 },
        "-=0.3"
      )
  })
}

function lancementAnimations() {
  // ScrollTrigger : titre, trait et cartes de la section Lancement
  gsap
    .timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: { trigger: "#lancement", start: "top 80%" },
    })
    .from("#lancement h2", { x: -30, opacity: 0, duration: 0.6 })
    .from(
      ".lancement-line",
      { scaleX: 0, transformOrigin: "left center", duration: 0.5 },
      "-=0.2"
    )
    .from(
      ".lancement-card",
      { y: 40, opacity: 0, duration: 0.7, stagger: 0.15 },
      "-=0.2"
    )

  // ScrollTrigger : le widget itch.io apparaît quand on arrive dessus
  gsap.from(".lancement-widget", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: { trigger: ".lancement-widget", start: "top 90%" },
  })
}

/* ---------- PAGE DU JEU ---------- */

function jeuAnimations() {
  // Timeline au chargement : titre, trait, paragraphes
  gsap
    .timeline({ defaults: { ease: "power3.out" } })
    .from("#concept h1", { y: 40, opacity: 0, duration: 0.8 })
    .from(
      ".concept-line",
      { scaleX: 0, transformOrigin: "left center", duration: 0.5 },
      "-=0.3"
    )
    .from(
      ".concept-text",
      { y: 30, opacity: 0, duration: 0.7, stagger: 0.15 },
      "-=0.2"
    )

  // ScrollTrigger : l'image se dévoile de haut en bas
  gsap.fromTo(
    ".concept-img",
    { clipPath: "inset(0% 0% 100% 0%)", y: 40 },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      y: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: ".concept-img", start: "top 90%" },
    }
  )

  // ScrollTrigger : parcours (titre, trait, texte, cartes, images)
  gsap
    .timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: { trigger: "#parcours", start: "top 80%" },
    })
    .from("#parcours h2", { x: -30, opacity: 0, duration: 0.6 })
    .from(
      ".parcours-line",
      { scaleX: 0, transformOrigin: "left center", duration: 0.5 },
      "-=0.2"
    )
    .from("#parcours > p", { y: 20, opacity: 0, duration: 0.6 }, "-=0.2")
    .from(
      ".parcours-card",
      { y: 50, opacity: 0, duration: 0.7, stagger: 0.2 },
      "-=0.2"
    )
    .from(".parcours-card img", { scale: 1.2, duration: 1, stagger: 0.2 }, "<")

  // ScrollTrigger : contrôles (cartes puis touches qui "s'enfoncent")
  gsap
    .timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: { trigger: "#controles", start: "top 80%" },
    })
    .from("#controles h2", { x: -30, opacity: 0, duration: 0.6 })
    .from(
      ".controles-line",
      { scaleX: 0, transformOrigin: "left center", duration: 0.5 },
      "-=0.2"
    )
    .from(
      ".controle-item",
      { y: 40, opacity: 0, duration: 0.7, stagger: 0.15 },
      "-=0.2"
    )
    .from(
      ".controle-item kbd",
      { scale: 0.6, opacity: 0, duration: 0.5, ease: "back.out(2)", stagger: 0.06 },
      "-=0.5"
    )
}