<template>
  <h2>Two-way Binding</h2>
  <input type="text" v-model="count" />
  <h2>{{ count }}</h2>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(10)
</script>
