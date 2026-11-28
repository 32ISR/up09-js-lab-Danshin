/* Задание 5 пункт 1 и 2 
const book = {
    title: "Мастер и Маргарита",
    author: "Булгаков М.А",
    year: 1967,
    pages: 480,
    available: true,

    info() {
        return `${this.title}, ${this.author}, ${this.year}, ${this.pages} стр.`
    }
}

console.log(book.info()) 

const { title, author, rating = 0 } = book
console.log(title)
console.log(author)
console.log(rating) */


    const students = [
  { name: "Анна", grade: 4.8, passed: true },
  { name: "Борис", grade: 2.9, passed: false },
  { name: "Вера", grade: 3.5, passed: true },
  { name: "Григорий", grade: 4.1, passed: true },
  { name: "Дарья", grade: 2.5, passed: false },
]

const passedNames = students
.filter(students => students.passed === true)
.map(students => students.name)

const studentsAbove = students.find(students => students.grade > 4.5)
const totalGrade = students.reduce((sum,students) => sum + students.grade, 0)
const avgGrade = totalGrade / students.length

console.log("Сдавшие:",passedNames)
console.log("Первый студент с оценкой выше 4.5:", studentsAbove)
console.log ("Средний балл:",avgGrade) 

/* Задание 5 пункт 4
function mergeUsers(u1,u2) {
    return{...u1,...u2}
}

const u1 = { name: "Иван", age: 20, city: "Казань" }
const u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" }

console.log(mergeUsers(u1,u2)) */

function countByField(arr, field) {
    const counts = Object.create(null)

    for (const item of arr) {
        const value = item[field]
        counts[value] = (counts[value] ?? 0) + 1
    }
    return {...counts}
}

console.log(countByField(students, "passed"))