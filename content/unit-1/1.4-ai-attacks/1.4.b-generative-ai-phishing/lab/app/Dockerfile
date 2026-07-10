# Offline: base image is loaded from vendor/images via the VM local registry (no internet pull).
FROM python:3.11-slim
WORKDIR /app
COPY server.py /app/server.py
EXPOSE 80
CMD ["python", "server.py"]
