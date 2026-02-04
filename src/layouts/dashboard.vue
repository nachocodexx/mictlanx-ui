<template>
  <v-app>
    <v-navigation-drawer
      v-model="drawer"
      color="side-menu"
      class="border-none"
      width="260"
    >
      <div class="d-flex flex-column h-100">
      <div class="d-flex justify-center py-8">
        <v-img
          src="@/assets/logo.svg"
          alt="Logo"
          width="100"
          max-width="100"
          class="rounded-circle elevation-0"
        ></v-img>
      </div>

      <v-list class="px-4">
        <v-list-item
          v-for="(item, i) in menuItems"
          :key="i"
          :to="item.to"
          :value="item.text"
          rounded="lg"
          class="mb-1"
          active-class="bg-secondary text-white"
        >
          <template v-slot:prepend>
            <v-icon :icon="item.icon" class="mr-3"></v-icon>
          </template>
          <v-list-item-title class="font-weight-medium">
            {{ item.text }}
          </v-list-item-title>
        </v-list-item>
      </v-list>

      <!-- <template v-slot:append> -->
        <div class="px-6 py-6">
          <!-- <div class="d-flex align-center text-caption text-grey-darken-1 mb-2">
            <v-icon icon="mdi-cloud" class="mr-2" size="small"></v-icon>
            Storage
          </div> -->
          <v-progress-linear
            model-value="43"
            color="primary"
            height="16"
            rounded
            bg-color="grey"
          ></v-progress-linear>
          <div class="text-caption text-center mt-2 font-weight-medium">
            1.56 GB / 2 GB
          </div>
        </div>
      <!-- </template> -->

      </div>
    </v-navigation-drawer>

    <v-app-bar flat color="side-menu" height="80" class="px-4">
      <v-spacer></v-spacer>
      <v-text-field
        placeholder="Search in the underworld"
        prepend-inner-icon="mdi-magnify"
        variant="solo-filled"
        flat
        rounded="xl"
        bg-color="side-menu"
        hide-details
        density="comfortable"
        style="max-width: 500px; width: 100%"
        class="text-body-2"
      ></v-text-field>
      <v-spacer></v-spacer>

      <div class="d-flex align-center gap-2">
        <v-btn icon color="grey-darken-1">
          <v-badge content="10" color="red" dot>
            <v-icon>mdi-bell</v-icon>
          </v-badge>
        </v-btn>
        
        <v-btn icon="mdi-help-circle" color="grey-darken-1"></v-btn>
        <v-btn icon="mdi-cog" color="grey-darken-1" class="mr-2"></v-btn>

        
        <v-menu min-width="280" width="300" offset="10">
          <template v-slot:activator="{ props }">
             <v-avatar
                v-bind="props"
                size="45"
                class="cursor-pointer border border-opacity-25"
                color="secondary"
              >
                <v-img :src="mictlanxStore.getUser()?.profile_photo || `https://ui-avatars.com/api/?name=${mictlanxStore.getUser()?.first_name}+${mictlanxStore.getUser()?.last_name}&background=B71C1C&color=fff`"></v-img>
              </v-avatar>
          </template>

          <v-card rounded="lg" elevation="4" class="mt-2">
            <v-card-text class="text-center pt-6 pb-2">
                
                <v-avatar size="80" class="mb-3 border">
                     <v-img :src="mictlanxStore.getUser()?.profile_photo || `https://ui-avatars.com/api/?name=${mictlanxStore.getUser()?.first_name}+${mictlanxStore.getUser()?.last_name}&background=B71C1C&color=fff`"></v-img>
                </v-avatar>

                <h3 class="text-subtitle-1 font-weight-bold">Hi, {{ mictlanxStore.getUser()?.first_name }} {{ mictlanxStore.getUser()?.last_name }}</h3>
                <a href="#" class="text-caption text-grey text-decoration-none mb-6 d-block hover-underline">
                    View profile
                </a>

                <div class="d-flex flex-column gap-2 px-4">
                    <v-btn 
                        block 
                        rounded="pill" 
                        variant="flat" 
                        color="grey-lighten-3" 
                        class="text-body-2 font-weight-medium mb-2 text-capitalize"
                        height="40"
                    >
                        Subscription
                    </v-btn>

                    <v-btn 
                        block 
                        rounded="pill" 
                        variant="flat" 
                        color="grey-lighten-3" 
                        class="text-body-2 font-weight-medium mb-2 text-capitalize"
                        height="40"
                    >
                        Settings
                    </v-btn>

                    <v-btn 
                        block 
                        rounded="pill" 
                        variant="flat" 
                        color="grey-lighten-3" 
                        class="text-body-2 font-weight-medium mb-2 text-capitalize"
                        height="40"
                        @click="handleLogout"
                    >
                        Sign out
                    </v-btn>
                </div>
            </v-card-text>

            <div class="d-flex align-center bg-grey-lighten-4 mt-2" style="height: 48px;">
                <div class="bg-primary h-100 d-flex align-center justify-center px-4" style="width: 45%;">
                     <v-icon color="white" icon="mdi-cloud" size="small" class="mr-2"></v-icon>
                     <span class="text-white font-weight-bold text-caption">20%</span>
                </div>
                <div class="pl-3 text-caption font-weight-medium text-grey-darken-2">
                    of 2TB used
                </div>
            </div>
          </v-card>
        </v-menu>
        <!-- <v-avatar size="45" class="cursor-pointer border">
          <v-img src="https://ui-avatars.com/api/?name=Dr+Nacho&background=102A3A&color=fff"></v-img>
        </v-avatar> -->

      </div>
    </v-app-bar>

    <v-main class="bg-x" style="height: 100vh; overflow: hidden;">
      <v-container fluid class="h-100 d-flex flex-column px-0 py-0">
        <router-view />
      </v-container>
    </v-main>

    <!-- <v-snackbar
      v-model="showSnackbar"
      color="error"
      timeout="4000"
      location="bottom right"
    >
      {{ authStore.error }}
      <template v-slot:actions>
        <v-btn variant="text" @click="showSnackbar = false">Close</v-btn>
      </template>
    </v-snackbar> -->
  </v-app>
</template>

<style lang="sass" scoped>

</style>

<script lang="ts" setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import { useMictlanXStore } from '@/stores/mictlanx'


const router        = useRouter()
const authStore     = useAuthStore()
const mictlanxStore = useMictlanXStore()
// State
const drawer = ref(true)
const showSnackbar = ref(false)


// Navigation Data
const menuItems = [
  { text: 'Home', icon: 'mdi-home', to: {'name': 'Dashboard', params: {nodeId: ""}} },
  { text: 'Shared with me', icon: 'mdi-account-group', to: '/shared' },
  { text: 'Recent', icon: 'mdi-clock-time-four-outline', to: '/recent' },
  { text: 'Favorites', icon: 'mdi-heart', to: '/favorites' },
  { text: 'Trash', icon: 'mdi-delete', to: '/trash' },
  { text: 'Storage', icon: 'mdi-cloud', to: '/storage' },
]

const handleLogout = async () => {
  const isSingOut =  await authStore.logout();

  if (isSingOut) {
    router.push('/')
  } else {
    showSnackbar.value = true
  }
}



</script>