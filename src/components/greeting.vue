<!-- <template>
  <div> -->
    <!-- v-on-click ka short @ -->
    <!-- <form @submit.prevent="getData">
      <label for="name">Name</label>
      <input type="text" id="name" v-model="getName">
      <button>Submit</button>
      <p>{{ msg. }}</p>
    </form>
  </div>
</template>
<script setup>
import { ref } from 'vue'; -->

<!-- // const getName = ref("") // agar ref hai to .value laega -->
<!-- // const msg = ref("")
// const getData = () => {
//   msg.value = getName.value
//   console.log("welocme", msg.value);
// }
// </script> -->

<template>
  <div>
    <form @submit.prevent="getdata">
      <label for="fname">First name</label>
      <input type="text" id="fname" placeholder="Enter Fname" v-model="getvalue">
      <button>submit</button>
    </form>
  </div>
</template>
<script setup>

const getvalue = ref("");

const getData = () => {
  console.log("hello",getvalue.value);
  
}
</script>


