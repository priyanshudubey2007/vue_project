<template>
  <h2>Class binding</h2>
  <h2 :class="applystyle">test class binding</h2>
  <button @click="colorfull=!colorfull">click me</button>

</template>
<script setup>
import { computed, ref } from 'vue';

const colorfull = ref(true);

const applystyle  = computed(() => {
  return{
    green:colorfull.value,
    err:true,
    other:false
  }
})
</script>