<template>
  <h1 @mousemove="getConsole">Event components</h1>
  <button @click="getData('button click1')">Click me</button>
  <button @dblclick="getData('double click')">Click me</button>
</template>

<script setup>
function getData(data) {
  alert(data);
}

function getConsole() {
  console.log('function click to event');
}
</script>


