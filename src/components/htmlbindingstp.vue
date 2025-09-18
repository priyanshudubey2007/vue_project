<template>
  <h1>{{ text}}</h1>
  <div v-html="tag1"></div>
  <div v-html="tag2"></div>
</template>
<script setup>
import { ref } from 'vue';
 
 const text = ref('hello coder');
 const tag1 = ref('<h2>hello coder</h2>');
 const tag2 = ref("<h2>hello coder</h2>")
</script>
<style>
*{
  color: orange;
}
</style>