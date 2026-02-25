# Authentication System (Flask + PostgreSQL)

## Project Overview

This is a backend authentication system built using Flask.\
It provides user registration and login functionality with secure
password hashing and database integration.

The system follows a structured backend architecture using: - Flask (API
layer) - SQLAlchemy (ORM) - PostgreSQL (Database) - Flask-CORS
(Cross-Origin handling)

------------------------------------------------------------------------

## Tech Stack

-   Python
-   Flask
-   SQLAlchemy
-   PostgreSQL
-   Flask-CORS
-   dotenv (Environment variables)

------------------------------------------------------------------------

## Project Structure

auth-system/ │ ├── app.py \# Main application entry point\
├── config.py \# Configuration settings\
├── models.py \# Database models\
├── services.py \# Business logic layer\
├── requirements.txt \# Project dependencies\
├── .env \# Environment variables\
└── README.md \# Project documentation

------------------------------------------------------------------------

## Features

-   User Registration
-   User Login
-   Password Hashing
-   Database Storage
-   API-based Backend
-   CORS Enabled for Frontend Integration

------------------------------------------------------------------------

## Database Schema

Table: users

Columns: - id (Integer, Primary Key) - username (String, Unique) - email
(String, Unique) - password (Hashed String)

------------------------------------------------------------------------

## API Endpoints

### 1. Register User

POST /api/register

Request Body (JSON): { "username": "testuser", "email":
"test@gmail.com", "password": "123456" }

Response: { "message": "User registered successfully" }

------------------------------------------------------------------------

### 2. Login User

POST /api/login

Request Body (JSON): { "email": "test@gmail.com", "password": "123456" }

Response: { "message": "Login successful" }

------------------------------------------------------------------------

## Setup Instructions

1.  Clone the repository

2.  Create virtual environment python -m venv venv

3.  Activate virtual environment Windows:
    venv`\Scripts`{=tex}`\activate`{=tex} Mac/Linux: source
    venv/bin/activate

4.  Install dependencies pip install -r requirements.txt

5.  Configure .env file

Example .env:

DATABASE_URL=postgresql://username:password@localhost:5432/authdb
SECRET_KEY=your_secret_key

6.  Run the application python app.py

Server will run on: http://127.0.0.1:5000

------------------------------------------------------------------------

## Security Implementation

-   Passwords are hashed before storing in database
-   Raw passwords are never saved
-   CORS configured to allow frontend communication
-   Environment variables used for sensitive data

------------------------------------------------------------------------

## Future Improvements

-   JWT Authentication
-   Email verification
-   Password reset functionality
-   Role-based access control
-   Rate limiting

------------------------------------------------------------------------

## Learning Outcomes

-   Understanding Backend Architecture
-   API Creation using Flask
-   ORM usage with SQLAlchemy
-   Database Connectivity
-   Authentication Logic Design
-   Project Structuring for Production

------------------------------------------------------------------------

Author: Roshan
