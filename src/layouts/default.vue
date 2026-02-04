<template>
  <v-main>
    <router-view />
    <v-snackbar 
      v-model="snackbar"
      :color="mictlanXStore.get_color_by_status()"
      :timeout="3000"
      location="bottom"
      elevation="2"
    >
      {{ mictlanXStore.message }}
      <template v-slot:actions>
        <v-btn
          color="white"
          variant="text"
          @click="snackbar = false"
        >
          Close
        </v-btn>
      </template>
    </v-snackbar>
  </v-main>

  <!-- <AppFooter /> -->
</template>

<script lang="ts" setup>
  //
  import { ref, watch } from 'vue';
  import { useMictlanXStore,ResponseStatus } from '@/stores/mictlanx';

  const mictlanXStore = useMictlanXStore();
  const snackbar = ref(false);
  

  watch(
    () => mictlanXStore.message,
    (newMessage) => {
      console.log('MictlanX Store Message changed:', newMessage);
      if (newMessage) {
        snackbar.value = true;
      }
    }
  );

  watch(snackbar, (newVal) => {
    if (!newVal) {
      mictlanXStore.clearError();
      mictlanXStore.clearMessage();
    }
  });

</script>
