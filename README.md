# 🛍️ Full-Stack E-Commerce Shopping Platform

A secure, responsive, and production-ready full-stack **E-Commerce Application** built using **Spring Boot** (Java) for robust server-side business logic and **React.js** for a dynamic user experience. This project demonstrates modern enterprise software architecture, decoupling the presentation layer from backend operations using stateless RESTful APIs.

---

## 🏗️ Project Architecture & Design

The application follows a **decoupled, layered architecture** to ensure independent scalability and high fault tolerance:

*   **Presentation Layer (Frontend):** Developed with React.js as a Single Page Application (SPA), managing client-side routing, user actions, and interactive cart states.
*   **Application Logic Layer (Backend):** Powered by Spring Boot, handling data validations, JWT-based user authentication, routing mechanisms, and transactional workflows.
*   **Data Persistence Layer (Database):** Hosted on a MySQL Relational Database to ensure strict data consistency, integrity mapping, and structured index retrieval.

---

## 🧩 Key Features

*   **Secure Authentication:** Integrated JWT-based login mechanism with pre-seeded role permissions for separate Customer and Administrator environments.
*   **Dynamic Product Discovery:** Clean catalog views allowing real-time searching, item category sorting, and catalog navigation.
*   **Stateful Shopping Cart:** Tracks item additions, dynamic item counts, and removals synchronously.
*   **Secure Transaction Simulation:** Handles complex backend ordering pipelines from cart checking to historical data commit logs.
*   **Admin Dashboard:** Specialized administrative views allowing control over available inventory items, catalogs, and order reviews.

---

## 📁 Repository Directory Structure

```text
springboot-react-ecommerce/
├── Ecommerce-Backend/       # Spring Boot REST API source engine
│   ├── src/main/java/       # Controllers, Services, Repositories, and Entities
│   ├── src/main/resources/  # application.properties & database seeding scripts
│   └── pom.xml              # Maven dependency manager
└── Ecommerce-Frontend/      # React.js application client folder
    ├── src/components/      # Reusable navigation bars, forms, & product displays
    ├── src/pages/           # Screen view containers (Cart, Checkout, Catalog)
    └── package.json         # Node runtime framework packages
```

---

## 🛠️ Local Installation & Runtime Guide

Follow these sequential steps to fire up the system on your local machine:

### 1. Prerequisites
Ensure you have the following environments configured globally on your system:
*   Java Development Kit (JDK 17 or higher)
*   Apache Maven
*   Node.js (LTS version)
*   MySQL Server & Workbench

### 2. Database Schema Setup
1. Launch **MySQL Workbench** or access your terminal client.
2. Execute the following statement to allocate a dedicated database area:
   ```sql
   CREATE DATABASE ecomdb;
   ```

### 3. Backend Engine Startup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd Ecommerce-Backend
   ```
2. Open `src/main/resources/application.properties` and replace the credential strings with your local details:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/ecomdb
   spring.datasource.username=root
   spring.datasource.password=YOUR_LOCAL_MYSQL_PASSWORD
   ```
3. Boot up the Spring Boot environment using Maven:
   ```bash
   mvn clean
   mvn spring-boot:run
   ```
   *The server will initialize on `http://localhost:8080` and populate dummy inventory data automatically.*

### 4. Frontend Client Activation
1. Open a **second, separate** terminal window and access the client directory:
   ```bash
   cd Ecommerce-Frontend
   ```
2. Download the required open-source package layouts:
   ```bash
   npm install
   ```
3. Initiate the local development pipeline server:
   ```bash
   npm run dev
   ```
   *Your default web browser will open to `http://localhost:5173` showcasing the production-ready application layout.*

---

## 👤 Seeded Testing Credentials
Use the pre-seeded parameters below to test the platform's multi-role configurations instantly:

*   **Customer Environment Profile:**
    *   *Email:* `user@user.com`
    *   *Password:* `password`
*   **Administrative Access Profile:**
    *   *Email:* `admin@admin.com`
    *   *Password:* `password`
