<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>XI RPL 2</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <?php
    // Koneksi ke database
    include 'config.php';
    ?>
    <!-- form inputan -->
    <div class="container">
        <div class="card">
            <form action="prosesinput.php" method="post">
                <h2>Input Target Bulanan</h2>

                <label>Bulan</label>
                <input type="text" name="bulan" required>

                <label>Target</label>
                <input type="text" name="target1" required>

                <label>To Do</label>
                <input type="text" name="todo" required>

                <input type="submit" value="Simpan Data">
            </form>
        </div>
    </div>


</body>

</html>