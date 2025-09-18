  <template>
    <h2>email: {{ email }}</h2>
    <h2>real name: {{ getname() }}</h2>
    <h2>fake name: {{ getdata("piush") }}</h2>
    <h2>array -> {{ getvalu() }}</h2>
  </template>

  <script>
  export default {
    name: 'first',
    data() {
      return {
        email: 'priyanshudubey@gamil.com',
      }
    },
    methods: {
      getname() {
        return 'priyanshu'
      },
      getdata(k) {
        return k
      },
      getvalu() {
        return {
          name: 'hello',
          email: this.email
        }
      }
    }
  }
  </script>

  <style>
  * {
    color: rgb(151, 211, 221);
  }
  </style>
