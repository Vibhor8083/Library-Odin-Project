
const btn = document.querySelector(".addBook")
const form = document.querySelector("form")
btn.addEventListener("click", () => {
    form.style.display = "flex";
})

const myLibrary = [];
const cancel = document.querySelector("#cancel")
cancel.addEventListener("click", (event) => {
    event.preventDefault();
    form.reset()
    form.style.display = "none"
})
function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}
Book.prototype.toggleRead = function () {
    this.read = !this.read;
};
function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book)
}
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.querySelector('#title').value;
    const pages = document.querySelector('#Pages').value;
    const author = document.querySelector('#author').value;
    const checked = document.querySelector("#read")
    const p = checked.checked;
    addBookToLibrary(title, author, pages, p)
    const book = myLibrary[myLibrary.length - 1]
    displayBooks(book)
    form.reset();
    form.style.display = "none"
})
function displayBooks(book) {
    const display = document.querySelector(".display")
    const div = document.createElement("div")
    div.classList.add("card")

    const color = document.createElement("div")
    color.classList.add('color')

    const uncolor = document.createElement("div")
    uncolor.classList.add('uncolor')

    const p = document.createElement("p");
    p.textContent = "Not Read Yet"
    if (book.read) p.textContent = "Read"

    const head = document.createElement("h2")
    head.textContent = `${book.title}`

    const auth = document.createElement("p")
    auth.textContent = `by ${book.author}`

    const page = document.createElement("p")
    page.textContent = `${book.pages}`

    const buttons = document.createElement("div");
    buttons.classList.add("buttons")

    const remove = document.createElement("button")
    const toggle = document.createElement("button")
    remove.textContent = "Remove"
    toggle.textContent = "Toggle"
    buttons.appendChild(remove);
    buttons.appendChild(toggle);
    uncolor.appendChild(head);
    uncolor.appendChild(auth);
    uncolor.appendChild(page);
    uncolor.appendChild(p)
    uncolor.appendChild(buttons);
    div.appendChild(color);
    div.appendChild(uncolor);
    div.dataset.id = book.id;
    display.appendChild(div);
    remove.addEventListener("click", () => {
        const index = myLibrary.findIndex(
            b => b.id === div.dataset.id
        )
        myLibrary.splice(index, 1);
        div.remove()
    })
    toggle.addEventListener("click", (book) => {
        book.toggleRead();
        p.textContent = book.read ? "Read" : "Not Read Yet";
    })
}

