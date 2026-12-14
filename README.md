# Türkçe en 60 días

Curso de turco básico para hispanohablantes en 8 semanas, como app instalable (PWA): lecciones con audio, repaso de tarjetas con repetición espaciada (SM-2, como Anki), juegos, escenas de diálogo, frasero y exportación a Anki.

## Archivos

- `index.html`, `styles.css`, `app.js`: la app.
- `data.js`: el contenido del curso (semanas, lecciones, gramática, escenas, alfabeto).
- `firebase-config.js`: datos del proyecto de Firebase para sincronizar. No son secretos.
- `sw.js`: modo sin conexión. `manifest.webmanifest` e `icons/`: instalación.

## Progreso y sincronización

El progreso se guarda primero en el dispositivo (localStorage), así que la app anda sin internet. Con sesión iniciada (cuenta de Google), se guarda además un documento `users/{uid}` en Firestore y se combina con el de los otros dispositivos: de cada tarjeta gana el repaso más reciente, las lecciones y logros se quedan con la fecha más antigua y los puntos con el valor más alto. Restaurar una copia o borrar el progreso empieza una "época" nueva, que reemplaza lo que tengan los demás dispositivos.

Reglas de Firestore:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

## Audio

Usa la voz turca del dispositivo (síntesis de voz del navegador). En Android hay que tener instalados los datos de voz en turco del motor de Google; en la compu, Microsoft Edge trae voces turcas muy buenas.
