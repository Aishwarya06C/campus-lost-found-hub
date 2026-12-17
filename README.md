Campus Lost & Found Hub

Project Overview

Campus Lost & Found Hub is a Spring Boot-based application that helps students report, retrieve, and manage lost and found items within a campus.

Technologies Used

* Java 17
* Spring Boot 3
* Maven
* REST APIs
* JUnit 5
* Docker
* GitHub Actions
* Docker Hub

Features

* Report lost or found items.
* Retrieve all reported items.
* Retrieve an item using its ID.
* Update item status.
* Delete item records.

REST API Endpoints

Method	Endpoint	Purpose
POST	/api/items	Create an item
GET	/api/items	Retrieve all items
GET	/api/items/{id}	Retrieve an item
PATCH	/api/items/{id}/status	Update item status
DELETE	/api/items/{id}	Delete an item

Run Locally

mvn clean verify
mvn spring-boot:run

Application URL: http://localhost:8080

Run Using Docker

docker pull ai5hu/campus-lost-found:latest
docker run -d -p 8082:8080 --name campus-test ai5hu/campus-lost-found:latest

Application URL: http://localhost:8082/api/items

CI/CD Pipeline

GitHub Actions automatically:

1. Builds the Java application.
2. Runs automated tests.
3. Builds the Docker image.
4. Pushes the image to Docker Hub after a successful push to main.

Team Contributions

* Member 1: GitHub repository management, CI/CD and Docker Hub integration.
* Member 2: Backend REST API development.
* Member 3: Automated testing and Docker configuration.

Storage

The current implementation uses in-memory storage. Data is not persistent across application restarts.

Repository

https://github.com/Aishwarya06C/campus-lost-found-hub

Docker Hub

https://hub.docker.com/r/ai5hu/campus-lost-found
