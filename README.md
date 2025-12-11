# Autocash App

Hey! This is the technical test project for the Autocash internship. It's a full-stack mobile app for managing car inventories.

## 🛠️ Technologies Used

**Backend:**
*   Java 17
*   Spring Boot 3.2.0
*   H2 Database (In-memory)
*   Maven

**Mobile:**
*   React Native (Expo SDK 51)
*   TypeScript
*   Expo Router

## 🔌 API Endpoints

The backend runs on port `8080`. Here are the main endpoints:

*   `GET /api/voitures` - Get all cars
*   `GET /api/voitures/{id}` - Get car details
*   `GET /api/voitures/search?query={q}` - Search cars
*   `POST /api/voitures` - Add a new car
*   `PUT /api/voitures/{id}` - Update a car
*   `DELETE /api/voitures/{id}` - Delete a car

## 📱 Screens

Here's what the app looks like:

### Home & Search
<div style="display: flex; gap: 10px;">
  <img src="screenshots/home.png" width="200" alt="Home Screen" />
  <img src="screenshots/search.png" width="200" alt="Search Screen" />
</div>

### Car Details
<div style="display: flex; gap: 10px;">
  <img src="screenshots/details-1.png" width="200" alt="Details Screen 1" />
  <img src="screenshots/details-2.png" width="200" alt="Details Screen 2" />
</div>

### Add Car
<div style="display: flex; gap: 10px;">
  <img src="screenshots/add-car-1.png" width="200" alt="Add Car Screen 1" />
  <img src="screenshots/add-car-2.png" width="200" alt="Add Car Screen 2" />
</div>

## 🚀 How to Run

### 1. Start the Backend
Navigate to the backend folder and run:
```bash
cd backend
mvn spring-boot:run
```
The server will start at `http://localhost:8080`.

### 2. Start the Mobile App
Navigate to the mobile folder and run:
```bash
cd mobile
npm install
npx expo start
```
Scan the QR code with your phone (using Expo Go) or run on an emulator.

> **Note:** If you are running on a physical device, make sure to update the `API_BASE_URL` in `mobile/constants/config.ts` with your computer's local IP address.
