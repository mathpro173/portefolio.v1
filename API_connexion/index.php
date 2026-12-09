<?php
$fichier = file_get_contents('connexion.json');
$tableau = json_decode($fichier,true);

$login = $_GET['login'];
$password = $_GET['password'];

for ($i = 0; $i < count($tableau["admin"]); $i++) {
    if ($tableau["admin"][$i]['login'] == $login) {

        if ($tableau["admin"][$i]['password'] == $password) {
            echo "Connexion réussie";
            break;
        } else {
            echo "Mot de passe incorrect";
        }
    }
}

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Connexion</title>
    
</head>
<body>
   <form action="index.php" method="GET">
        <label for="login">Identifiant:</label>
        <input type="text" id="login" name="login">
        <label for="password">Password:</label>
        <input type="password" id="password" name="password">
        <input type="submit" value="Se connecter">
   </form>
</body>
</html>
