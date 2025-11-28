<?php
require "db_connect.php";

$session_id = $_POST["session_id"];

$stmt = $conn->prepare("UPDATE sessions SET status='closed' WHERE id=?");
$stmt->execute([$session_id]);

echo "Session closed.";
?>
