K VIBZ — ADDITIONAL PORTFOLIO UPGRADE
=====================================

This pack adds six sections/features without replacing your existing pages.

FILES
-----
achievements.html / achievements.css / achievements.js
studio.html / studio.css / studio.js
journal.html / journal.css / journal.js
project-details.html / project-details.css / project-details.js
enhancements.css / enhancements.js
media-kit.html / media-kit.css

INSTALLATION IN ONECOMPILER
---------------------------
1. Open your existing K VIBZ project.
2. Create each file using the exact filename shown in this pack.
3. Copy the contents of each file into its matching OneCompiler file.
4. Keep your existing files, including styles.css, script.js, config.js,
   portfolio.html, and your existing image/audio folders.
5. These new HTML pages load styles.css first, then their own page CSS.
6. Add the new page names to your existing navigation menu when you are ready:
   Achievements -> achievements.html
   Studio       -> studio.html
   Journal      -> journal.html
   Projects     -> project-details.html
   Media Kit    -> media-kit.html

ASSETS
-----
The Studio page expects the four audio files to be in the same folder as
studio.html, matching the filenames below:
- Online k_ vibe.mp3
- Shake u Body Ky.mp3
- The 1st.mp3
- holi by fenzo final project 2.mp3

It expects cover images in your existing images folder:
- images/skull.jpg
- images/salsa.jpg
- images/unknown.jpg
- images/guitarist.jpg

If your files are stored elsewhere, edit the src paths in studio.html.
The page will still load if a cover image is missing, but the audio track
will only play if the MP3 path and filename match exactly.

PERSONAL INFORMATION
--------------------
No awards, certificates, dates, or external social accounts have been invented.
Replace every [ADD ...] placeholder with true information, or remove that card.
The project-details page includes example project descriptions based on themes
you have discussed. Edit the details to match what you actually completed.

ENHANCEMENTS
------------
To enable the optional theme toggle and reading progress bar on your existing
pages, add these two lines before </body> on each page:
<link rel="stylesheet" href="enhancements.css">
<script src="enhancements.js" defer></script>

The enhancements script adds its own controls and does not require changes to
your existing script.js. If your page already has a theme toggle or back-to-top
button, remove one version to avoid duplicates.

IMPORTANT
---------
Test one page at a time after adding the files. First test achievements.html,
then studio.html, journal.html, project-details.html, and media-kit.html.
This pack does not overwrite your current website files.
