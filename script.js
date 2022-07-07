const findInput = document.querySelector('#search');
const books = document.querySelectorAll('.flip-card');
console.log(books);

findInput.addEventListener('keyup', function(event) {
    const word = event.target.value.toLowerCase();
    books.forEach (book => {
        book.querySelector('h4').textContent.toLowerCase().includes(word) ? (book.style.display = 'block') : (book.style.display = 'none');
    } )
})
let text = 'Не останавливайся на прочитанном!'
let speed = 100;
let i=0;
function type () {
    if (i<text.length) {
    document.querySelector('.par').textContent += text.charAt(i);
    i++;
    setTimeout(type, speed);
    }
}
type();