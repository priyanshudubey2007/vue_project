<template>
  <h2>{{ getname() }}</h2>
  <h2>{{ email }}</h2>
  <h2>{{ getdata('hello coder') }}</h2>
  <h2>{{ getData() }}</h2>
</template>
<script setup>
import { ref } from 'vue';{}

const email = ref('priysnshudubey@gmail.com')

const getname = () =>{
  return 'Piush'
}

const getdata = (index) => {
  return index
}

const getData = () => {
  return{
    email:email.value,
    id:454656454343
  }
}
</script>