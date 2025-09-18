<template>
  <div>
    <label for="fname">Firstname</label><br />
    <input v-model="first" id="fname" type="text" placeholder="Enter your Firstname" @input="fnameError = ''" />
    <p v-if="error1">{{ error1 }}</p>

    <label for="lname">Lastname</label><br />
    <input v-model="last" id="lname" type="text" placeholder="Enter your Lastname" @input="lnameError = ''" />
    <span id="lname-error" style="color: red; font-size: 12px;">{{ lnameError }}</span><br />

    <label for="age">Age</label><br />
    <input v-model="age" id="age" type="text" placeholder="age" @input="ageError = ''" />
    <span id="age-error" style="color: red; font-size: 12px;">{{ ageError }}</span><br />

    <label for="gender">Gender</label><br />
    <select v-model="gender" id="gender" @change="genderError = ''">
      <option value="">Select Gender</option>
      <option value="Male">Male</option>
      <option value="Female">Female</option>
      <option value="Other">Other</option>
    </select><br />
    <span id="gender-error" style="color: red; font-size: 12px;">{{ genderError }}</span><br />

    <button @click="handleSubmit">{{ edits !== null ? "Update" : "Submit" }}</button>
  </div>

  <table>
    <thead>
      <tr>
        <th>Firstname</th>
        <th>Lastname</th>
        <th>Gender</th>
        <th>Age</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(person, index) in persons" :key="index">
        <td>{{ person.firstname }}</td>
        <td>{{ person.lastname }}</td>
        <td>{{ person.gender }}</td>
        <td>{{ person.age }}</td>
        <td>
          <button @click="deletePerson(index)">Delete</button>
          <button @click="editPerson(index)">Edit</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";

const first = ref("");
const last = ref("");
const age = ref("");
const gender = ref("");
const edits = ref(null);

const fnameError = ref("");
const lnameError = ref("");
const ageError = ref("");
const genderError = ref("");

const error1 = ref('')

const persons = ref([]);

// Load from localStorage on mount
onMounted(() => {
  const stored = localStorage.getItem("data");
  if (stored) {
    persons.value = JSON.parse(stored);
  }
});

// Watch persons and update localStorage
watch(persons, (newVal) => {
  localStorage.setItem("data", JSON.stringify(newVal));
}, { deep: true });

function handleSubmit() {
  // Validation
  if (first.value.trim() === "") {
    error1.value = "Plese........."
    return;
  }
  if (last.value.trim() === "") {
    lnameError.value = "Please enter your lastname";
    return;
  }
  if (age.value.trim() === "") {
    ageError.value = "Please enter your age";
    return;
  }
  if (gender.value === "") {
    genderError.value = "Please enter your gender";
    return;
  }

  const person = {
    firstname: first.value.trim(),
    lastname: last.value.trim(),
    age: age.value.trim(),
    gender: gender.value,
  };

  if (edits.value !== null) {
    persons.value[edits.value] = person;
    edits.value = null;
  } else {
    persons.value.push(person);
  }

  // Clear inputs and errors
  first.value = "";
  last.value = "";
  age.value = "";
  gender.value = "";

  fnameError.value = "";
  lnameError.value = "";
  ageError.value = "";
  genderError.value = "";
}

function deletePerson(index) {
  if (confirm("Will you delete it?")) {
    persons.value.splice(index, 1);
  }
}

function editPerson(index) {
  const person = persons.value[index];
  first.value = person.firstname;
  last.value = person.lastname;
  age.value = person.age;
  gender.value = person.gender;
  edits.value = index;
}
</script>

<style scoped>
/* Container style */
div {
  max-width: 400px;
  margin: 2rem auto;
  padding: 2rem;
  background: rgba(25, 25, 40, 0.8);
  border-radius: 12px;
  box-shadow: 0 0 20px rgba(0, 255, 200, 0.5);
  backdrop-filter: blur(10px);
}

/* Labels & inputs styling */
label {
  display: block;
  margin: 1rem 0 0.2rem;
  color: #a0f;
  font-family: 'Segoe UI', sans-serif;
}

input,
select {
  width: 100%;
  padding: 0.6rem;
  margin-bottom: .4rem;
  border: 1px solid #444;
  border-radius: 6px;
  background: rgba(0, 0, 0, 0.5);
  color: #cee;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.3s, box-shadow 0.3s;
}

input:focus,
select:focus {
  border-color: #0ff;
  box-shadow: 0 0 8px rgba(0, 255, 255, 0.6);
}

/* Error message styling */
span[id$="-error"] {
  color: #f55;
  font-size: 0.85rem;
  min-height: 1.2em;
  display: block;
}

/* Submit button style */
button {
  width: 100%;
  padding: 0.8rem;
  margin-top: 1rem;
  background: linear-gradient(90deg, #0ff, #0f0);
  border: none;
  color: #000;
  font-weight: bold;
  font-size: 1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s, box-shadow 0.3s;
}

button:hover {
  background: linear-gradient(90deg, #0f0, #0ff);
  box-shadow: 0 0 15px rgba(0, 255, 255, 0.7);
}
</style>
