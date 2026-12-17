# Car server

REST API for cars and car types. Express, MongoDB, Mongoose.

## Run

1. Start MongoDB locally.
2. Create `.env` in the project root:

```
PORT=5000
MONGO_PORT=27017
MONGO_DB_NAME=cars_db
STATIC_PATH=public
```

3. Install dependencies and fill the database with test data:

```
npm i
npm run seed
```

4. Start the server:

```
npm run dev
```

The seed clears the `types` and `cars` collections and adds 6 types and 15 cars.

## Testing

- REST Client: `requests/types.http`, `requests/cars.http`
- Postman: `postman/Car server.postman_collection.json`

Logo example: http://localhost:5000/images/1796941407256.png
