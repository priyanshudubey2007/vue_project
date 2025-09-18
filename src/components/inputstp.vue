<template>
  <h2>Get input toturial</h2>
  <input type="text" placeholder="Enter email" v-model="email">
  <br>
  <input type="password" placeholder="password" v-model="password">
  <br>
  <button v-on:click="getdata">Submit</button>
</template>
<script setup>
import {ref} from 'vue'

const email = ref(null)

const password = ref(null)
 function getdata(){
  console.log('value',email.value,password.value);
  
 }
</script>
<style>
*{
  color: orange;
}
</style>