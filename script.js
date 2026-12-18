
const btn = document.querySelector(".addBook")
const form = document.querySelector("form")
btn.addEventListener("click", () => {
    form.style.display = "flex";
})

const myLibrary = [];
const cancel = document.querySelector("#cancel")
cancel.addEventListener("click",(event)=>{
    event.preventDefault();
    form.reset()
    form.style.display = "none"
})
function Book( title, author, pages, read){
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary( title, author, pages, read){
    const book = new Book(title, author, pages, read);
    myLibrary.push(book)
}
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.querySelector('#title').value;
    const pages = document.querySelector('#Pages').value;
    const author = document.querySelector('#author').value;
    const checked = document.querySelector("#read")
    if (checked.checked) {
        p.textContent = "Read"
    }
    addBookToLibrary(title, author, pages, read)
    const div = document.createElement("div")
    div.classList.add("card")
    const color = document.createElement("div")
    color.classList.add('color')
    const uncolor = document.createElement("div")
    uncolor.classList.add('uncolor')
    const head = document.createElement("h2")
    head.textContent = `${title}`
    const auth = document.createElement("p")
    auth.textContent= `by ${author}`
    const page = document.createElement("p")
    page.textContent = `${pages}`
    const p = document.createElement("p")
    p.textContent = "Not read yet"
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
    const display = document.querySelector(".display")
    display.appendChild(div);
    form.reset();
    form.style.display ="none"
    remove.addEventListener("click", ()=>{
        div.remove();
    })
    toggle.addEventListener("click", () =>{
        p.textContent = (p.textContent === "Read") ? "Not Read yet" : "Read";
    })
})

