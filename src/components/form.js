let first = document.getElementById('fname')
let last = document.getElementById('lname')
let gender = document.getElementById('gender')
let age = document.getElementById('age')
let button = document.getElementById('button')

let person = []
let edits = null

let fnameError = document.getElementById('fname-error')
let lnameError = document.getElementById('lname-error')
let genderError = document.getElementById('gender-error')
let ageError = document.getElementById('age-error')

function myfunction() {
  if (first.value === '') {
    fnameError.textContent = 'Please enter your firstname'
    return
  } else {
    fnameError.textContent = ''
  }

  first.onchange = () => {
    if (first.value !== '') {
      fnameError.textContent = ''
    }
  }

  // <----------------------->

  if (last.value === '') {
    lnameError.textContent = 'Please Enter your lastname'
    return
  } else {
    lnameError.textContent = ''
  }

  last.onchange = () => {
    if (last.value !== '') {
      lnameError.textContent = ''
    }
  }
  // <----------------------->

  if (age.value === '') {
    ageError.textContent = 'Please Enter your age'
    return
  } else {
    ageError.textContent = ''
  }

  age.onchange = () => {
    if (age.value !== '') {
      ageError.textContent = ''
    }
  }

  // <----------------------->

  if (gender.value === '') {
    genderError.textContent = 'Please Enter your gender'
    return
  } else {
    genderError.textContent = ''
  }

  gender.onchange = () => {
    if (gender.value === '') {
      genderError.textContent = ''
    }
  }

 

  const hello = {
    firstname: first.value,
    lastname: last.value,
    gender: gender.value,
    age: age.value,
  }
  if (edits !== null) {
    person[edits] = hello
    edits = null
    localStorage.setItem('data', JSON.stringify(person))
    button.innerText = 'Submit'
  } else {
    person.push(hello)
    localStorage.setItem('data', JSON.stringify(person))
  }
  first.value = ''
  last.value = ''
  gender.value = ''
  age.value = ''
  formfunction()
}

function formfunction() {
  const colect = localStorage.getItem('coloct')
  if (colect) {
    person = JSON.parse(colect)
  }
  let table = document.getElementById('tbody')
  let text = ''
  for (let i = 0; i < person.length; i++) {
    text += `<tr>
              <td>${person[i].firstname} ${person[i].lastname}</td>
              <td>${person[i].gender}</td>
              <td>${person[i].age}</td>
              <td>
                <button onclick="deletefunction(${i})">Delete</button>
                <button onclick="editfunction(${i})">Edit</button>
              </td>
            </tr>`
  }
  table.innerHTML = text
}

function deletefunction(index) {
  if (confirm('will you delete it')) {
    person.splice(index, 1)
    localStorage.setItem('data', JSON.stringify(person))
    formfunction()
  }
}

function editfunction(index) {
  fname.value = person[index].firstname
  lname.value = person[index].lastname
  gender.value = person[index].gender
  age.value = person[index].age
  edits = index
  button.innerText = 'Update'
}
formfunction()
