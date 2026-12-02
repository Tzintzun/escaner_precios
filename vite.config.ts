import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import {VitePWA} from "vite-plugin-pwa"
import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(),
    VitePWA({
      registerType:"autoUpdate",
      includeAssets:"favoicon.ico",
      manifest:{
        name:"Dona's Store",
        short_name:"Dona tienda",
        description:"Consulta y registro de productos",
        start_url:"/",
        display:"standalone",
        background_color:"#fdf2f8",
        theme_color:"#ec4899",
        icons:[
          { src: "icono-192.png", sizes: "192x192", type: "image/png" },
          { src: "icono-512.png", sizes: "512x512", type: "image/png" }
        ]

      }
    }),
    tailwindcss()
  ],
})
