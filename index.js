const button = document.getElementById('colorButton');

button.addEventListener('click', function() {
    if (button.style.backgroundColor === 'green') {
        button.style.backgroundColor = 'red';
    } else {
        button.style.backgroundColor = 'green';
    }
});
