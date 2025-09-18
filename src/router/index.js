import { createRouter, createWebHistory } from 'vue-router'
import Greeting from '../components/greeting.vue'
import First from '../components/first.vue'
import Firststp from '../components/firststp.vue'
import Event from '../components/event.vue'
import Eventstp from '../components/eventstp.vue'
import Binding from '../components/binding.vue'
import Bindingstp from '../components/bindingstp.vue'
import Input from '../components/input.vue'
import Inputstp from '../components/ifelsestp.vue'
import Button from '../components/button.vue'
import Ifelse from '../components/ifelse.vue'
import Ifelsestp from '../components/ifelsestp.vue'
import Loop from '../components/loop.vue'
import Loopstp from '../components/loopstp.vue'
import Htmlbinding from '../components/htmlbinding.vue'
import Htmlbindingstp from '../components/classbindingstp.vue'
import Classbinding from '../components/classbinding.vue'
import Classbindingstp from '../components/classbindingstp.vue'
import Home1 from '../components/Home1.vue'
import Home1stp from '../components/Home1stp.vue'
import Home3 from '../components/Home3.vue'
import Ref from '../components/ref.vue'
import Sform from '../components/sform.vue'
import Crud from '../components/crud.vue'
import Home from '../components/Home.vue'
import About from '../components/About.vue'
import Contact from '../components/Contact.vue'
import login from '../components/login.vue'
import card from '../components/card.vue'
import help from '../components/help.vue'





const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/greeting', name: 'greeting', component: Greeting },
    { path: '/first', name: 'first', component: First },
    { path: '/firststp', name: 'firststp', component: Firststp },
    { path: '/event', name: 'event', component: Event },
    { path: '/eventstp', name: 'eventstp', component: Eventstp },
    { path: '/binding', name: 'binding', component: Binding },
    { path: '/bindingstp', name: 'bindingstp', component: Bindingstp },
    { path: '/input', name: 'input', component: Input },
    { path: '/inputstp', name: 'inputstp', component: Inputstp },
    { path: '/button', name: 'button', component: Button },
    { path: '/ifelse', name: 'ifelse', component: Ifelse },
    { path: '/ifelsestp', name: 'ifelsestp', component: Ifelsestp },
    { path: '/loop', name: 'loop', component: Loop },
    { path: '/loopstp', name: 'loopstp', component: Loopstp },
    { path: '/htmlbinding', name: 'htmlbinding', component: Htmlbinding },
    { path: '/htmlbindingstp', name: 'htmlbindingstp', component: Htmlbindingstp },
    { path: '/classbinding', name: 'classbinding', component: Classbinding },
    { path: '/classbindingstp', name: 'classbindingstp', component: Classbindingstp },
    { path: '/Home1', name: 'Home1', component: Home1 },
    { path: '/Home1stp', name: 'Home1stp', component: Home1stp },
    { path: '/Home3', name: 'Home3', component: Home3 },
    { path: '/ref', name: 'ref', component: Ref },
    { path: '/sform', name: 'sform', component: Sform },
    { path: '/Crud', name: 'Crud', component: Crud },
    { path: '/Home', name: 'Home', component: Home },
    { path: '/About', name: 'About', component: About },
    { path: '/Contact', name: 'Contact', component: Contact },
    { path: '/login', name: 'login', component: login },
    { path: '/card', component: card },
    { path: '/help', name: 'help', component: help },

    // { path: '/footer', name: 'footer', component: footer },
  ],
})

export default router
