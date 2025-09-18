<template>
  <h2>Simple Form</h2>
  <label for="email">Email</label>
  <input type="text" id="email" placeholder="Enter email" v-model="email">
  <br><br>

  <label for="password">Password</label>
  <input type="password" id="password" placeholder="Enter password" v-model="password">
  <br><br>

  <button type="button">click me</button>
</template>
<script>
export default{
  name:'sform',
  data()
  {
    return{
      form:{
        email:'',
        password:''
      }
    }
  }
}
</script>