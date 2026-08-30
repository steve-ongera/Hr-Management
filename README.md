# HR Management System

Simple full-stack HR system with login and employee CRUD.
**Spring Boot** (REST API + Spring Security + JWT) + **PostgreSQL** + **React (Vite)**.

## Features
- Login page — JWT-based authentication, token stored in browser and attached to every API call
- A default admin user is seeded automatically on first backend startup
- Employee CRUD: add, list, search, edit, delete
- Employee fields: full name, email (unique), phone, department, position, salary, date joined
- Auto-logout if the token is missing/expired (401 response)

## Default login
```
username: admin
password: admin123
```
(Seeded automatically the first time the backend runs — see `DataSeeder.java` if you want to change it.)

## 1. Database setup

```sql
CREATE DATABASE hr_db;
```

Tables (`employees`, `app_users`) are auto-created by Hibernate on first run.

## 2. Backend setup

Requires Java 17+ and Maven.

Edit `backend/src/main/resources/application.properties` if your DB credentials differ, and **change `jwt.secret`** to your own long random string before deploying anywhere real:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/hr_db
spring.datasource.username=postgres
spring.datasource.password=postgres
jwt.secret=change-this-to-a-long-random-secret-key-at-least-256-bits-please
```

Run:

```bash
cd backend
./mvnw spring-boot:run
```

API available at `http://localhost:8080`.

### Endpoints

| Method | Path                  | Auth required | Description             |
|--------|-----------------------|----------------|--------------------------|
| POST   | /api/auth/login       | No             | Login, returns JWT token |
| GET    | /api/employees        | Yes            | List all employees       |
| GET    | /api/employees?search=term | Yes       | Search employees          |
| GET    | /api/employees/{id}   | Yes            | Get one employee          |
| POST   | /api/employees        | Yes            | Create employee           |
| PUT    | /api/employees/{id}   | Yes            | Update employee           |
| DELETE | /api/employees/{id}   | Yes            | Delete employee           |

Send the token from login as `Authorization: Bearer <token>` on every employee request.

Sample login request:
```json
{ "username": "admin", "password": "admin123" }
```

Sample employee POST body:
```json
{
  "fullName": "Grace Njeri",
  "email": "grace.njeri@example.com",
  "phoneNumber": "+254712345678",
  "department": "Finance",
  "position": "Accountant",
  "salary": 85000,
  "dateJoined": "2024-03-15"
}
```

## 3. Frontend setup

Requires Node.js 18+.

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173`. You'll see the login screen first — sign in with the default admin credentials, then manage employees from the dashboard.

## Notes
- The frontend stores the JWT in `localStorage` for simplicity. For stricter security in production, consider httpOnly cookies instead.
- For production: use environment variables for DB credentials and `jwt.secret`, replace `ddl-auto=update` with Flyway/Liquibase migrations, and add HTTPS.
- To add more users, insert directly into `app_users` with a BCrypt-hashed password, or extend `AuthController` with a registration endpoint.
