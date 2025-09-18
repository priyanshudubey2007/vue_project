<template>
  <h2>For loop and list</h2>
  <ul>
    <li v-for="item in techonology" :key="item">
      {{ item }}
    </li>
  </ul>
  <br><br>
  <ul>
    <li v-for="item in user" :key="item.email">
      Name is :> {{ item.name }} and email:>  {{ item.email }}
    </li>
  </ul>
</template>
<script>
export default{
  name:'loop',
  data()
  {
    return{
      techonology:['html','css','java','python'],
      user:[{
        name:"jon",
        email:"jon@gamil.com"
      },
      {
        name: "codex",
        email: "codex@gamil.com"
      },
      {
        name: "doy",
        email: "doy@gamil.com"
      }
  ]
    }
  }

}
</script>