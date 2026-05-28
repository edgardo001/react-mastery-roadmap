# ==== Stage 1: Build React frontend ====
FROM node:20-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# ==== Stage 2: Build Spring Boot backend ====
FROM maven:3.9-eclipse-temurin-21 AS backend-build
WORKDIR /app
COPY pom.xml .
COPY src ./src
COPY --from=frontend-build /app/frontend/dist ./src/main/resources/static
RUN mvn package -DskipTests

# ==== Stage 3: Runtime ====
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=backend-build /app/target/*.jar app.jar
EXPOSE 8080
ENV JWT_SECRET=clave-super-secreta-docker-2026
ENV JWT_ACCESS_EXPIRATION=900000
ENV JWT_REFRESH_EXPIRATION=604800000
ENTRYPOINT ["java", "-jar", "app.jar"]
