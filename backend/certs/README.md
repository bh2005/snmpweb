# Eigene CA-Zertifikate

Hinter einem Proxy mit TLS-Inspection die Root- und Zwischen-CA als `*.crt` (PEM) in diesen
Ordner legen. Der Docker-Build bindet sie ein. Die Dateien bleiben lokal (siehe `.gitignore`).
