# Andrea Training Program

Andrea Training Program is a standalone workout and nutrition app built from the supplied Gym Plan V8.7 ZIP. The starting program uses three nonconsecutive full-body days and mostly familiar gym machines. Most exercises call for two sets of 8–12 reps. Balance holds are 15–30 seconds per side near sturdy support. The roughly 40-minute session estimate excludes optional 20-minute cardio. Nutrition targets start blank.

## Install

Serve these files together over HTTPS at a dedicated URL, on a separate origin or under a dedicated folder such as `/family-strength/`. Give the app its own folder even if it shares a website with Gym Plan. Open that URL in Safari on iPhone and choose Share → Add to Home Screen. For a desktop preview, serve the folder on localhost. Opening the HTML directly from the ZIP does not support installation, offline caching, or camera scanning.

The installation uses its own manifest scope, local storage, and cache. The app works offline after a successful online visit. Food database lookups, YouTube and the scanner's first-time library download require internet access. Camera scanning also requires browser permission.

## Back up

Use Program → Backup & Restore to export both workout and nutrition data. Keep the JSON file. Andrea Training Program accepts backups exported by Andrea Training Program.
