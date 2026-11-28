/* Задание 3 пункт 1
const grades = [4, 5, 3, 5, 2, 4, 5, 3]
const sum = grades.reduce((total, grade) => total + grade, 0)
const avg = sum / grades.length
console.log(avg.toFixed(2)) */

/* Задание 3 пункт 2
const grades = [4, 5, 3, 5, 2, 4, 5, 3]
const highGrades = grades.filter(grade => grade > 3)
const gradeLabels = highGrades.map(grade => `Оценка: ${grade}`)
console.log(gradeLabels) */

/* Задание 3 пункт 3 
const fruits = ["банан", "яблоко", "вишня", "абрикос", "груша"]
fruits.sort((a,b) => a.localeCompare(b, "ru"))
console.log(fruits.join(', ')) */

/* Задание 3 пункт 4
    const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]

const affproducts = products.filter(product => product.price < 10000)
const productsNames = products.map(product => product.name)
const totalPrice = products.reduce((total,product) => total + product.price, 0)

console.log(affproducts)
console.log(productsNames)
console.log(totalPrice) */

/* Задание 3 пункт 5
const numbers = [12, 45, 7, 33, 18]
console.log(numbers.some(number => number > 40))
console.log(numbers.every(number => number >5)) */