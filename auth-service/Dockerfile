#FROM openjdk:21-jdk-slim
#WORKDIR /app
#COPY  target/springboot_auth-0.0.1-SNAPSHOT.jar /app/springboot_auth-0.0.1-SNAPSHOT.jar
#EXPOSE 8080
#ENTRYPOINT ["java", "-jar", "springboot_auth-0.0.1-SNAPSHOT.jar"]
# Multi-stage build (avanzato)
# FROM maven:3.9.6-eclipse-temurin-21 AS builder
# WORKDIR /build
# COPY . .
# RUN mvn clean package -DskipTests
# FROM openjdk:21-jdk-slim
# WORKDIR /app
# COPY --from=builder /build/target/auth-service-1.0.0.jar app.jar
# EXPOSE 8080
# ENTRYPOINT ["java", "-jar", "app.jar"]

# === STAGE 1: BUILD 
#FROM maven:3.9.9-eclipse-temurin-21 AS builder
FROM maven:3.9.9-eclipse-temurin-21-jammy AS builder
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# === STAGE 2: RUNTIME ===
#FROM openjdk:21-jdk-slim
FROM eclipse-temurin:21-jdk-jammy
WORKDIR /app
COPY --from=builder /app/target/springboot_auth-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]