<template>
  <header class="bg-gray-900 text-[#34d399] shadow-md fixed top-0 left-0 w-full z-50">
    <div class="max-w-7xl mx-auto flex justify-between items-center px-4 py-4 md:px-6">
      <div class="flex items-center space-x-2">
        <i class="fa-solid fa-utensils text-green-400 text-2xl"></i>
        <h1 class="text-2xl font-bold"><a href="http://localhost:5173/">Kitchen Stuff</a></h1>
      </div>
      <button class="md:hidden text-2xl focus:outline-none z-50" @click="open = !open">
        <i :class="open ? 'fas fa-times' : 'fas fa-bars'"></i>
      </button>
      <nav :class="[
        open ? 'translate-x-0' : 'translate-x-full',
        'fixed top-0 right-0 h-full w-3/4 bg-gray-900 transform transition-transform duration-300 ease-in-out z-50 md:static md:h-auto md:w-auto md:translate-x-0 md:bg-transparent'
      ]">
        <ul class="flex flex-col md:flex-row md:items-center gap-6 md:gap-4 px-6 py-10 md:p-0">
          <li v-for="link in links" :key="link.name">
            <router-link :to="link.link" class="text-lg hover:text-green-400 transition" @click="open = false">
              {{ link.name }}
            </router-link>
          </li>
          <li class="relative flex items-center">
            <a href="/card" class="flex items-center">
              <i class="fa fa-shopping-cart text-2xl text-blue-600"></i>

              <span v-if="CartCount > 0"
                class="absolute -top-1 -right-2 bg-red-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {{ CartCount }}
              </span>
            </a>
          </li>

          <li>
            <a href="/login" class="bg-green-500 text-white text-sm px-4 py-1.5 rounded hover:bg-green-600 transition">
              Login
            </a>
          </li>
        </ul>
      </nav>
    </div>
    <div v-if="open" class="fixed inset-0 bg-black/50 backdrop-blur-sm md:hidden z-40" @click="open = false"></div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'


const CartCount = ref(0)

function updateCartCount() {

  const cart = JSON.parse(localStorage.getItem("cart") || "[]")
  CartCount.value = cart.length
}

onMounted(() => {
  updateCartCount()
})

window.addEventListener("storage", updateCartCount)
const links = [
  { name: 'Home', link: '/' },
  { name: 'About', link: '/about' },
  { name: 'Contact', link: '/contact' },
]
</script>

<style scoped>
body {
  overflow-x: hidden;
}

body {
  padding-top: 64px;
}
</style>
