// let obj = {
//     name: "Rosa",
//     age: 24,
//     married: true
// }

// // JSON.stringify() - преаброзует обьект в json
// let bateUser = JSON.stringify(obj);

// console.log(objson);

// localStorage.setItem('username', 'Jyson');
// localStorage.setItem('user', objson);

// // JSON.parse() - преобразует json в обьект
// let daleUserParse = localStorage.getItem(daleUser);

// console.log(daleUser.name);
// console.log(daleUserParse);
// console.log(daleUserParse.name);




// localStorage.removeItem('username');// очишшение по ключам
// // localStorage.clear(); // полное очищение localStorage


// // sessionStorage.setItem('username', 'Jayson');
// let usernameSession = sessionStorage.getItem('username');

// console.log(usernameSession);
// // sessionStorage.removeItem('username');
// // sessionStorage.clear(); // полное очищение sessionStorage


// let btnDark = document.getElementById('btnDark');
// let btnLight = document.getElementById('btnLight');

// let theme = localStorage.gee('theme');

// const themMode = (theme) => {
//     if(theme === dark){
//         document.body.style.backgroundColor = 'blak';
//         document.body.style.color = 'white';
//     }else{
//         document.body.style.backgroundColor = 'white';
//         document.body.style.color = 'blak';
//     }
// }

// if(theme == null || theme == 'light'){
//     themMode('light')
// }else{
//     themMode('dark')
// }

// btnDark.onclick = () => {
//     localStorage.setItem('theme', 'dark')
//     themMode('dark')
// }

// btnLight.onclick = () => {
//     localStorage.setItem('theme', 'light')
//     themMode('light')
// }

/////////////////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////////////////////////////

const slides = document.querySelector(".slides");
const total = document.querySelectorAll(".slides img").length;
let current = 0;

function showSlide(index) {
    slides.style.transform = `translateX(-${index * 1002}px)`;
}

setInterval(() => {
    current = (current + 1) % total;
    showSlide(current);
}, 3000);

let startX = 0;

slides.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
});

slides.addEventListener("touchend", e => {
    const endX = e.changedTouches[0].clientX;

    if (startX - endX > 50) {
        current = (current + 1) % total;
    } else if (endX - startX > 50) {
        current = (current - 1 + total) % total;
    }

    showSlide(current);
});

slides.addEventListener("mousedown", e => {
    startX = e.clientX;
});

slides.addEventListener("mouseup", e => {
    const endX = e.clientX;

    if (startX - endX > 50) {
        current = (current + 1) % total;
    } else if (endX - startX > 50) {
        current = (current - 1 + total) % total;
    }

    showSlide(current);
});

/////////////////////////////////////////////////////////////////////////////////////////////

document.querySelectorAll('.span1').forEach(counter => {
    const target = Number(counter.dataset.target);
    const duration = 3000;
    const startTime = performance.now();

    function animate(currentTime) {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const value = Math.floor(progress * target);

        counter.textContent = value.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
});