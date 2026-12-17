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

gsapAnimations()