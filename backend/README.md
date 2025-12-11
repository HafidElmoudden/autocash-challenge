# Autocash Backend

Backend API for car management.

## Tech Stack
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- H2 Database
- Maven

## How to Run

1. Go to backend folder:
```
cd backend
mvn spring-boot:run
```

Server starts on `http://localhost:8080`

## API Endpoints

- GET `/api/voitures` - Get all cars
- GET `/api/voitures/{id}` - Get car by ID
- POST `/api/voitures` - Create car
- PUT `/api/voitures/{id}` - Update car
- DELETE `/api/voitures/{id}` - Delete car
- GET `/api/voitures/search?query=` - Search cars

## Database

H2 Console: `http://localhost:8080/h2-console`
- URL: `jdbc:h2:mem:autocashdb`
- User: `sa`
- Password: (empty)
