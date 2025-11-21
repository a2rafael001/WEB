<?php
$users_file = "users.txt";

$login = $_POST['login'];
$password = $_POST['password'];
$email = $_POST['email'];

if (empty($login) || empty($password) || empty($email)) {
    echo "Заполните все поля!";
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo "Неправильный формат почты!";
} elseif (!preg_match('/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])[A-Za-z0-9]{8,}$/', $password)) {
    echo "Пароль должен состоять минимум из 8 символов (1 строчная, 1 заглавная, 1 цифра)!";
} else {
    $user_exists = false;
    $users = [];

    if (file_exists($users_file)) {
        $lines = file($users_file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);

        foreach ($lines as $line) {
            list($slogin, $spassword, $semail) = explode(",", $line);
            $users[] = [
                "login" => $slogin,
                "password" => $spassword,
                "email" => $semail
            ];
        }
    }
    foreach ($users as $user) {
        if ($login === $user['login'] && $email === $user['email']) {
            $user_exists = true;
            if (password_verify($password, $user['password'])) {
                echo "Добро пожаловать обратно, $login!";
            } else {
                echo "Неверный пароль!";
            }
            break;
        }
    }

    if (!$user_exists) {
        $hpassword = password_hash($password, PASSWORD_DEFAULT);
        $users[] = [
            "login" => $login,
            "password" => $hpassword,
            "email" => $email
        ];

        $file_content = "";
        foreach ($users as $user) {
            $file_content .= $user['login'] . "," . $user['password'] . "," . $user['email'] . "\n";
        }
        file_put_contents($users_file, $file_content);
        echo "Вы зарегистрировались!";
    }
}
?>