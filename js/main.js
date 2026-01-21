<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pactica PHP</title>
</head>
<body>
    <form action="index.php" method="POST">
        Name : <input type="text" name="name"><br>
        E-mail : <input type="text" name="mail"><br>
        Website : <input type="text" name="website"><br>
        Comment : <textarea name="comment" rows="5" cols="40"></textarea><br>
        <input type="radio" name="gender" value="female">Female
        <input type="radio" name="gender" value="male">Male
        <input type="radio" name="gender" value="other">Other<br>
        <input type="submit">
    </form>
</body>
</html>