
/* =========================================
   E-LIBRARY | BOOK COLLECTION
========================================= */

const books = [
    {
        name: "Clean Code",
        author: "Robert C. Martin",
        category: "Programming",
        isbn: "9780132350884"
    },
    {
        name: "JavaScript: The Definitive Guide",
        author: "David Flanagan",
        category: "Programming",
        isbn: "9781491952023"
    },
    {
        name: "Eloquent JavaScript",
        author: "Marijn Haverbeke",
        category: "Programming",
        isbn: "9781593279509"
    },
    {
        name: "HTML and CSS",
        author: "Jon Duckett",
        category: "Programming",
        isbn: "9781118008188"
    },
    {
        name: "Cosmos",
        author: "Carl Sagan",
        category: "Science",
        isbn: "9780345539434"
    },
    {
        name: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "Science",
        isbn: "9780553380163"
    },
    {
        name: "The Selfish Gene",
        author: "Richard Dawkins",
        category: "Science",
        isbn: "9780199291151"
    },
    {
        name: "The Origin of Species",
        author: "Charles Darwin",
        category: "Science",
        isbn: "9780451529060"
    },
    {
        name: "The Hobbit",
        author: "J.R.R. Tolkien",
        category: "Fiction",
        isbn: "9780547928227"
    },
    {
        name: "Pride and Prejudice",
        author: "Jane Austen",
        category: "Fiction",
        isbn: "9780141439518"
    },
    {
        name: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Fiction",
        isbn: "9780743273565"
    },
    {
        name: "Sherlock Holmes",
        author: "Arthur Conan Doyle",
        category: "Fiction",
        isbn: "9780141032434"
    },
    {
        name: "India After Gandhi",
        author: "Ramachandra Guha",
        category: "History",
        isbn: "9780060958589"
    },
    {
        name: "The Discovery of India",
        author: "Jawaharlal Nehru",
        category: "History",
        isbn: "9780143031031"
    },
    {
        name: "Guns of August",
        author: "Barbara Tuchman",
        category: "History",
        isbn: "9780345476098"
    },
    {
        name: "Sapiens",
        author: "Yuval Noah Harari",
        category: "History",
        isbn: "9780062316097"
    }
];

/* HTML ELEMENTS */

const bookGrid = document.getElementById("bookGrid");
const searchInput = document.getElementById("searchInput");
const bookCount = document.getElementById("bookCount");
const emptyMessage = document.getElementById("emptyMessage");
const themeToggle = document.getElementById("themeToggle");

const categoryButtons =
    document.querySelectorAll(".category-btn");

let selectedCategory = "All";

/* =========================================
   BOOK DISPLAY
========================================= */

function displayBooks(bookList) {

    bookGrid.innerHTML = "";

    bookCount.textContent =
        `${bookList.length} books found`;

    emptyMessage.classList.toggle(
        "hidden",
        bookList.length !== 0
    );

    bookList.forEach(book => {

        const card = document.createElement("article");
        card.className = "book-card";

        /* Book Cover Wrapper */

        const coverWrapper = document.createElement("div");
        coverWrapper.className = "book-cover";

        const cover = document.createElement("img");

        cover.src =
            `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;

        cover.alt = `${book.name} book cover`;
        cover.loading = "lazy";

        /* Image Fallback */

        cover.onerror = function() {

            this.onerror = null;

            this.src =
                "https://placehold.co/300x420/f0e8d9/294c70?text=Book+Cover";
        };

        coverWrapper.appendChild(cover);

        /* Book Information */

        const info = document.createElement("div");
        info.className = "book-info";

        const category = document.createElement("span");
        category.className = "book-category";
        category.textContent = book.category;

        const title = document.createElement("h3");
        title.textContent = book.name;

        const author = document.createElement("p");
        author.textContent = `By ${book.author}`;

        /* Book Link */

        const link = document.createElement("a");

        link.className = "book-link";

        link.href =
            `https://openlibrary.org/search?q=${encodeURIComponent(book.name)}`;

        link.target = "_blank";
        link.rel = "noopener noreferrer";

        link.textContent = "Explore Book ↗";

        /* Add Elements */

        info.appendChild(category);
        info.appendChild(title);
        info.appendChild(author);
        info.appendChild(link);

        card.appendChild(coverWrapper);
        card.appendChild(info);

        bookGrid.appendChild(card);

    });
}

/* =========================================
   SEARCH & FILTER
========================================= */

function filterBooks() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const filteredBooks = books.filter(book => {

        const matchesCategory =
            selectedCategory === "All" ||
            book.category === selectedCategory;

        const matchesSearch =
            book.name.toLowerCase().includes(searchText) ||
            book.author.toLowerCase().includes(searchText) ||
            book.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;

    });

    displayBooks(filteredBooks);
}

/* =========================================
   CATEGORY BUTTONS
========================================= */

categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        selectedCategory = this.dataset.category;

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        filterBooks();

    });

});

/* =========================================
   LIVE SEARCH
========================================= */

searchInput.addEventListener("input", filterBooks);

/* =========================================
   DARK & LIGHT MODE
========================================= */

function setTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle(
        "dark-mode",
        isDark
    );

    themeToggle.textContent =
        isDark ? "☀️ Light" : "🌙 Dark";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" :
                 "Switch to dark theme"
    );

    localStorage.setItem("libraryTheme", theme);
}

/* Theme Button */

themeToggle.addEventListener("click", function() {

    const isDark =
        document.body.classList.contains("dark-mode");

    setTheme(isDark ? "light" : "dark");

});

/* =========================================
   LOAD SAVED THEME
   DEFAULT = LIGHT MODE
========================================= */

const savedTheme =
    localStorage.getItem("libraryTheme");

setTheme(savedTheme === "dark" ? "dark" : "light");

/* =========================================
   INITIAL BOOK DISPLAY
========================================= */

displayBooks(books);
// Website always starts in Light Mode
document.body.classList.remove("dark-mode");

themeToggle.textContent = "🌙 Dark";

// Theme Toggle
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";

});
