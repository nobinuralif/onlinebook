// search.js

// Function to handle the search action
function searchBooks() {
    // Get the search input value
    let input = document.getElementById("searchInput").value.toLowerCase();

    // Get the list of books from the page (assuming each book is within a div with class 'book')
    let books = document.getElementsByClassName("book");

    // Loop through each book
    for (let book of books) {
        // Get the book title (assuming the title is within a span with class 'book-title')
        let title = book.querySelector(".book-title").innerText.toLowerCase();

        // Check if the title includes the search input (case-insensitive)
        if (title.includes(input)) {
            book.style.display = "block";  // Show the book if it matches
        } else {
            book.style.display = "none";   // Hide the book if it doesn't match
        }
    }
}
