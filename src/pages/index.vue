<script setup lang="ts">
import { useMictlanXStore, type AuthAttemptDTO } from '@/stores/mictlanx'
import { useRouter } from 'vue-router'
import { ref } from 'vue'


definePage({
  meta: {
    title: 'MictlanX - Login',
    layout: 'default',
    requiresAuth: false,
  },
})


const mictlanXStore = useMictlanXStore();
const router = useRouter();
// Form Data
const username = ref('');
const password = ref('');
const visible = ref(false);

async function handleLogin() {
  // Your login logic here
  console.log('Logging in...', username.value)
  const payload = {
    username: username.value,
    password: password.value,
    scope: "mictlanx",
    expiration: "3600",
    renew_token: true,
  } as AuthAttemptDTO

  try {
    const response = await mictlanXStore.signIn(payload)
    console.log('Login response:', response)
    // On successful login, redirect to dashboard or home
    await router.push({name:"Dashboard", params: {nodeId: ""}});

  }
  catch (error) {
    console.error('Login error:', error)
  }


  // await authStore.login(...)
}

function handleGoogleLogin() {
  console.log('Google Login Clicked')
}
</script>

<template>
  <v-container class="fill-height bg-background" fluid>
    
    <!-- <div class="text-subtitle-1 text-grey-darken-1 position-absolute top-0 left-0 ma-4">
      MictlanX - Login
    </div> -->

    <v-row class="bg-white" align="center" justify="center">
      <v-col cols="12" sm="8" md="4" lg="3">
        
        <v-card 
          class="elevation-1 rounded-0 px-6 py-8 position-relative" 
          color="side-menu"
          style="overflow: visible;" 
        >
          <div class="logo-container">
            <v-img
              src="@/assets/logo.svg" 
              alt="MictlanX Logo"
              width="120"
              class="mx-auto rounded-circle elevation-0"
            ></v-img>
            </div>

          <div class="mt-12"></div>

          <v-form @submit.prevent="handleLogin">
            
            <v-text-field
              v-model="username"
              placeholder="Username"
              bg-color="input-bg"
              color="primary"
              variant="solo"
              flat
              density="comfortable"
              class="mb-2 rounded-0 custom-input"
            />

            <v-text-field
              v-model="password"
              :append-inner-icon="visible ? 'mdi-eye-off' : 'mdi-eye'"
              :type="visible ? 'text' : 'password'"
              placeholder="Password"
              bg-color="input-bg"
              color="primary"
              variant="solo"
              flat
              density="comfortable"
              @click:append-inner="visible = !visible"
              class="mb-6 rounded-0 custom-input"
            />

            <v-btn
              type="submit"
              block
              color="black"
              size="large"
              rounded="pill"
              class="text-capitalize font-weight-bold mb-4"
              elevation="0"
              :loading="mictlanXStore.isLoading"
              :disabled="mictlanXStore.isLoading"
            >
              LOGIN
            </v-btn>

            <div class="text-center mb-4">
              <a href="#" class="text-primary text-decoration-none text-body-2">
                Forgot your password?
              </a>
            </div>

            <div class="d-flex align-center mb-4">
              <v-divider class="border-opacity-25"></v-divider>
              <span class="mx-3 text-grey">or</span>
              <v-divider class="border-opacity-25"></v-divider>
            </div>

            <v-btn
              block
              color="white"
              size="large"
              rounded="pill"
              class="text-capitalize text-body-2"
              elevation="1"
              @click="handleGoogleLogin"
              :disabled="mictlanXStore.isLoading"
            >
              <template v-slot:prepend>
                <v-img
                  src="@/assets/google.svg"
                  alt="Google Logo"
                  width="20"
                />
                <!-- <v-icon color="red" class="mr-2">mdi-google</v-icon> -->
              </template>
              Sign-in with Google
            </v-btn>

          </v-form>
        </v-card>
      </v-col>
    </v-row>
  
  
  </v-container>
</template>

<style scoped>
/* CSS to handle the floating logo effect */
.logo-container {
  position: absolute;
  top: -60px; /* Pulls the logo up outside the card */
  left: 0;
  right: 0;
  z-index: 10;
}

/* Helper to ensure text inside inputs matches your gray spec */
:deep(.v-field__input) {
    color: #898989 !important; /* text-gray */
}
:deep(.v-field__input::placeholder) {
    color: #898989 !important;
    opacity: 1;
}
</style>