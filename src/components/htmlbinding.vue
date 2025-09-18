<template>
  <h2>{{ text }}</h2>
  <div v-html="tag"></div>
  <div v-html="tag2"></div>
</template>
<script>
export default{
  name:'html',
  data()
  {
    return{
      text:'hello coder',
      tag:'<h1>hello coder</h1>',
      tag2: '<h1>hello coder</h1>'
    }
  }

}
</script>
<style>
*{
  color: orange;
}
</style>