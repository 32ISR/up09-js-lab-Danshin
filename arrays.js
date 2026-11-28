const grades = [4, 5, 3, 5, 2, 4, 5, 3]
const sum = grades.reduce((total, grade) => total + grade, 0)
const avg = sum / grades.length
console.log(avg.toFixed(2))