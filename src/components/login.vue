<!-- <template>
  <div class="bg-white w-full flex mt-20">
    <div class="w-[40%] bg-gray-50 p-6 border-r flex flex-col justify-between">
      <div>
        <div class="flex justify-between items-center mb-6">
          <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="Profile"
            class="w-20 h-20 rounded-full" />
        </div>

        <ul class="space-y-4 text-gray-700 text-xs font-medium mb-6">
          <li class="hover:text-blue-600 cursor-pointer">🏠 Home</li>
          <li class="hover:text-blue-600 cursor-pointer">❤️ Wishlist</li>
          <li class="hover:text-blue-600 cursor-pointer">📦 Orders</li>
          <li class="hover:text-blue-600 cursor-pointer">🛒 Cart</li>
          <li class="hover:text-blue-600 cursor-pointer">⭐ Rating</li>
        </ul>
      </div>

      <fieldset class="border-2 border-teal-400 p-6 rounded-xl shadow-md bg-gradient-to-br from-white to-gray-50">
        <legend class="px-3 py-1 text-lg font-semibold text-teal-600 bg-teal-100 rounded-md shadow-sm">
          Personalia:
        </legend>

        <h2 class="text-2xl font-bold mb-3 text-gray-800 border-b border-gray-200 pb-2">
          🍳 Kitchen Essentials
        </h2>

        <p class="text-gray-600 mb-4 leading-relaxed">
          A kitchen is the heart of every home. To make cooking easy and fun, here are some essential kitchen items:
        </p>

        <ul class="list-none space-y-2 text-base">
          <li><span class="text-teal-500">🔪 Knife Set</span></li>
          <li><span class="text-yellow-500">🍳 Cooking Pan</span></li>
          <li><span class="text-red-500">🍲 Pressure Cooker</span></li>
          <li><span class="text-blue-500">🥣 Mixing Bowls</span></li>
          <li><span class="text-green-500">🥄 Spoons & Ladles</span></li>
        </ul>
      </fieldset>
    </div>

    <div class="w-full p-8  bg-slate-300">
      <h2 class="text-2xl font-bold mb-6 text-gray-800">Login Profile</h2>
      <form class="grid grid-cols-2 gap-4">

        <input v-model="fname" type="text" placeholder="Enter your First Name"
          class="col-span-1 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 " />

        <input v-model="lname" type="text" placeholder="Enter your Last Name"
          class="col-span-1 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />

        <input v-model="email" type="email" placeholder="Enter your Email"
          class="col-span-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />

        <input v-model="phone" type="text" placeholder="Enter your Phone Number"
          class="col-span-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />

        <textarea v-model="address" rows="3" placeholder="Address...."
          class="col-span-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>

        <button type="button" @click="saveProfile"
          class="col-span-2 bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700">
          Save Profile
        </button>
      </form>
    </div>
  </div>
</template>


<script setup>
<!--import { ref } from "vue"

const fname = ref("")
const lname = ref("")
const email = ref("")
const phone = ref("")
const address = ref("")

function saveProfile() {
  console.log("Profile Saved:", {
    fname: fname.value,
    lname: lname.value,
    email: email.value,
    phone: phone.value,
    address: address.value,
  })
}
</script>

<style scoped>
body {
  @apply bg-gray-100 flex items-center justify-center min-h-screen;
}
</style> -->

<script setup>
import { ref, reactive, onMounted } from "vue"

const fname = ref("")
const lname = ref("")
const phone = ref("")
const email = ref("")
const gender = ref("")
const buttonText = ref("Submit")

let editIndex = ref(null)
let persons = ref([])

onMounted(() => {
  const saved = localStorage.getItem("person")
  if (saved) {
    persons.value = JSON.parse(saved)
  }
})

function SavelocalStorage() {
  localStorage.setItem('persons', JSON.stringify(persons.value))
}

function handleSubmit() {
  if (!fname.value || !lname.value || !phone.value || !gender.value || !email.value) {
    alert("Please fill all fields!")
    return
  }

  const newPerson = {
    firstname: fname.value,
    lastname: lname.value,
    phone: phone.value,
    email: email.value,
    gender: gender.value
  }

  if (editIndex.value !== null) {
    persons.value[editIndex.value] = newPerson
    editIndex.value = null
    buttonText.value = "Submit"
  } else {
    persons.value.push(newPerson)
  }

  SavelocalStorage()

  fname.value = ""
  lname.value = ""
  phone.value = ""
  email.value = ""
  gender.value = ""
}

function deletePerson(index) {
  if (confirm("Will you delete it?")) {
    persons.value.splice(index, 1)
  }
}

function editPerson(index) {
  const p = persons.value[index]
  fname.value = p.firstname
  lname.value = p.lastname
  phone.value = p.phone
  email.value = p.email
  gender.value = p.gender
  editIndex.value = index
  buttonText.value = "Update"
}
</script>

<template>
  <div class="flex w-full mt-20  bg-gradient-to-br from-blue-400 to-blue-600">
    <div class=" w-full">
      <div class="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        <div v-for="(p, index) in persons" :key="index"
          class="max-w-sm mx-auto bg-blue-800 rounded-2xl shadow-xl border border-blue-300 hover:shadow-2xl transition duration-300 overflow-hidden">
          <div class="flex justify-center mt-6">
            <img src="https://i.pravatar.cc/150?img=5"
              class="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover" />

          </div>

          <div class="px-6 py-4 text-center">
            <p class="text-blue-200 text-sm mb-1">Your Information</p>
            <h2 class="text-xl font-bold text-white mb-3">
              {{ p.firstname }} {{ p.lastname }}
            </h2>

            <div class="text-left space-y-2 text-blue-100 text-sm">
              <p class="flex items-center gap-2">
                <span class="text-blue-300">📞</span>
                <span class="font-medium">{{ p.phone }}</span>
              </p>
              <p class="flex items-center gap-2">
                <span class="text-blue-300">✉️</span>
                <span class="font-medium">{{ p.email }}</span>
              </p>
              <p class="flex items-center gap-2">
                <span class="text-blue-300">⚧</span>
                <span class="font-medium">{{ p.gender }}</span>
              </p>
            </div>
          </div>

          <div class="px-6 pb-6 flex justify-center gap-4">
            <button @click="editPerson(index)"
              class="px-5 py-2 bg-blue-500 text-white rounded-xl text-sm font-semibold hover:bg-blue-600 transition shadow">
              ✏️ Edit
            </button>
            <button @click="deletePerson(index)"
              class="px-5 py-2 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 transition shadow">
              🗑 Delete
            </button>
          </div>
        </div>
      </div>




      <fieldset
        class="border-2 border-teal-400 p-6 rounded-xl shadow-md bg-gradient-to-br from-white to-gray-50 w-full">
        <legend class="px-3 py-1 text-lg font-semibold text-teal-600 bg-teal-100 rounded-md shadow-sm">
          Personalia:
        </legend>

        <h2 class="text-2xl font-bold mb-3 text-gray-800 border-b border-gray-200 pb-2">
          🍳 Kitchen Essentials
        </h2>

        <p class="text-gray-600 mb-4 leading-relaxed ">
          A kitchen is the heart of every home. To make cooking easy and fun, here are some essential kitchen items:
        </p>
        <ul class="list-none space-y-2 text-base">
          <li><span class="text-teal-500">🔪 Knife Set</span></li>
          <li><span class="text-yellow-500">🍳 Cooking Pan</span></li>
          <li><span class="text-red-500">🍲 Pressure Cooker</span></li>
          <li><span class="text-blue-500">🥣 Mixing Bowls</span></li>
          <li><span class="text-green-500">🥄 Spoons & Ladles</span></li>
        </ul>
      </fieldset>
    </div>
    <div class="w-full bg-white p-6 border border-gray-200 rounded-2xl shadow-lg">
      <h1 class="text-2xl font-bold text-center text-gray-800">Login to Your Account</h1>
      <p class="text-gray-500 text-center mb-6 text-sm">Get access to your Orders, Wishlist and Recommendations</p>

      <div class="mb-4">
        <label class="block text-gray-700 mb-1">Firstname</label>
        <input v-model="fname" type="text" placeholder="Enter Firstname"
          class="w-full border border-gray-300 rounded-lg h-10 px-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 mb-1">Lastname</label>
        <input v-model="lname" type="text" placeholder="Enter Lastname"
          class="w-full border border-gray-300 rounded-lg h-10 px-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 mb-1" for="email">Email</label>
        <input v-model="email" type="email" :autocomplete="mew-email" pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
          placeholder="Enter Email" name="email"
          class="w-full border border-gray-300 rounded-lg h-10 px-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 mb-1">Phone Number</label>
        <input v-model="phone" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="10"
          placeholder="Enter phone Number"
          class="w-full border border-gray-300 rounded-lg h-10 px-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>

      <div class="mb-6">
        <label class="block text-gray-700 mb-1">Gender</label>
        <select v-model="gender"
          class="w-full border border-gray-300 rounded-lg h-10 px-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
      </div>

      <button @click="handleSubmit"
        class="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-300">
        {{ buttonText }}
      </button>
    </div>

  </div>

</template>

<style>
.form-container {
  max-width: 400px;
  margin: auto;
  padding: 20px;
  background: #1e1e2f;
  color: #fff;
  border-radius: 10px;
}

input,
select {
  width: 100%;
  margin: 5px 0 15px;
  padding: 8px;
}

button {
  margin-top: 10px;
  padding: 10px;
}
</style>
