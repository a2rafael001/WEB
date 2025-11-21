<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title> Тест </title>
    <link rel="stylesheet" href="/style.css">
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
    <form action="task2.php" method="post" class="form">
        <p><b> 1) Для чего обычно используются файлы cookie? </b></p>
        <p><input type="radio" value="1" name="question_1" checked="checked"> Для хранения данных на стороне сервера </p>
        <p><input type="radio" value="2" name="question_1"> Для хранения данных на стороне клиента </p>
        <p><input type="radio" value="3" name="question_1"> Для защиты от вредоносных программ </p>
        <input type="submit" value="Следующий вопрос">
    </form>
</body>
</html>