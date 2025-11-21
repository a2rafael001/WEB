function formatDateTime() {
    var now = new Date();
  
    var weekdays = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    var months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  
    var dayOfWeek = weekdays[now.getDay()];
    var year = now.getFullYear();
    var dayOfMonth = now.getDate();
    var month = months[now.getMonth()];
  
    var formattedDate = dayOfWeek + ', ' + year + ' ' + dayOfMonth + ' ' + month;
  
    return formattedDate;
  }
  
  function formatTime() {
    var now = new Date();
  
    var hours = ('0' + now.getHours()).slice(-2);
    var minutes = ('0' + now.getMinutes()).slice(-2);
    var seconds = ('0' + now.getSeconds()).slice(-2);
  
    var formattedTime = hours + ':' + minutes + ':' + seconds;
  
    return formattedTime;
  }
  
  window.onload = function() {
    var showDateTimeButton = document.getElementById('showDateTimeButton');
    var dateDiv = document.getElementById('date');
    var timeDiv = document.getElementById('time');
  
    if (showDateTimeButton && dateDiv && timeDiv) {
      showDateTimeButton.addEventListener('click', function() {
        if (dateDiv.style.display === 'none' || dateDiv.style.display === '') {
          dateDiv.textContent = formatDateTime();
          timeDiv.textContent = formatTime();
          dateDiv.style.display = 'block';
          timeDiv.style.display = 'block';
          // Обновляем время каждую секунду
          setInterval(function() {
            timeDiv.textContent = formatTime();
          }, 1000);
        } else {
          dateDiv.style.display = 'none';
          timeDiv.style.display = 'none';
        }
      });
    }
  };
  