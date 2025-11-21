// Файл: scripts.js

Number.prototype.pad = function(n) {
  for (var r = this.toString(); r.length < n; r = 0 + r);
  return r;
};

function updateClock() {
  var now = new Date();
  var milli = now.getMilliseconds(),
    sec = now.getSeconds(),
    min = now.getMinutes(),
    hou = now.getHours(),
    mo = now.getMonth(),
    dy = now.getDate(),
    yr = now.getFullYear();
  var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var tags = ["mon", "d", "y", "h", "m", "s", "mi"],
    corr = [months[mo], dy, yr, hou.pad(2), min.pad(2), sec.pad(2), milli];
  for (var i = 0; i < tags.length; i++)
    document.getElementById(tags[i]).innerText = corr[i];
}

var timeDiv = document.getElementById("time");

// Функция для переключения отображения времени
function toggleClock() {
  if (timeDiv.classList.contains("hidden")) {
    // Если время скрыто, отображаем его
    timeDiv.classList.remove("hidden");
    updateClock(); // Обновляем время
  } else {
    // Если время отображается, скрываем его
    timeDiv.classList.add("hidden");
  }
}

// Добавляем обработчик события для кнопки
document.getElementById("toggleButton").addEventListener("click", toggleClock);

// Обновляем время каждую секунду
setInterval(updateClock, 1000);

// Вызываем функцию инициализации часов при загрузке страницы
updateClock();
