# WITH multi-stage build — build tools stay in stage 1, never reach the final image

# Stage 1: Build stage
FROM python:3.11-slim AS builder
RUN apt-get update && apt-get install -y python3
WORKDIR /app
COPY app.py .

# Stage 2: Runtime stage (this is what actually ships)
FROM python:3.11-alpine
WORKDIR /app
COPY --from=builder /app /app

CMD ["python3", "app.py"]
