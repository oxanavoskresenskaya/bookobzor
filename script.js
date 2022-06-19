const findInput = document.querySelector('#search');
const books = document.querySelectorAll('.flip-card');
console.log(books);

findInput.addEventListener('keyup', function(event) {
    const word = event.target.value.toLowerCase();
    books.forEach (book => {
        book.querySelector('h4').textContent.toLowerCase().includes(word) ? (book.style.display = 'block') : (book.style.display = 'none');
    } )
})