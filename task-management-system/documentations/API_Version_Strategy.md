# API Versioning Strategy

An effective API versioning strategy involves choosing a consistent versioning method (URI, query parameter, or header), using semantic versioning (means using proper understanable naming convention) for clear communication of changes.

Versioning defines a clear strategy for managing changes and reflecting them in API structure.

The API follows a versioning strategy to ensure backward compatibility. Backward compatibility ensures that the API continues to work the same way with applications, regardless of the changes that occur. We can easily ensure backward compatibility by introducing unit tests to verify that functionality remains across different versions of API.

# Example:

```
/api/v1/tasks
/api/v2/tasks
```
API versioning using the URI path, as in /api/v1/tasks and /api/v2/tasks, is a clear and widely used strategy. This approach allows for simultaneously support of different API versions, which is crucial for managing backwards compatibility for various users.

# URI Path Versioning Strategy
This method invloves fixed version number directly into the API endpoint path.
1. It makes the version of the API being into the API endpoint path.
2. The server can route requests to entirly separate controllers for diffrent versions (e.g., one controller handles all /v1 requests, and another controller handles /v2), simplifying development and maintainance.
3. /api/v1/tasks: Returns basic fields: id, title, description, is_completed etc.
4. /api/v2/tasks: Add new fields: pagination, filteration etc.