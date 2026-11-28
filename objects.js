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