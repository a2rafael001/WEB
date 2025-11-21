<?php
session_start();
$_SESSION['answer_3'] = $_POST['question_3'];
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
    <form action="task5.php" method="post" class="form">
        <p><b> 4) Какую из следующих операций НЕЛЬЗЯ выполнить с помощью сессий? </b></p>
        <p><input type="radio" value="1" name="question_4" checked="checked"> Хранить информацию между несколькими запросами пользователя </p>
        <p><input type="radio" value="2" name="question_4"> Отслеживать активность пользователя на сайте </p>
        <p><input type="radio" value="3" name="question_4"> Отправлять информацию клиенту для хранения на его устройстве </p>
        <input type="submit" value="Следующий вопрос">
    </form>
</body>
</html>