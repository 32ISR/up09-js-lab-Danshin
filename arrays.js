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

const fruits = ["банан", "яблоко", "вишня", "абрикос", "груша"]
fruits.sort((a,b) => a.localeCompare(b, "ru"))
console.log(fruits.join(', '))