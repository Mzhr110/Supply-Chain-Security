# Todo App (sample-app)

A small Express API used as the subject of a supply-chain security assessment. Tasks are stored in memory and are lost when the server stops.

## Run
npm install
npm start
The server runs at http://localhost:3000

## Endpoints
- GET /todos : list all todos
- GET /todos/:id : get one todo
- POST /todos : create a todo (JSON body with "title")
- PUT /todos/:id : update title and/or completed
- DELETE /todos/:id : delete a todo
