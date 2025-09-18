<template>
  <div class="h-full w-full bg-gray-100 pt-20 pl-6 pr-6">
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div v-for="card in kitchenItems" :key="card.id"
        class="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ">
        <img :src="card.img" :alt="card.title"
          class="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" />
        <div class="p-4">
          <h2 class="text-lg font-bold text-gray-800">{{ card.title }}</h2>
          <p class="text-sm text-gray-500">{{ card.des }}</p>
          <span class="text-green-600 font-semibold text-xl">{{ card.price }}</span>
          <p class="text-md font-semibold flex items-center gap-2">
            <span class="text-gray-500 line-through">₹{{ card.off }}</span>
            <span class="text-green-600">{{ card.pre }}</span>
          </p>
          <p class="text-green-600 text-sm font-bold">{{ card.offer }}</p>
          <div class="flex justify-between items-center mt-3">
            <button class="bg-[#fb641b] text-white px-3 py-1 rounded-md transition-all duration-500">
              Buy Now
            </button>
            <div class="border px-3 py-1 rounded inline-flex items-center gap-2">
              <!-- <template v-if="card.qty > 0">
                <button @click="removeFromCart(card)" class="px-2 bg-gray-200 rounded">-</button>
                <span>{{ card.qty }}</span>
                <button @click="addToCart(card)" class="px-2 bg-gray-200 rounded">+</button>
              </template> -->
              <button @click="addToCart(card)"
                class="text-white border bg-[#ff9f00] border-gray-500 px-3 py-1 rounded-md">
                Add to card
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue"
// import { useRouter } from "vue-router"

// const router = useRouter()

import knifrImg from '../assets/knifr.jpg'
import panImg from '../assets/pan.jpg'
import lunchImg from '../assets/lunch.webp'
import kukar from '../assets/kukar.webp'
import mixer from '../assets/mixer.webp'
import chapati from '../assets/chapati.webp'
import kadhai from '../assets/kadhai.jpeg'
import chalni from '../assets/chalni.jpeg'
import nap from '../assets/nap.webp'
import plate from '../assets/plate.jpg'
import spoon2 from '../assets/spoon2.jpg'
import glass from '../assets/glass.webp'

const kitchenItems = ref([
  { id: 1, img: knifrImg, title: "Knife", des: "Sharp stainless steel knife", price: "₹199", off: "399", pre: "50%off", offer: "Bank offer", qty: 0 },
  { id: 2, img: panImg, title: "Pan", des: "Non-stick premium frying pan", price: "₹499", off: "699", pre: "10%off", offer: "Bank offer", qty: 0 },
  { id: 3, img: lunchImg, title: "Lunch Box", des: "Stylish stainless steel & plastic lunch box", price: "₹349", off: "539", pre: "24%off", offer: "Bank offer", qty: 0 },
  { id: 4, img: kukar, title: "Cooker", des: "Durable stainless steel pressure cooker", price: "₹499", off: "789", pre: "34%off", offer: "Bank offer", qty: 0 },
  { id: 5, img: mixer, title: "Chopper", des: "Perfect tool for fast and easy chopping & slicing", price: "₹299", off: "399", pre: "30%off", offer: "Bank offer", qty: 0 },
  { id: 6, img: glass, title: "Glass Set", des: "High quality kitchen glass set", price: "₹449", off: "999", pre: "50%off", offer: "Bank offer", qty: 0 },
  { id: 7, img: kadhai, title: "Kadhai", des: "Durable non-stick kadhai for deep frying & curries", price: "₹299", off: "399", pre: "23%off", offer: "Bank offer", qty: 0 },
  { id: 8, img: chalni, title: "Strainer", des: "Durable stainless steel strainer for filtering & sieving", price: "₹799", off: "1199", pre: "33%off", offer: "Bank offer", qty: 0 },
  { id: 9, img: nap, title: "Table Napkins", des: "Soft and durable cloth napkins for dining", price: "₹179", off: "399", pre: "69%off", offer: "Bank offer", qty: 0 },
  { id: 10, img: plate, title: "Plate", des: "High quality plate", price: "₹149", off: "199", pre: "44%off", offer: "Bank offer", qty: 0 },
  { id: 11, img: chapati, title: "Roti/Chapati Tawa", des: "Heavy-duty non-stick tawa for perfect rotis & chapatis", price: "₹799", off: "1299", pre: "34%off", offer: "Bank offer", qty: 0 },
  { id: 12, img: spoon2, title: "Spoon Set", des: "Stylish stainless steel spoons", price: "₹149", off: "399", pre: "62%off", offer: "Bank offer", qty: 0 },
]);


function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");

  let existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    product.qty = 1;
    cart.push(product);
  }
  localStorage.setItem("cart", JSON.stringify(cart))

  window.dispatchEvent(new Event("storage"))

}

// watch(kitchenItems, (val) => {
//   localStorage.setItem("kitchenItems", JSON.stringify(val))
// }, { deep: true })
// console.log(kitchenItems.value);

// onMounted(() => {
//   const saved = localStorage.getItem("kitchenItems")
//   if (saved) {
//     kitchenItems.value = JSON.parse(saved)
//   }
// })
</script>
