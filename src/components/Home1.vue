<template>
  <h2>Home components</h2>
  <students :name="name" />
  <teacher :name="name" />
</template>
<script>
import students from './students.vue';
import teacher from './teacher.vue';

export default{
  name:'Home',
  data()
  {
    return{
      name:'jany'
    }
  },
  components:{
    students,
    teacher
  }
}
</script>
<style>
*{
  color: orange;
}
</style>