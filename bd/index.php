<?php
include 'db_config.php';

// Пример запроса для получения данных из таблицы news
$sql = "SELECT идентификатор, заголовок, содержание FROM news";
$result = $conn->query($sql);
?>

<!DOCTYPE html>
<html>
<head>
    <title>Новости</title>
</head>
<body> 
    <h1>Новости</h1>
    <?php
    if ($result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            echo "<h2>" . $row["заголовок"]. "</h2>";
            echo "<p>" . $row["содержание"]. "</p>";
        }
    } else {
        echo "0 results";
    }
    $conn->close();
    ?>
    
</body>
</html>