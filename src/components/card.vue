<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">My Cart</h1>

    <div v-if="cart.length > 0" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div v-for="(card, index) in cart" :key="card.id"
        class="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 mt-5">

        <img :src="card.img" :alt="card.title"
          class="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" />

        <div class="p-4 pt-10">
          <h2 class="text-lg font-bold text-gray-800">{{ card.title }}</h2>
          <p class="text-sm text-gray-500">{{ card.des }}</p>
          <span class="text-green-600 font-semibold text-lg">{{ card.price }}</span>

          <p class="text-lg font-semibold flex items-center gap-2">
            <span class="text-gray-500 line-through">₹{{ card.off }}</span>
            <span class="text-green-600">{{ card.pre }}</span>
          </p>

          <p class="text-green-600 text-sm font-bold">{{ card.offer }}</p>

          <div class="flex justify-between items-center mt-3">
            <div>
              <button @click="remove(index)"
                class="bg-red-500 text-white px-3 py-1 rounded-md transition-all duration-500">
                remove
              </button>
            </div>
            <div class="border px-3 py-1 rounded inline-flex items-center gap-2">
              <button class="px-2 bg-gray-200 rounded" @click="RemoveQty(card)">-</button>
              <span>{{ card.qty }}</span>
              <button class="px-2 bg-gray-200 rounded" @click="AddQty(card)">+</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <p v-else class="text-gray-500">Cart is empty.</p>
  </div>

  <!-- <div class="bg-yellow-200 p-4 rounded text-xl font-bold shadow mt-5">
     Total: ₹{{ grandTotal.toFixed(2) }}
  </div> -->
  <!-- <div class="max-w-2xl mx-auto mt-10 bg-white shadow-lg rounded-xl p-6">
    <h1 class="text-2xl font-bold mb-4 text-center">🧾 My Bill</h1>
    <table class="w-full border-collapse">
      <thead>
        <tr class="border-b bg-gray-100">
          <th class="text-left p-2">Item</th>
          <th class="text-center p-2">Qty</th>
          <th class="text-right p-2">Price</th>
          <th class="text-right p-2">Total</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in cart" :key="index" class="border-b">
          <td class="p-2">{{ item.title }}</td>
          <td class="text-center p-2">{{ item.qty }}</td>

          <td class="text-right p-2">₹ {{ cleanPrice(item.price).toFixed(2) }}</td>
          <td class="text-right p-2">₹ {{ (cleanPrice(item.price) * item.qty).toFixed(2) }}</td>
        </tr>
      </tbody>
      <tfoot>
        <tr class="font-bold text-lg">
          <td colspan="3" class="text-right p-2">Grand Total:</td>
          <td class="text-right p-2">₹ {{ grandTotal.toFixed(2) }}</td>
        </tr>
      </tfoot>
    </table>
  </div> -->
  <div
    class="max-w-3xl mx-auto mt-12 bg-gradient-to-br from-white to-gray-50 shadow-2xl rounded-2xl p-8 border border-gray-200">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-extrabold text-gray-800">🧾 My Order</h1>
      <span class="text-sm text-gray-500">Date: {{ new Date().toLocaleDateString() }}</span>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full border-separate border-spacing-y-2">
        <thead>
          <tr class="bg-gray-100 text-gray-700 text-sm uppercase tracking-wider">
            <th class="text-left py-3 px-4 rounded-l-lg">Item</th>
            <th class="text-center py-3 px-4">Qty</th>
            <th class="text-right py-3 px-4">Price</th>
            <th class="text-right py-3 px-4 rounded-r-lg">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in cart" :key="index"
            class="bg-white shadow-sm hover:shadow-md transition rounded-lg">
            <td class="py-3 px-4 font-medium text-gray-800">{{ item.title }}</td>
            <td class="text-center py-3 px-4">{{ item.qty }}</td>
            <td class="text-right py-3 px-4 text-gray-600">₹ {{ cleanPrice(item.price).toFixed(2) }}</td>
            <td class="text-right py-3 px-4 font-semibold text-gray-900">₹ {{ (cleanPrice(item.price) *
              item.qty).toFixed(2) }}</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td colspan="3" class="text-right py-4 px-4 font-bold text-lg text-gray-700">Grand Total:</td>
            <td class="text-right py-4 px-4 font-extrabold text-xl text-green-600">₹ {{ grandTotal.toFixed(2) }}</td>
          </tr>
        </tfoot>
      </table>
    </div>

    <!-- Footer -->
    <div class="mt-8 text-center text-sm text-gray-500 border-t pt-4">
      Thank you for shopping with us 🙏
    </div>
  </div>



</template>
<script setup>
import { ref, onMounted, computed } from "vue"

let cart = ref([])

const AddQty = (card) => {
  card.qty++
  // SaveCart()
  localStorage.setItem('cart', JSON.stringify(cart.value))
}

const RemoveQty = (card) => {
  if (card.qty > 1) {
    card.qty--
    // SaveCart()
    localStorage.setItem('cart', JSON.stringify(cart.value))
  }
}

const remove = (index) => {
  cart.value.splice(index, 1)
  // SaveCart()
  localStorage.setItem('cart', JSON.stringify(cart.value))
  window.dispatchEvent(new Event("storage"))
  // updateCartCount()
}
onMounted(() => {
  const saved = localStorage.getItem('cart')
  if (saved) {
    cart.value = JSON.parse(saved)
  }
  // updateCartCount()

})


function cleanPrice(price) {
  return parseFloat(price.toString().replace(/[^\d.]/g, "")) || 0
}

const grandTotal = computed(() => {
  return cart.value.reduce((sum, item) => {
    return sum + cleanPrice(item.price) * item.qty
  }, 0)
})

// onMounted(() => {
//   const saved = localStorage.getItem("cart")
//   if (saved) {
//     cart.value = JSON.parse(saved)
//   }
// })
</script>
