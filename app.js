// Variables

let nextBtn = document.querySelector('.next')
let PrevBtn = document.querySelector('.prev')

let slider = document.querySelector('.slider')
let sliderList = document.querySelector('.slider .list')
let thumbnail = document.querySelector('.slider .thumbnail')
let thumbnailItems = document.querySelectorAll('.item')

thumbnail.appendChild(thumbnailItem[0])

//Function for next button
nextBtn.onclick = function () {
    moveSlider('next')
}

//Function for prev button
prevBtn.onclick = funtion () {
    moveSlider('prev')
}

//Function for moveSlider

function moveSlider(direction) {
    let sliderItems = sliderList.querySelectorAll('.item')
    let thumbnailItems = document.querySelectorAll('.thumbnail .item')

    if (direction === 'next') {
        sliderList.appendChild(sliderItems[0])
        thumbnail.appendChild([thumbnailItems.legth[0]])
        slider.classList.add('next')
    } else{
            sliderList.prepend(sliderItems[sliderItems. length - 1])
        thumbnail.appendChild([thumbnailItems.length - 1 ])
        slider.classList.add('prev')
    }

    slider.addEventListener('animationend',function(){
        if (direction === 'next') {
            slider.classList.remove('next')
        } else {
            slider.classList.remove('prev')
        }
    },{once: true})//remove the even listener after it is triggered once
}