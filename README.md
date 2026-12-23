# Assignment 2 — Personal Portfolio Management System 
Shakhriyar Nurlanov  
SE-2512

## 1. Project Overview
The purpose of this assignment is to develop a backend application using Node.js and Express.js for managing personal portfolio information.

## 2. Technologies Used

- **Node.js** — JavaScript runtime environment.
- **Express.js** — Web framework for building the backend application.
- **JavaScript** — Main programming language.
- **Postman** — API testing tool.
- **Git and GitHub** — Version control and project hosting.

## 3. Project Structure

The project follows the MVC architecture and separates application logic into different folders.

```text
Assignment2-Backend/
│
├── controllers/
│   └── profileController.js
│
├── models/
│   └── profileModel.js
│
├── routes/
│   └── profileRoutes.js
│
├── middleware/
│   ├── validateProfile.js
│   └── errorHandler.js
│
├── screenshots/
│
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

### Description of Main Components

**app.js**

The main application file. It initializes Express, configures JSON parsing, registers middleware, connects routes, handles unknown routes, and starts the server on port 3000.

**models/profileModel.js**

Manages profile data using a JavaScript array. It contains functions for retrieving, creating, updating, and deleting profiles.

**controllers/profileController.js**

Contains the application logic for processing HTTP requests. It communicates with the Model and returns appropriate JSON responses and HTTP status codes.

**routes/profileRoutes.js**

Defines API endpoints using `express.Router()` and connects them to the corresponding Controller functions.

**middleware/validateProfile.js**

Validates incoming profile data before creating or updating a profile.

**middleware/errorHandler.js**

Provides centralized handling of unexpected server errors and malformed JSON requests.

## 4. MVC Architecture

The application uses the Model-View-Controller (MVC) architectural pattern.

The responsibilities are divided into three main components:

**Model**

The Model manages application data. In this project, profiles are stored in a JavaScript array.

**View**

A separate frontend is not required for this assignment. JSON responses are returned directly to the client.

**Controller**

The Controller processes incoming requests, communicates with the Model, and prepares HTTP responses.

### Request Flow

1. The client sends an HTTP request through Postman.
2. The request reaches the appropriate Route.
3. Middleware validates the incoming data when necessary.
4. The Controller processes the request.
5. The Model retrieves or modifies the profile data.
6. The Controller returns a JSON response.

## 5. Project Setup and Installation

### Step 1 — Initialize the project

The project was initialized using:

```bash
npm init -y
```

This command creates the `package.json` file containing project information and dependencies.

### Step 2 — Install Express

Express was installed using:

```bash
npm install express
```

### Step 3 — Configure the Express server

The application was configured to use port 3000.

The following middleware was added:

```javascript
app.use(express.json());
```

This allows Express to parse incoming JSON request bodies.

### Step 4 — Start the application

The server can be started using:

```bash
node app.js
```

Expected terminal output:

```text
Server is running on port 3000
```

## 6. API Documentation

Base URL:

```text
http://localhost:3000
```

The application implements five main API endpoints.

| HTTP Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | /api/profiles | Retrieve all profiles | 200 |
| GET | /api/profiles/:id | Retrieve a profile by ID | 200 |
| POST | /api/profiles | Create a new profile | 201 |
| PUT | /api/profiles/:id | Update an existing profile | 200 |
| DELETE | /api/profiles/:id | Delete a profile | 200 |

### Profile Data Structure

Each profile contains the following fields:

```json
{
    "id": 1,
    "name": "Alex Johnson",
    "email": "alex@gmail.com",
    "title": "Web Developer",
    "biography": "I am a beginner web developer."
}
```

### GET — Retrieve All Profiles

**Endpoint:**

```http
GET /api/profiles
```

Returns all available profiles.

### GET — Retrieve Profile by ID

**Endpoint:**

```http
GET /api/profiles/1
```

Returns a specific profile using its ID.

If the profile does not exist, the server returns 404 Not Found.

### POST — Create a New Profile

**Endpoint:**

```http
POST /api/profiles
```

Example JSON request:

```json
{
    "name": "Askar Akhmetov",
    "email": "askar@gmail.com",
    "title": "Backend Developer",
    "biography": "I am a software engineering student."
}
```

The server validates the required fields and creates a new profile with a unique ID.

Successful creation returns 201 Created.

### PUT — Update an Existing Profile

**Endpoint:**

```http
PUT /api/profiles/3
```

Example JSON request:

```json
{
    "name": "Askar Akhmetov",
    "email": "askar.new@gmail.com",
    "title": "Full Stack Developer",
    "biography": "I am learning backend development with Node.js and Express."
}
```

Updates the information of an existing profile.

All four profile fields must be provided.

### DELETE — Delete a Profile

**Endpoint:**

```http
DELETE /api/profiles/3
```

Deletes the profile with the specified ID.

If the profile does not exist, the server returns 404 Not Found.

## 7. Middleware and Input Validation

Custom middleware was implemented to validate profile information before creating or updating profiles.

The validation checks include:

- All required fields must be provided.
- All fields must contain string values.
- Fields cannot contain only whitespace.
- Email must contain the `@` character.

If validation fails, the server returns:

```http
400 Bad Request
```

Example error response:

```json
{
    "success": false,
    "message": "All fields are required"
}
```

The application also includes request logging middleware that displays the HTTP method and URL in the terminal.

The `next()` function passes control to the next middleware or Controller when validation succeeds.

## 8. Error Handling

Centralized error-handling middleware is implemented in `middleware/errorHandler.js`.

The application handles the following situations:

| Status Code | Description |
|---|---|
| 200 | Request completed successfully |
| 201 | Profile created successfully |
| 400 | Invalid request data or malformed JSON |
| 404 | Profile or route not found |
| 500 | Unexpected internal server error |

### Examples of Error Responses

**Invalid JSON:**

```json
{
    "success": false,
    "message": "Invalid JSON format"
}
```

**Profile Not Found:**

```json
{
    "success": false,
    "message": "Profile not found"
}
```

**Unknown Route:**

```json
{
    "success": false,
    "message": "Route not found"
}
```

These responses provide clear information about request failures.

## 9. Postman Testing

All API endpoints were tested using Postman.

Both successful and unsuccessful requests were tested to verify the functionality of the application.

### 9.1 GET — Retrieve All Profiles

Screenshot showing the successful retrieval of all profiles.
<img width="1590" height="971" alt="{602744FA-C04D-4B83-BFAF-37E363F61485}" src="https://github.com/user-attachments/assets/e405cd1a-c6a0-4333-84c6-ae20f13321ae" />


### 9.2 GET — Retrieve Profile by ID

Screenshot showing the retrieval of a specific profile.

<img width="1008" height="601" alt="{A3D8DB3C-792E-4069-B7B2-B59D35DA677D}" src="https://github.com/user-attachments/assets/17855a3b-7fa8-4b9b-966a-ac05d2d3b16c" />


### 9.3 POST — Create Profile

Screenshot showing the successful creation of a new profile.

<img width="955" height="603" alt="{8FD81DEF-E2D5-4485-86B0-1D32919F536B}" src="https://github.com/user-attachments/assets/0776a67a-aac3-456f-81be-837059a100a4" />


### 9.4 PUT — Update Profile

Screenshot showing the successful update of profile information.

<img width="1096" height="632" alt="{8A3ADE82-16DA-4721-836E-1014B8D17FE9}" src="https://github.com/user-attachments/assets/31df704a-ed4f-4c57-b687-62f88dff2740" />


### 9.5 DELETE — Delete Profile

Screenshot showing the successful deletion of a profile.

<img width="1037" height="609" alt="{29EB81F2-537F-45A3-A5A8-605C029660BF}" src="https://github.com/user-attachments/assets/f3b98156-799b-44f9-bfb8-55cd087c82fa" />


### 9.6 Validation — Missing Required Field

Screenshot showing the 400 Bad Request response when a required field is missing.

<img width="920" height="547" alt="{F8FBA124-0EB0-4738-AD78-A2A337F0A10A}" src="https://github.com/user-attachments/assets/9ca4cbfd-974f-4af3-bf19-c1c17cd2b9b6" />


### 9.7 Validation — Invalid Email

Screenshot showing the 400 Bad Request response for an invalid email address.

<img width="926" height="912" alt="{D7CA1E18-DDC9-4D8F-A113-C4965C9E49DA}" src="https://github.com/user-attachments/assets/45c0248a-a67d-47a0-8ca3-4bed90d97808" />


### 9.8 Error Handling — Nonexistent Profile

Screenshot showing the 404 Not Found response.
<img width="896" height="326" alt="{120D9CEA-54D3-4366-B1C4-9713D57AE7E0}" src="https://github.com/user-attachments/assets/6eecc13d-20c6-46e5-b2da-8677c91d7b25" />


### 9.9 Error Handling — Unknown Route

Screenshot showing the response when accessing an undefined endpoint.

![Unknown Route](screenshots/unknown-route.png)

### 9.10 Error Handling — Invalid JSON

Screenshot showing the 400 Bad Request response for malformed JSON.

<img width="921" height="486" alt="{07A0CF8A-8D43-49B9-AF4E-C6382748C79C}" src="https://github.com/user-attachments/assets/186ab062-136d-460c-962e-b5499691a2eb" />


## 10. Testing Results

The following test cases were used to verify the application:

| Test Case | Expected Result |
|---|---|
| Retrieve all profiles | 200 OK |
| Retrieve profile by ID | 200 OK |
| Create a profile | 201 Created |
| Update a profile | 200 OK |
| Delete a profile | 200 OK |
| Create profile without required fields | 400 Bad Request |
| Create profile with invalid email | 400 Bad Request |
| Retrieve nonexistent profile | 404 Not Found |
| Access unknown route | 404 Not Found |
| Send malformed JSON | 400 Bad Request |

## 11. Conclusion

During this assignment, I developed a backend application using Node.js and Express.js.

I implemented the MVC architecture and separated the application into Models, Controllers, Routes, and Middleware.

I also developed all five CRUD operations for profile management, implemented input validation, and added centralized error handling.

Finally, I tested the API endpoints using Postman, including both successful requests and error scenarios.

This assignment helped me understand how Express applications are structured, how HTTP requests are processed, and how middleware and controllers work together in a backend application.
