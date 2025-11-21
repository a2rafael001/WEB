<?php
$weather = array(
    'temp' => '20 градусов',
    'hum' => '10%',
    'wspeed' => '12 м/c'
    
);
header('Content-Type: application/json');
echo json_encode($weather);
?>