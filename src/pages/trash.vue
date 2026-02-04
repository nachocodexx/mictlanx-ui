<script lang="ts" setup>
    //
    definePage({
        name: 'Trash',
        meta: {
            requiresAuth: true,
            layout: 'dashboard',
        },
    });
</script>
<template>
    <v-container class="fill-height d-flex align-center" max-width="900">
        <h1>Trash Page</h1>
    </v-container>
</template>