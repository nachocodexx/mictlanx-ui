/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Composables
import { createVuetify, type ThemeDefinition } from 'vuetify'


// 1. Define your custom palette
const mictlanXTheme: ThemeDefinition = {
  dark: false,
  colors: {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    primary: '#00ABDC',      // Your Cyan Blue
    secondary: '#102A3A',    // Your Dark Navy
    
    // Custom structural colors
    'side-menu': '#F5F5F5',  // Light Gray for panels/drawers
    'input-bg': '#D9D9D9',   // The specific gray for inputs
    'text-gray': '#898989',  // For placeholders/subtitles
    
    // Standard status overrides (optional)
    error: '#B00020',
    info: '#2196F3',
    success: '#4CAF50',
    warning: '#FB8C00',
  },
}




// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'mictlanXTheme',
    themes: {
      mictlanXTheme,
    },
  },
})
