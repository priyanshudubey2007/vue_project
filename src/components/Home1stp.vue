<template>
  <h2>Home components</h2>
  <studentstp :name="name"/>
  <teacherstp :name="name"/>
</template>
<script setup>
import { ref } from 'vue';

import studentstp from './students.vue';
import teacherstp from './teacher.vue';
</script>
<style>
* {
  color: orange;
}
</style>