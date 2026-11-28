#!/bin/sh
set -eu

name='De_Castro_Timothy_SE2_Finals_Culminating_Activity'
root="dist/$name"
mkdir -p "$root/Desktop App" "$root/Source Code/src" "$root/Source Code/test" "$root/Source Code/scripts"

cp 'dist/Laboratory-Equipment-Borrowing-System.exe' "$root/Desktop App/"
cp -R 'dist/Laboratory Equipment Borrowing System.app' "$root/Desktop App/"
cp index.html styles.css package.json package-lock.json launcher.cjs README.md .gitignore "$root/Source Code/"
cp src/*.js "$root/Source Code/src/"
cp test/*.js "$root/Source Code/test/"
cp scripts/*.sh "$root/Source Code/scripts/"

cat > "$root/START HERE.txt" <<'TEXT'
Laboratory Equipment Borrowing System
De Castro, Timothy Rhine L. | BCS43 | SE2 Finals Culminating Activity

Desktop App contains the programs:
  Mac (Apple Silicon): double-click Laboratory Equipment Borrowing System.app
  Windows (64-bit): double-click Laboratory-Equipment-Borrowing-System.exe

The program opens in your default browser. Keep it running while you use it.
If port 8000 is busy, it automatically chooses another local port.
The Mac app is not notarized, so macOS may require approval in System Settings > Privacy & Security on first launch.

Source Code contains the complete app and automated tests.
See Source Code/README.md for source run instructions.
TEXT

ditto -c -k --sequesterRsrc --keepParent "$root" "dist/$name.zip"
