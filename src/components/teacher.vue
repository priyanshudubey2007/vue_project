<template>
  <h2>teacher name is: {{ name }}</h2>
</template>
<script>
export default{
  name:'teachers',
  props:{
    name:String
  }
}
</script>