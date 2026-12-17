import './style.css'
import '@fontsource/archivo-black'
import "@google/model-viewer"
import "./contact.js"
import { createIcons, Menu, Sun, Moon, Volume2, VolumeX } from 'lucide'
import { gsapAnimations } from './gsap.js'

createIcons({ icons: { Menu, Sun, Moon, Volume2, VolumeX } })

// Thème clair / sombre mémorisé
const LIGHT = 'nord'
const DARK = 'black'
const toggle = document.querySelector('.theme-controller')

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
const theme = localStorage.getItem('theme') ?? (prefersDark ? DARK : LIGHT)

document.documentElement.setAttribute('data-theme', theme)

if (toggle) {
  toggle.checked = theme === DARK
  toggle.addEventListener('change', () => {
    const next = toggle.checked ? DARK : LIGHT
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
  })
}

const audio = new Audio('./src/assets/audio/musique.mp3');
audio.loop = true;
audio.volume = 0.2;

const toggleSon = document.getElementById('toggle-son');

if (toggleSon) {
  const sonActif = sessionStorage.getItem('sonActif') === 'true';
  toggleSon.checked = sonActif;

  if (sonActif) {
    audio.play().catch(() => {
      // Si le navigateur bloque l'autoplay au changement de page, on remet la case à off
      toggleSon.checked = false;
      sessionStorage.setItem('sonActif', 'false');
    });
  }

  toggleSon.addEventListener('change', async () => {
    if (toggleSon.checked) {
      try {
        await audio.play();
        sessionStorage.setItem('sonActif', 'true');
      } catch (err) {
        console.error('Lecture audio bloquée :', err);
        toggleSon.checked = false;
        sessionStorage.setItem('sonActif', 'false');
      }
    } else {
      audio.pause();
      sessionStorage.setItem('sonActif', 'false');
    }
  });
}


gsapAnimations()