#!/bin/sh
set -eu

app='dist/Laboratory Equipment Borrowing System.app'
mkdir -p "$app/Contents/MacOS"
cp dist/Laboratory-Equipment-Borrowing-System "$app/Contents/MacOS/Laboratory Equipment Borrowing System"
chmod +x "$app/Contents/MacOS/Laboratory Equipment Borrowing System"

cat > "$app/Contents/Info.plist" <<'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key><string>Laboratory Equipment Borrowing System</string>
  <key>CFBundleDisplayName</key><string>Laboratory Equipment Borrowing System</string>
  <key>CFBundleIdentifier</key><string>com.timothydecastro.labequipment</string>
  <key>CFBundleVersion</key><string>1.0.0</string>
  <key>CFBundleShortVersionString</key><string>1.0.0</string>
  <key>CFBundleExecutable</key><string>Laboratory Equipment Borrowing System</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>LSMinimumSystemVersion</key><string>12.0</string>
</dict>
</plist>
PLIST

codesign --force --deep --sign - "$app"
ditto -c -k --sequesterRsrc --keepParent "$app" 'dist/Laboratory-Equipment-Borrowing-System-macOS-arm64.zip'
