# Express API Example

A minimal Express.js REST API for managing users, using a local `users.json` file for storage.

## Features

- Get all users
- Get a user by ID
- Add a new user
- Update a user
- Delete a user

## Endpoints

### Get all users

```
GET /users
```

### Get user by ID

```
GET /user/:id
```

### Add a new user

```
POST /users
Content-Type: application/json
{
  "name": "John",
  "age": 30
}
```

### Update a user

```
PUT /users/:id
Content-Type: application/json
{
  "name": "Jane",
  "age": 25
}
```

### Delete a user

```
DELETE /users/:id
```

## Setup

1. Clone the repository
2. Run `npm install`
3. Create a `users.json` file with an empty array: `[]`
4. Start the server:
   ```
   node index.js
   ```

## Notes

- All data is stored in `users.json` in the project root.
- The API expects and returns JSON.

## License

MIT
