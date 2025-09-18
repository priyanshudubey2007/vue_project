<template>
  <h1 v-on:mousemove="getconsole()">Event componants</h1>
  <button v-on:click="getdata('button click1')">click me</button>
  <button v-on:dblclick="getdata('double click')">click me</button>

</template>
<script>
export default{
  name :'event',
  methods:
  {
    getdata(data)
    {
      alert(data)
    },
    getconsole()
    {
      console.log('function click to event');
      
    }
  }
}
</script>