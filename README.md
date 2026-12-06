# A Christmas Gift For You ❤️

A romantic, interactive digital Christmas gift built with clean HTML, CSS, and vanilla JavaScript.

## Folder Structure

```text
christmas-love-surprise/
├── assets/         # Place her picture & your 3 Polaroid photos here
├── index.html      # Main HTML structure
├── style.css       # Deep burgundy & champagne gold luxury styling
├── script.js       # Interactive rose drag-and-drop, music box & message reveal
└── README.md       # Setup and deployment instructions
```

## How to Add Your Pictures & Customize the Message

1. Add her main portrait (e.g. `her.jpg`) and up to 3 couple photos (`photo1.jpg`, `photo2.jpg`, `photo3.jpg`) into the `assets/` folder.
2. Open `script.js` and edit `GIFT_CONFIG` at the top of the file:
   - Set `herPhotoUrl: "assets/her.jpg"`
   - Update `herName` (e.g. `"For Sarah ❤️"`)
   - Update the `memories` array with `imageUrl: "assets/photo1.jpg"` and your custom captions.
   - Edit `messageLines` if you want to personalize any line of the Christmas letter.

## Hosting Free on GitHub Pages

1. Create a new public repository on GitHub (e.g., `christmas-love-surprise`).
2. Upload all files and the `assets` folder into the repository.
3. Go to **Settings → Pages**, select the `main` branch and `/ (root)` folder, and click **Save**.
4. Share your live link with her! ❤️
