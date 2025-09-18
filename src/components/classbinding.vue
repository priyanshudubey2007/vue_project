<template>
  <h2>Class binding</h2>
  <h2 :class="applystyle">test class binding</h2>
  <button v-on:click="colorfull=!colorfull">cli for change
    
  </button>
</template>
<script>
export default{
  name:'classbinding',
  data()
  {
    return{
      colorfull:true
    }
  },
  computed:{
    applystyle()
    {
      return{
        green: this.colorfull,
        err: true,
        other:false
      }  
    }
  }
}
</script>