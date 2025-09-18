<template>
  <h2>Two say binding</h2>
  <input type="text" v-model="count" />
  <h2>{{ count }}</h2>
</template>
<script>
export default{
  name:'binding',
  data()
  {
    return{
      count:10
    }
  }
}
</script>