<?php
$date = date("Y-m-d");

$file = "../data/attendance_$date.json";

if (file_exists($file)) {
    die("Attendance for today already taken.");
}

$attendance = $_POST["attendance"];  // array

file_put_contents($file, json_encode($attendance, JSON_PRETTY_PRINT));

echo "Attendance saved.";
?>
