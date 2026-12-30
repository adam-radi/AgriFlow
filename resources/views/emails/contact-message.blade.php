<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Nouveau message de contact AgriFlow</title>
</head>
<body style="font-family: Arial, sans-serif; color: #15372f; background: #f6f8f5; padding: 24px;">
    <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e9e3; border-radius: 12px; padding: 24px;">
        <h2 style="margin-top: 0; color: #15372f;">Nouveau message depuis AgriFlow</h2>
        <p><strong>Nom / Entreprise :</strong> {{ $data['name'] }}</p>
        <p><strong>Email :</strong> {{ $data['email'] }}</p>
        <p><strong>Profil :</strong> {{ $data['role'] }}</p>
        <hr style="border: none; border-top: 1px solid #e2e9e3; margin: 16px 0;">
        <p style="margin-bottom: 6px;"><strong>Message :</strong></p>
        <p style="white-space: pre-line; line-height: 1.6; color: #34413a;">{{ $data['message'] }}</p>
    </div>
</body>
</html>
