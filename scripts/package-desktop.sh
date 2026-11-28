#!/bin/sh
set -eu

folder='dist/Laboratory Equipment Borrowing System'
mkdir -p "$folder"
cp -R 'dist/Laboratory Equipment Borrowing System.app' "$folder/"
cp 'dist/Laboratory-Equipment-Borrowing-System.exe' "$folder/"
cat > "$folder/START HERE.txt" <<'TEXT'
Laboratory Equipment Borrowing System

Mac (Apple Silicon): Open "Laboratory Equipment Borrowing System.app".
Windows (64-bit): Open "Laboratory-Equipment-Borrowing-System.exe".

The app opens in your default browser. Keep the app running while you use it.
Your records are saved in that browser on this computer.
TEXT

ditto -c -k --sequesterRsrc --keepParent "$folder" 'dist/Laboratory-Equipment-Borrowing-System-Desktop.zip'
