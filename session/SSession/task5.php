<?php
session_start();
$_SESSION['answer_4'] = $_POST['question_4'];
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
    <form action="result.php" method="post" class="form">
        <p><b> 5) Какой способ хранения данных более безопасен: сессии или файлы cookie? </b></p>
        <p><input type="radio" value="1" name="question_5" checked="checked"> Сессии </p>
        <p><input type="radio" value="2" name="question_5"> Файлы cookie </p>
        <p><input type="radio" value="3" name="question_5"> Оба способа одинаково безопасны </p>
        <input type="submit" value="Следующий вопрос">
    </form>
</body>
</html>