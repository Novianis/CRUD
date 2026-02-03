<?php
include 'config.php';

if (!isset($_GET['id'])) {
    header("Location: view-data.php");
    exit;
}

$id = (int) $_GET['id'];

mysqli_query($koneksi, "DELETE FROM tbtodo WHERE id=$id");

header("Location: view-data.php");
exit;
?>
