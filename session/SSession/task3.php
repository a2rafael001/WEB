<?php
session_start();
$_SESSION['answer_2'] = $_POST['question_2'];
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title> Тест </title>
    <style>
        body{
            background: #dbd6cc;
        }
        input{
            border-radius: 5px;
            padding: 5px;
            font-size: 1.5rem;
        }
    </style>
</head>
<body>
    <form action="task4.php" method="post" class="form">
        <p><b> 3) Что такое сессия в веб-разработке? </b></p>
        <p><input type="radio" value="1" name="question_3" checked="checked"> Это период времени, в течение которого пользователь взаимодействует с веб-сайтом или веб-приложением </p>
        <p><input type="radio" value="2" name="question_3"> Это время, когда сайт недоступен для пользователей </p>
        <p><input type="radio" value="3" name="question_3"> Это метод хранения информации на стороне клиента </p>
        <input type="submit" value="Следующий вопрос">
    </form>
</body>
</html>