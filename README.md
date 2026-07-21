# Task API - FlyRank W2

A simple CRUD API for managing a to-do list, built with Node.js and Express. This project is part of the FlyRank Backend Engineering track.

## What this is
This is a RESTful API that allows users to Create, Read, Update, and Delete tasks. All data is currently stored in an in-memory array. It includes a health check and interactive OpenAPI documentation.

## How to install and run
To run this API on your local machine, clone the repository, open your terminal, and run:

```bash
npm install
node index.js
```
The server will start listening on `http://localhost:3000`.

## Endpoints

| Method   | Endpoint       | Description                  |
| :---     | :---           | :---                         |
| `GET`    | `/`            | API Root information         |
| `GET`    | `/health`      | Health check endpoint        |
| `GET`    | `/tasks`       | Get a list of all tasks      |
| `POST`   | `/tasks`       | Create a new task            |
| `GET`    | `/tasks/:id`   | Get a specific task by ID    |
| `PUT`    | `/tasks/:id`   | Update a specific task by ID |
| `DELETE` | `/tasks/:id`   | Delete a specific task by ID |

## Example Request
Testing the health check endpoint via terminal:
```bash
curl -i http://localhost:3000/health
```
**Output:**
```text
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 15
Date: Sat, 18 Jul 2026 04:55:44 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"status":"ok"}
```

## Swagger UI Documentation
Interactive documentation is available at `/docs` when the server is running.

## Stretch Goal: Pagination
The `GET /tasks` endpoint has been upgraded to support pagination using `limit` and `offset` query parameters. 

**Why is this necessary?** 
In a production environment, an API must never return "everything" at once. If a database contains millions of records, attempting to fetch and transmit all of them in a single request would exhaust the server's memory, throttle network bandwidth, and likely cause the application to crash. Pagination is a critical technical control that prevents resource exhaustion and ensures system availability.

![Swagger UI Screenshot](./swagger.png)