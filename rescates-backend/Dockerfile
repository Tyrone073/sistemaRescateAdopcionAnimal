# Etapa 1: Construcción (compila el proyecto con Maven)
# IMPORTANTE: Si <java.version> en pom.xml es 17, cambie "21" por "17". Si es 25, use "25".
FROM maven:3.9-eclipse-temurin-25 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests
# Etapa 2: Ejecución (imagen ligera con solo Java para correr el archivo .jar)
FROM eclipse-temurin:25-jdk-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]