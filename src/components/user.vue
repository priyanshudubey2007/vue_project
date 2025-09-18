<template>
  <h2>clild components</h2>
  <button v-on:click="getuser(username)">click me</button>
</template>
<script>
export default{
  name:'user',
  data()
  {
    return{
      username:'priyanshu'
    }
  },
  props:{
    getuser: Function
  }
}
</script>
<style>
h2{
  color: black;
}
</style>