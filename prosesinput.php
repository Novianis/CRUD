<!-- get data dari form -->
<?php
include 'config.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $bulan = $_POST['bulan'];
    $target1 = $_POST['target1'];
    $todo = $_POST['todo'];

    // insert data ke database
    $sql = "INSERT INTO tbtodo (bulan, target1, todo) VALUES ('$bulan', '$target1', '$todo')";
    $result = mysqli_query($koneksi, $sql);

    // Tutup koneksi
    mysqli_close($koneksi);

    // Redirect ke halaman index.php
    header("Location: view-data.php");
    exit();
}
?>