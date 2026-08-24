#!/bin/bash
sudo docker build -t cloud-portfolio:latest .
sudo docker stop portfolio-container
sudo docker rm portfolio-container
sudo docker run -d -p 8081:80 --name portfolio-container cloud-portfolio:latest