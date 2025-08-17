const subscribeBtn = document.querySelector('.subscribe-box .btn');
const emailInput = document.querySelector('.subscribe-box input');

subscribeBtn.addEventListener('click', () => {
    const email = emailInput.value;
    if (!email || !validateEmail(email)) {
        alert("Please enter a valid email address.");
    } 
    else {
        alert("Thank you for subscribing!");
        emailInput.value = "";
    }
});

function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

    const slider = document.querySelector('.slider-track');
    const leftArrow = document.querySelector('.fa-angle-left');
    const rightArrow = document.querySelector('.fa-angle-right');

    let scrollAmount = 0;
    const step = 255;

    rightArrow.addEventListener('click', () => {
        scrollAmount += step;
        slider.style.transform = `translateX(-${scrollAmount}px)`;
    });

    leftArrow.addEventListener('click', () => {
        scrollAmount -= step;
        if (scrollAmount < 0) scrollAmount = 0;
        slider.style.transform = `translateX(-${scrollAmount}px)`;
    });


