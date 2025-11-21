<?php
session_start();
$_SESSION['answer_5'] = $_POST['question_5'];
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title> Результаты </title>
    <style>
        body{
            background: #dbd6cc;
        }
        a{
            text-decoration: none;
            font-size: 1.5rem;
        }
    </style>
</head>
<body>
    <?php
    $Answers = ["2", "3", "1", "3", "1"];
    $score = 0;
    for ($i = 1; $i <= 5; $i++) {
        if ($_SESSION["answer_$i"] === $Answers[$i - 1]) {
            $score++;
        }
    }
    echo "Вы ответили правильно " . $score . " раз(а) из 5";
    session_destroy();
    ?>

    <p><a href="index.html"> Попробовать снова </a></p>

</body>
</html>