<?php

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $data = $_POST["data"];

    $file = fopen("data.txt", "a");
    fwrite($file, $data . "\n");
    fclose($file);

    // read full history
    $history = file_get_contents("data.txt");

    echo $history;
}

?>