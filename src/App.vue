<!-- <script setup>
import Navbar from './components/Navbar.vue'
import footer from './components/footer.vue'
import { RouterLink, RouterView } from 'vue-router'

</script>

<template>
  <Navbar />
  <footer />
    <div id="app">
      <RouterView />
    </div>

</template> -->


<script setup>
import Navbar from './components/Navbar.vue'
import Footer from './components/footer.vue'   // Capital F
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <Navbar />

  <div id="app" class="flex flex-col min-h-screen">
    <RouterView class="flex-grow" />
    <Footer /> <!-- Capital F -->
  </div>
</template>
