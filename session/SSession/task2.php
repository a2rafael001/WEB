<?php
session_start();
$_SESSION['answer_1'] = $_POST['question_1'];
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
    <form action="task3.php" method="post" class="form">
        <p><b> 2) Какую информацию можно хранить в файлах cookie? </b></p>
        <p><input type="radio" value="1" name="question_2" checked="checked"> Только текстовую </p>
        <p><input type="radio" value="2" name="question_2"> Только числовую </p>
        <p><input type="radio" value="3" name="question_2"> Различные данные, включая текст, числа и даже объекты JavaScript </p>
        <input type="submit" value="Следующий вопрос">
    </form>
</body>
</html>