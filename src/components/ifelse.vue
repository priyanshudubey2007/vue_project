<template>
  <h2 v-if="show">If componants</h2>
  <h2 v-else>else condition</h2>
  <button v-on:click="show=!show">click btn</button>
</template>
<script>
export default{
  name:'ifelse',
  data()
  {
    return{
      show:true
    }
  }
}
</script>
<style>
*{
  color: orange;
}
</style>