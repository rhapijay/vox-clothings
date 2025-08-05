document.addEventListener('DOMContentLoaded', function() {
    const images = ["shirts.jpg", "person.jpg"]; // Add the file names of your two images here
    let currentImageIndex = 0;
    const slideshow = document.getElementById('slideshow');

    function showNextImage() {
        slideshow.src = "image/" + images[currentImageIndex];
        currentImageIndex = (currentImageIndex + 1) % images.length;
    }

    // Preload images
    images.forEach(image => {
        const img = new Image();
        img.src = "image/" + image;
    });

    // Call showNextImage every 3 seconds (adjust the interval as needed)
    setInterval(showNextImage, 1000);
});