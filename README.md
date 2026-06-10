# NestJS User API

## Overview

This project is a REST API built using NestJS, TypeORM, and MySQL.

The API mimics the user list structure provided by DummyJSON and serves user data stored in a MySQL database.

## Tech Stack

* Node.js
* NestJS
* TypeORM
* MySQL
* TypeScript

## Prerequisites

Ensure the following software is installed:

* Node.js
* MySQL Server
* Git

## Installation

Clone the repository:

git clone <repository-url>
cd nestjs-user_management

Install dependencies:

npm install

## Environment Variables

Create a `.env` file in the project root.

Example:

PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=user_management

## Database Setup

Login to MySQL:

mysql -u root -p

Create the database:

CREATE DATABASE user_management;

If using TypeORM synchronize mode, tables will be created automatically when the application starts.

If migrations are included:

npm run migration:run


## Seed Data

Execute the provided seed script:

SOURCE database/seed.sql;

Or import the provided SQL dump file.

## Running the Application

Development mode:

npm run start:dev

Production mode:

npm run build
npm run start:prod


Application runs on:

http://localhost:3000

## API Endpoints

### Get Users

GET /users

Example:

GET http://localhost:3000/users

Sample Response:

{
  "success": true,
    "count": 1,
    "users": [
        {
            "id": 1,
            "firstName": "Emily",
            "lastName": "Johnson",
            "age": 28,
            "gender": "female",
            "email": "emily@example.com",
            "phone": "9876543210",
            "username": "emilys",
            "birthDate": "1996-05-30",
            "image": "https://dummyimage.com/150"
        }
    ]
}

## Project Structure

src/
 ├── users/
 │    ├── entities/
 │    ├── users.controller.ts
 │    ├── users.service.ts
 │    └── users.module.ts
 │
 ├── app.module.ts
 └── main.ts

## Notes

* User data is stored in MySQL.
* Environment variables are used for database configuration.
* TypeORM is used for database access.
* SQL injection risks are mitigated through TypeORM parameterized queries.
* Error handling is implemented using NestJS exception handling mechanisms.

