<template>
  <h1>Get Checkbox & radio button</h1>
  <label for="java">Java</label>
  <input type="checkbox" value="java" id="java" v-model="techonology">

  <label for="php">Php</label>
  <input type="checkbox" value="php" id="php" v-model="techonology">

  <label for="node">Node</label>
  <input type="checkbox" value="node" id="node" v-model="techonology">
  <br />
  <br />
  <h3>techonology</h3>
  <label for="students">Students</label>
  <input type="radio" value="students" v-model="who" name="hello" id="students">
  <br>
  <label for="devloper">devloper</label>
  <input type="radio" value="devloper" v-model="who" name="hello" id="devlpter">
  <br>
  <h4>Select techonology {{ techonology }}</h4>
  <h3>Select radio:{{ who }}</h3>
</template>
<script>
export default {
  name: 'button',
  data() {
    return {
      techonology: [],
      who: null
    }
  }
}
</script>
