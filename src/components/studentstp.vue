<template>
  <h2>students name is:{{ name }} </h2>
</template>
<script setup>
defineProps({
  name:string
})
</script>