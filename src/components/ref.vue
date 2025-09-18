<template>
  <h1>Ref in vue js</h1>
  <input type="text" ref="input">
  <button v-on:click="getdata">click me</button>
</template>
<script>
export default{
  name:'ref',
  methods: {
    getdata()
    {
      this.$refs.input.focus();
      let val = this.$refs.input.value;
      console.log(val);
      this.$refs.input.style.color='yellow';

      
    }
  }
}
</script>
