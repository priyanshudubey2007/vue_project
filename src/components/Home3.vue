<template>
  <h1>Parent components</h1>
  <user :getuser="getusername" />
</template>
<script>
import user from './user.vue';
export default{
  name:'Home3',
  components:{
    user
  },
  methods:{
    getusername(name){
      alert(name)
    }
  }

}
</script>