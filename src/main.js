import { ViteSSG } from 'vite-ssg/single-page'
import App from './App.vue'

import './styles/tokens.css'
import './styles/components.css'
import './styles/landing.css'
import './styles/effects.css'

// Pré-renderiza a página no build (HTML completo) e hidrata no navegador.
export const createApp = ViteSSG(App)
