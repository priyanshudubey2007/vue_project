<template>
  <section class="bg-slate-50 text-slate-800 py-16" id="contact">
    <div class="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">
      <div>
        <h2 class="text-3xl font-bold mb-4">Contact Me</h2>
        <p class="text-slate-600 leading-relaxed mb-6">
          Have a project idea or want to collaborate? I’d love to hear from you! Feel free to reach out via the form or
          through my socials below.
        </p>
        <ul class="space-y-3 text-slate-700">
          <li><strong>Email:</strong> <a href="mailto:hello@example.com"
              class="text-indigo-600 hover:underline">Priyanshukumardubey@2007gmail.com</a></li>
          <li><strong>Phone:</strong> <a href="tel:+911234567890" class="text-indigo-600 hover:underline">+91 78568
              89948</a></li>
          <li><strong>Location:</strong> Bihar (saran), India</li>
        </ul>
        <div class="flex gap-4 mt-6">
          <a href="#" class="p-2 rounded-lg bg-slate-200 hover:bg-slate-300" aria-label="LinkedIn">🔗</a>
          <a href="#" class="p-2 rounded-lg bg-slate-200 hover:bg-slate-300" aria-label="GitHub">💻</a>
          <a href="#" class="p-2 rounded-lg bg-slate-200 hover:bg-slate-300" aria-label="Twitter">🐦</a>
        </div>
      </div>

      <form class="bg-white p-6 rounded-2xl shadow-md space-y-4">
        <div>
          <label for="name" class="block text-sm font-medium text-slate-600">Name</label>
          <input id="name" type="text" placeholder="Your name" required
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div>
          <label for="email" class="block text-sm font-medium text-slate-600">Email</label>
          <input id="email" type="email" placeholder="you@example.com" required
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div>
          <label for="message" class="block text-sm font-medium text-slate-600">Message</label>
          <textarea id="message" rows="4" placeholder="Write your message..." required
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
        </div>
        <button type="submit"
          class="w-full py-2 rounded-lg bg-indigo-500 text-white font-medium hover:bg-indigo-400 transition">Send
          Message</button>
      </form>
    </div>
  </section>
</template>


<script>

</script>
<style></style>
