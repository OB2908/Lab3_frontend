const mainImg = document.getElementById('main-img');
const thumbs = document.querySelectorAll('.thumb');

thumbs.forEach(thumb => {
    thumb.addEventListener('click', function() {
        mainImg.src = this.src;
    });
});