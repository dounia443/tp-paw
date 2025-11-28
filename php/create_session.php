<?php
require "db_connect.php";

$course = $_POST["course"];
$group = $_POST["group"];
$prof = $_POST["professor_id"];

$stmt = $conn->prepare(
    "INSERT INTO sessions (course, group_id, professor_id, status)
     VALUES (?, ?, ?, 'open')"
);

$stmt->execute([$course, $group, $prof]);

echo $conn->lastInsertId();
?>
