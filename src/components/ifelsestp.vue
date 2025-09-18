<script setup>
import { ref } from 'vue'

const show = ref(true)

function toggleshow() {
  show.value = !show.value
}
</script>

<template>
  <h2 v-if="show">If components</h2>
  <h2 v-else>Else components</h2>
  <button @click="toggleshow">Submit</button>
</template>

<style>
* {
  color: orange;
}
</style>
