<?php
$student = [
    "student_id" => $_POST["student_id"],
    "name" => $_POST["name"],
    "group" => $_POST["group"]
];

$file = "../data/students.json";

$students = file_exists($file) ? json_decode(file_get_contents($file), true) : [];

$students[] = $student;

file_put_contents($file, json_encode($students, JSON_PRETTY_PRINT));

echo "Student added successfully";
?>
