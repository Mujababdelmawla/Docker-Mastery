# WITHOUT multi-stage build — everything ends up in the final image
FROM ubuntu:latest

WORKDIR /app
COPY app.py .

RUN apt-get update && apt-get install -y python3 python3-pip

CMD ["python3", "app.py"]
