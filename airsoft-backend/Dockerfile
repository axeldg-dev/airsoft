# Étape 1 : Utilisation d'une image JDK 21 pour la compilation
FROM eclipse-temurin:21-jdk as build
WORKDIR /app

# Copier tous les fichiers du projet dans le conteneur
COPY . .

# Rendre mvnw exécutable
RUN chmod +x ./mvnw

# Exécuter la commande pour construire le projet
RUN ./mvnw clean package -DskipTests

# Étape 2 : Utilisation d'une image JRE pour exécuter l'application
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/airsoft-backend-0.0.1-SNAPSHOT.jar app.jar

# Exposer le port 8080
EXPOSE 8080

# Lancer l'application
CMD ["java", "-jar", "app.jar"]