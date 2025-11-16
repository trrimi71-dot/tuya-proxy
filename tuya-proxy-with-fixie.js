# Windows (PowerShell):
@"
{
  "name": "tuya-proxy",
  "version": "1.0.0",
  "main": "tuya-proxy-with-fixie.js",
  "scripts": {
    "start": "node tuya-proxy-with-fixie.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
"@ | Out-File -FilePath package.json -Encoding UTF8

# Mac/Linux:
cat > package.json << 'EOF'
{
  "name": "tuya-proxy",
  "version": "1.0.0",
  "main": "tuya-proxy-with-fixie.js",
  "scripts": {
    "start": "node tuya-proxy-with-fixie.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
EOF
