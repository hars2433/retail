# Retail Billing System - Run Guide


## Requirements

Install these tools before running the project:

- Java 17 or later
- Maven
- Node.js and npm
- MySQL Server
- VS Code or any code editor

## 1. Open The Project

Open the main project folder

The folder should contain:

```text
backend
frontend
README.md
```

## 2. Create The Database

Start MySQL Server.

Open a terminal and login to MySQL using MySQL username and password:

```bash
mysql -u <your_mysql_username> -p
```

Create the database:

```sql
CREATE DATABASE retail_billing;
exit;
```


## 3. Configure Database Connection

Open this backend configuration file:

```text
backend/src/main/resources/application.properties
```

Set the database URL, username, and password to match your local MySQL setup:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/retail_billing?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=<your_mysql_username>
spring.datasource.password=<your_mysql_password>
```

Save the file.

## 4. Start The Backend

Open a terminal in the project folder.

Go to the backend folder:

```bash
cd backend
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Wait until the terminal shows that the application has started on port `8080`.

Do not close this terminal while using the project.

Backend URL:

```text
http://localhost:8080
```

Swagger API documentation:

```text
http://localhost:8080/swagger-ui.html
```

## 5. Start The Frontend

Open a second terminal in the project folder.

Go to the frontend folder:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

If PowerShell blocks `npm`, use:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the frontend URL shown in the terminal. It is usually:

```text
http://localhost:5173
```

Do not close this terminal while using the project.

## 6. Login To The Application

The application creates demo users automatically when the backend starts.

Admin login:

```text
Email: admin@retail.local
Password: admin123
```

User login:

```text
Email: user@retail.local
Password: user123
```

## Notes

- MySQL Server must be running before starting the backend.
- The backend terminal must stay open.
- The frontend terminal must stay open.
- If the backend terminal stops after showing an error, check the database name, username, and password in `application.properties`.
- If the frontend cannot load data, make sure the backend is running on `http://localhost:8080`.
