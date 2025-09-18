<template>
  <div class="user">
    <h3>{{ data.name }}</h3>
    <h3>{{ data.email }}</h3>
    <button v-on:click="getdata()">click me</button>
  </div>
</template>

<script>
export default {
  name:'Reause',
  props:{
    data:Object,
    getdata:Function
  }
}
</script>
<style>
.user{
  background-color: powderblue;
  padding: 10px;
  border-bottom: 1px solid;
  margin-bottom: 20px;
}
</style>