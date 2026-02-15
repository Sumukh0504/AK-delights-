function addToCart(productName) {
    alert(productName + " has been added to your cart!");
}
document.querySelectorAll('.product-image-slider').forEach(slider => {
    const images = slider.querySelectorAll('img');
    let currentIndex = 0;

    setInterval(() => {
        images[currentIndex].style.transform = 'translateX(-100%)';
        currentIndex = (currentIndex + 1) % images.length;
        images[currentIndex].style.transform = 'translateX(0)';
    }, 3000); // Change every 3 seconds
});
