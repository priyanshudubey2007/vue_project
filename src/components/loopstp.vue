<template>
  <ul>
    <li v-for="(item, index) in techonology" :key="index">
      {{ item }}
    </li>
  </ul>
  <ul>
    <li v-for="(item, index) in user" :key="index">
     name: {{ user.name }} and email: {{ user.email }}
    </li>
  </ul>
</template>
<script setup>
import { ref } from 'vue';
const techonology = ref(['html','css','java','python'])

const user = ref([
  { name: 'jon', email: 'jon@gamil.com'},
  { name: 'don', email: 'don@gamil.com' },
  { name: 'codex', email: 'codex@gamil.com' },
  { name: 'jany', email: 'jany@gamil.com' }
])
</script>
<style>
*{
  color: orange;
}
</style>