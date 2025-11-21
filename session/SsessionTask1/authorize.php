<?php
session_start();
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Page</title>
</head>

<body>
    <?
    $attempts = 3;

    if (isset($_SESSION['Count']) && $_SESSION['Count'] >= $attempts) {
        $continue = 60 - time() + $_SESSION['failed'];
        if ($continue > 0) {
            echo "Попробуйте через $continue секунд.";
            echo "<meta http-equiv='refresh' content='1'>";
            exit;
        } else {
            $_SESSION['Count'] = 0;
            unset($_SESSION['failed']);
            header("Location: index.php");
            exit;
        }
    }
    if (isset($_POST['Submit'])) {
        if (($_POST['user_name'] == "cleo") && ($_POST['user_pass'] == "password")) {
            $_SESSION['logged_user'] = $_POST['user_name'];
            header("Location: secretplace.php");
            exit;
        } else {
            $_SESSION['Count'] = isset($_SESSION['Count']) ? $_SESSION['Count'] + 1 : 1;
            $_SESSION['failed'] = time();

            if ($_SESSION['Count'] >= $attempts) {
                echo "Попытки исчерпаны на 1 минуту.";
                echo "<meta http-equiv='refresh' content='1'>";
                exit;
            } else {
                echo "Неверные данные. Осталось: " . ($attempts - $_SESSION['Count']) . " попыток(ки)";
                echo "<meta http-equiv='refresh' content='1;url=index.php'>";
                exit;
            }
        }
    }
    ?>
</body>

</html>