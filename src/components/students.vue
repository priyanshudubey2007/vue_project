<template>
  <h2>students name is: {{ name }}</h2>
</template>
<script>
export default{
  name:'students',
  props:{
    name:String
  }
}
</script>