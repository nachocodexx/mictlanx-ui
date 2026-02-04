/**
 * router/index.ts
 *
 * Automatic routes for `./src/pages/*.vue`
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'
import { setupLayouts } from 'virtual:generated-layouts'
import { routes } from 'vue-router/auto-routes'
import { useAuthStore,type VerifyDTO } from '@/stores/auth'
import { el } from 'vuetify/locale'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: setupLayouts(routes),
})

//  Router middleware

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // Example middleware logic
  const requiresAuth = to.meta.requiresAuth
  console.log(to.meta)

  console.log(`Navigating from ${from.fullPath} to ${to.fullPath} - [requiresAuth: ${requiresAuth}]`)
  const token    = localStorage.getItem('token');
  const secret   = localStorage.getItem('secret');
  const username = localStorage.getItem('username');
  console.log("Auth data:", { token, secret, username });

  if (to.fullPath == "/" && token && secret && username) {
    const isAuthenticated = await authStore.verifyToken({ access_token: token, secret, username } as VerifyDTO)

    if (isAuthenticated) {
      console.log("User already authenticated, redirecting to /dashboard")
      return next(from.fullPath != "/" ? from.fullPath : {name:"Dashboard"})
    }
  }

  if (!requiresAuth ) {

    return next() 
  } 

  else if (!token || !secret || !username) {
    console.log("Missing authentication data, redirecting to home.")
    return next("/")
  } 
  
  else {
    const isAuthenticated = await authStore.verifyToken({ access_token: token, secret, username } as VerifyDTO)

    if (!isAuthenticated) {
      return next("/")
    }
    return next()
  }
  
  

  // next()
})

// Workaround for https://github.com/vitejs/vite/issues/11804
router.onError((err, to) => {
  if (err?.message?.includes?.('Failed to fetch dynamically imported module')) {
    if (localStorage.getItem('vuetify:dynamic-reload')) {
      console.error('Dynamic import error, reloading page did not fix it', err)
    } else {
      console.log('Reloading page to fix dynamic import error')
      localStorage.setItem('vuetify:dynamic-reload', 'true')
      location.assign(to.fullPath)
    }
  } else {
    console.error(err)
  }
})

router.isReady().then(() => {
  localStorage.removeItem('vuetify:dynamic-reload')
})



export default router
