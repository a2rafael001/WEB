const tasksNumber = 9
for (let i = 1; i<=tasksNumber; i++){
    const task_button = document.querySelector(`#task${i}-button`)
    if (task_button == null) continue
    task_button.addEventListener('click', ()=>{
        const task = document.querySelector(`.task${i}`)
        task.classList.toggle('hidden')
    })
}

const time_block = document.querySelector('#time')
const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
const days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота']
setInterval(() => {
    let time = new Date()
    let date = time.getDate()
    let year = time.getFullYear()
    let month = months[time.getMonth()-1]
    let day = time.getDay()
    let hours = time.getHours()
    let minutes = time.getMinutes()
    let seconds = time.getSeconds()

    time_block.innerText = `${date} ${month} ${year}, ${days[(day)]}  ${hours}:${minutes}:${seconds}`
}, 1000)


// Task 2
let time = new Date()
let renderCalendar = (time)=>{
    const calendar = document.querySelector('.calendar')
    let month = time.getMonth()
    let i = 1
    time.setDate(1)
    time.setMonth(month)
    let row = 1
    let column = time.getDay()
    if (column == 0) column = 7

    const monthsNoEnding = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']
    const monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    let year = time.getFullYear()
    if (year % 4 == 0 && (year % 100 != 0 || (year % 100 == 0 && year % 400 == 0))){
        monthDays[1] = 29
    }
    document.querySelector('.calendar-container h2').innerText = monthsNoEnding[month]
    while (i<=monthDays[month]) {
        const dayBlock = document.createElement('div')
        dayBlock.classList.add('day')
        dayBlock.innerHTML = `<p>${i}</p>`
        dayBlock.style.gridRow = `${row}`
        dayBlock.style.gridColumn = `${column}`
        if (column == 6 || column == 7)dayBlock.classList.add('weekend')
        let a = i
        dayBlock.addEventListener('click', ()=>{
            alert(`${a} ${months[month]} ${year}`)
        })
        calendar.appendChild(dayBlock)
        if (column == 7){
            row++
        }

        if (column == 6) column = 7
        else column = (column+1)%7
        i++
    }
}
renderCalendar(time)
document.querySelector('.calendar-arrow-left').addEventListener('click', ()=>{
    time.setMonth(time.getMonth()-1)
    document.querySelector('.calendar').innerHTML = ''
    renderCalendar(time)
})
document.querySelector('.calendar-arrow-right').addEventListener('click', ()=>{
    time.setMonth(time.getMonth()+1)
    document.querySelector('.calendar').innerHTML = ''
    renderCalendar(time)
})


// Task 3
const task3_button = document.querySelector('#task3-button')
task3_button.addEventListener('click', ()=>{
    let blocks = document.getElementsByTagName('div')
    console.log(blocks)
    document.querySelector('#numberOfBlocks').innerText = `Количество блоков: ${blocks.length}`    
})

// Task 4
const task4_button = document.querySelector('#task4-button')
let interval4 = null
let blockId
let blocks
task4_button.addEventListener('click', ()=>{
    if (interval4 != null){
        blocks[blockId].classList.toggle('notDisplay')
        clearInterval(interval4)
        interval4 = null
        return
    }
    blocks = document.getElementsByTagName('div')
    document.querySelector('#numberOfBlocks').innerText = `Количество блоков: ${blocks.length}`    
    blockId = Math.floor(Math.random() * blocks.length)
    interval4 = setInterval(() => {
        blocks[blockId].classList.toggle('notDisplay')
        blockId = Math.floor(Math.random() * blocks.length)
        blocks[blockId].classList.toggle('notDisplay')
}, 120);
})


// Task 5
const newListItemBtn = document.querySelector('#newListItemBtn')
let listEls
newListItemBtn.addEventListener('click', ()=>{
    const list = document.querySelector('.task5>ol')
    const newItem = document.createElement('li')
    let newItemText = prompt('Введите текст для нового элемента списка')
    if (newItemText == null) return
    newItem.innerText = newItemText
    list.appendChild(newItem)
})
const list5 = document.querySelector('.task5>ol')
list5.addEventListener('click', (e)=>{
    let i = Array.prototype.indexOf.call(list5.children, e.target)
    if (i==0) i++
    let temp = list5.children[i-1].innerText
    list5.children[i-1].innerText = list5.children[i].innerText
    list5.children[i].innerText = temp
})


// Task 6
const task6_pic = document.querySelector('.task6-img')
let counter6 = 0
task6_pic.addEventListener('mouseleave', ()=>{
    counter6 = (counter6+1)%4
    console.log(counter6)
    task6_pic.style.backgroundImage = `url("img/pic${counter6}.jpg")`    
})

// Task 7 TODO: DONE
const task7_list = document.querySelector(".task7-list")
const task7_header = document.querySelector(".task7>p")
const task7_header_icon = document.querySelector(".task7>p>img")
let counter7 = 0
task7_list.addEventListener('click', (e)=>{
    if (counter7==3) return
    fadeOut(e.target, ()=>{
        task7_list.removeChild(e.target)
        counter7++
        if (counter7==3){
            document.querySelector("#endOfListItem").style.display = 'block'
        }
    })
})

const fadeOut = (el, callback)=>{
    el.style.opacity = 1
    let interval = setInterval(() => {
        el.style.opacity -= 0.01
        if (el.style.opacity <= 0){
            clearInterval(interval)
            callback()
        }
    }, 1);
}
task7_header.addEventListener("click", ()=>{
    task7_list.classList.toggle("hidden")
    task7_header_icon.classList.toggle("task7-icon_rotate")
})

// Task 8
const task8_container = document.querySelector('.task8-container')
const task8_img = document.querySelector('#task8-img')
task8_img.style.opacity = '1'
const changeOpacity = (a)=>{
    task8_img.style.opacity = parseFloat(task8_img.style.opacity)+a
    if (parseFloat(task8_img.style.opacity) == 0 || parseFloat(task8_img.style.opacity) == 1){
        if (task8_img.style.opacity == 0) task8_img.style.display = 'none'
        else task8_img.style.display = 'block'
        return
    }
    console.log(task8_img.style.opacity)

    setTimeout(() => {
        changeOpacity(a)
    }, 10);
}
let f = false
task8_container.addEventListener('click', ()=>{
    f = !f
    console.log(f)
    if (f) changeOpacity(-0.01)
    else {
        task8_img.style.display = 'block'
        changeOpacity(0.01)
    }
})

// Task 9-10
const sendBtn = document.querySelector("#sendBtn")
const form = document.querySelector("form")
let password
form.addEventListener('focusout', (e)=>{
    if (e.target.tagName != 'INPUT') return
    let err = false
    switch (e.target.id) {
        case 'email':
            const email = document.querySelector("#email")
            const emeilRX = /[A-Za-z0-9]{2,}@([A-Za-z0-9]{2,}\.)+[A-Za-z]+/
            if (!emeilRX.test(email.value)){
                err = true
            } 
            break;
        case 'password':
            password = document.querySelector("#password")
            if (password.value == ''){
                err = true
            }
            break
        case 'passwordAgain':
            password = document.querySelector("#password")
            const passwordAgain = document.querySelector("#passwordAgain")
            if (password.value != passwordAgain.value){
                err = true
            }
            break
        default:
            break;
    }
    let header = e.target.parentElement.children[0]
    if (err){
        header.children[header.children.length-2].classList.add('red')
    } else{
        header.children[header.children.length-2].classList.remove('red')
    }
})
form.addEventListener("click", (e)=>{
    if (e.target.classList.contains("info-btn")){
        e.target.parentElement.children[e.target.parentElement.children.length-1].classList.toggle("hidden-opacity")
    }
})
sendBtn.addEventListener('click', ()=>{
    const email = document.querySelector("#email")
    const login = document.querySelector("#login")
    const phone = document.querySelector("#phone")
    const about = document.querySelector("#about")
    const password = document.querySelector("#password")
    const passwordAgain = document.querySelector("#passwordAgain")
    let error = ''
    if (password.value != passwordAgain.value || password.value == ''){
        error += "Пароли должны совпадать и не быть пусты\n"
    }
    const emeilRX = /[A-Za-z0-9]{2,}@([A-Za-z0-9]{2,}\.)+[A-Za-z]+/
    if (!emeilRX.test(email.value)){
        error += "Некорректный email\n"
    }
    const phoneRX = /(\+7|8)\d{10}/
    console.log(`"${phone.value}"`)
    console.log(phoneRX.exec(phone.value))
    if (!phoneRX.test(phone.value)){
        error += "Некорректный номер телефона\n"
    }
    if (error != ''){
        alert(error)
    } else {
        alert("Все поля заполнены корректно")
    }
})

let eye1 = document.querySelector('.eye1')
let eye2 = document.querySelector('.eye2')
let x1e1 = eye1.offsetTop
let y1e1 = eye1.offsetLeft
let x1e2 = eye2.offsetTop
let y1e2 = eye2.offsetLeft

document.querySelectorAll('.task9 input,textarea').forEach((el)=>{
    el.addEventListener('focus', ()=>{
        let x2 = el.offsetTop
        let y2 = el.offsetLeft-200
        let angle1 = Math.atan2(y2 - y1e1, x2 - x1e1)*2;
        let dx1 = Math.cos(angle1) * 10;
        let dy1 = Math.sin(angle1) * 10;
        let angle2 = Math.atan2(y2 - y1e2, x2 - x1e2)*2;
        let dx2 = Math.cos(angle2) * 10;
        let dy2 = Math.sin(angle2) * 10;
        eye1.style.transform = `translate(${dy1}px, ${dx1}px)`;
        eye2.style.transform = `translate(${dy2}px, ${dx2}px)`;
    })
    el.addEventListener('focusout', ()=>{
        eye1.style.transform = `translate(0px, 0px)`;
        eye2.style.transform = `translate(0px, 0px)`;
    })
})

