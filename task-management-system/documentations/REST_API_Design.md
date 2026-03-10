# REST API Design

The REST API documentation includes:

* Resource structures: In the context of REST APIs, a resource represents a specifiv piece of data or object that can be accessed via a unique URI (Uniform Resource Identifier). This could be anything: a user, a task or a comment.
For example: GET http://localhost:5000/api/v1/tasks

Response: In JSON format: 
[
    {
        "id": "3e966559-2ff2-4244-b255-5288f1d1e1bf",
        "user_id": "f1a7e085-6a27-44e8-af41-0d41bf9b4b67",
        "title": "Learn GraphQL",
        "description": "Practice schema and resolvers",
        "status": null,
        "created_at": "2026-03-08T23:20:51.851Z"
    }
]

* API endpoint definitions: An API endpoint is a specific URL where an API recieves requests and sends responses. Each endpoint combines a resource path with REST API methods: GET, POST, PUT, DELETE to describe an action. Together, they form a complete instruction for the server that details what we want to do and where.
In Task Manager, API endpoints are:
GET /api/v1/tasks: To get all the tasks
POST /api/v1/tasks: To create tasks
PUT api/v1/tasks/e95d67ab-2163-4521-a24c-a8e8ae68448e: To update Task by Id
DELETE /api/v1/tasks/6e7922d8-de18-4883-bd8d-855a1b0a4589: To delete task by id
PATCH /api/v1/tasks/3e966559-2ff2-4244-b255-5288f1d1e1bf: To partial update task by id

* HTTP methods: In REST, the five methods commonly used in a REST-based architecture are POST, GET, PUT, PATCH, and DELETE.

GET Method
The HTTP GET method is used to read (or retrieve) a representation of a resource. In the safe path, GET returns a presentation in XML or JSON and an HTTP response code of 200 (OK). In an error case, it most often returns a 404 (NOT FOUND) or 400 (BAD REQUEST).
GET /api/v1/tasks: To get all the tasks

POST Method
The POST method is commonly used to create new resources. It is often used to createsubordinate resources related to the parent resource. Upon successful creation, the server returns HTTP status 201 (Created) along with a Location header pointing to the newly created resource. 
POST /api/v1/tasks: To create tasks

PUT Method
PUT is an HTTP method used to update or create a resource on the server. When using PUT, the entire resource is sent in the request body, and it replaces the current resource at the specified URL. If the resource doesn’t exist, it can create a new one.
PUT api/v1/tasks/e95d67ab-2163-4521-a24c-a8e8ae68448e: To update Task by Id

Patch Method
Patch is an HTTP method used to partially update a resource on the server. Unlike PUT, PATCH only requires the fields that need to be updated to be sent in the request body. It modifies specific parts of the resource rather than replacing the entire resource.
PATCH /api/v1/tasks/3e966559-2ff2-4244-b255-5288f1d1e1bf: To partial update task by id

DELETE Method
It is used to delete a resource identified by URI. On successful deletion, return HTTP status 200 (OK) along with a response body.
DELETE /api/v1/tasks/6e7922d8-de18-4883-bd8d-855a1b0a4589: To delete task by id

* Request and response format: In Client-Server communication, clients send HTTP requests to the server and get HTTP responses. 
A Request is a structured message sent by a client application to a server to ask for information.
A Response is the server's reply, containing the requested data.

* Error handling and status codes: HTTP status codes inform clients about request outcomes. Proper Error Handling uses these codes to communicate issues clearly.
2xx Success: The action was received and accepted (e.g., 200 OK, 201 Created).
3xx Redirection: Further action is needed to complete the request (e.g., 301 Moved Permanently).
4xx Client Error: The request contains bad syntax or cannot be fulfilled (e.g., 400 Bad Request).
5xx Server Error: The server failed to fulfill an apparently valid request (e.g., 500 Internal Server Error). 

400 Bad Request: The server cannot process the request due to client error (e.g., malformed syntax).
401 Unauthorized: Authentication is required and has failed or not been provided.
403 Forbidden: The server understood the request but refuses to authorize it.
404 Not Found: The requested resource could not be found.
429 Too Many Requests: The user has sent too many requests in a given amount of time.
500 Internal Server Error: A generic error message for when the server encounters an unexpected condition.
503 Service Unavailable: The server is currently unavailable (overloaded or down for maintenance). 

* CRUD operations: As a developer, we usually want to create, read or retrieve, update and delete data. CRUD Operations meand CREATE, READ, UPDATE, and DELETE data.

* Nested resources: Nested Resources in RESTful APIs allow for hierarchical relationships between resources, where one resource is accessed within the context of another resouce. This allows for better organization and reprsentation of data. For Example: tasks and comments in a Task management system represents hierarchical, parent-child relationships in URLs (e.g., /tasks/{task_id}/comments) to enhance readability and structure. Comments act as sub-resources, where each comment is dependent on a specific task.

* Partial vs Full updates: 
Partial Updates (PATCH): Usually implemented via HTTP PATCH method, are ideal for scenarios where only few fields of a task need to change. 
PATCH http://localhost:5000/api/v1/tasks/3e966559-2ff2-4244-b255-5288f1d1e1bf

Full Updates (PUT): Usually implemented via HTTP PUT method, require sending the complete, updated representation of the task.
PUT http://localhost:5000/api/v1/tasks/e95d67ab-2163-4521-a24c-a8e8ae68448e

* Long-running operations: Long-running operations are returned by batch processinf method calls because they make a longer time to complete than is appropriate for an API response. 