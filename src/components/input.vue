<template>
  <h2> Get input toturial</h2>
  <input type="text" placeholder="Enter email" v-model="email">
  <br>
  <input type="text" placeholder="Enter password" v-model="password">
  <br>
  <button v-on:click="getdata()" type="button">Submit</button>

</template>
<script>
export default{
  name:'input', 
  data()
  {
    return{
      email:null,
      password:null
    }
  },
  methods:{
    getdata()
    {
      console.log("value",this.email,this.password);
      
    }
  }
}
</script>
<style>
*P{
  color: orange;
}
</style>