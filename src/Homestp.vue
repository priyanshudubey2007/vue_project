<template>
  <ul>
    <li v-for="item in user" :key="item.name">
      <Reause :data="item" :getdata ="() => getdata(item.name)" />

    </li>
  </ul>
</template>
<script setup>
import { ref } from 'vue';
import Reause from './Reause.vue';

const user = ref ([
  { name: 'priyanshu', email: 'priayanshu@gamil.com' },
  { name: 'piyush', email: 'piyush@gamil.com' },
  { name: 'ujwal', email: 'ujwal@gamil.com' },
  { name: 'Ayush', email: 'Ayush@gamil.com' },  
]);
function getdata(name){
  alert(name + 'clicked');
}
</script>