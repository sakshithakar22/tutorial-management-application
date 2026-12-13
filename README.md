# Angular 12 Node.js Project: CRUD example

In this tutorial, I will show you how to build a full-stack Angular 12 + Node.js example with a CRUD Application. The back-end server uses Node.js + Express for REST APIs, front-end side is an Angular App with HTTPClient.

We will build a full-stack Tutorial Application in that:
- Tutorial has id, title, description, published status.
- User can create, retrieve, update, delete Tutorials.
- There is a search box for finding Tutorials by title.

- Add a Tutorial:
<img width="560" height="340" alt="image" src="https://github.com/user-attachments/assets/b7d1ed22-2386-4210-8fcf-4e2095d8932e" />
– Retrieve all Tutorials:
![angular-12-node-js-project-example](angular-12-node-js-project-example.png)
– Click on Edit button to update a Tutorial:
<img width="560" height="400" alt="image" src="https://github.com/user-attachments/assets/af344892-0f3c-4871-8b06-fcef4194b97f" />
On this Page, you can:

- change status to Published using Publish button
- delete the Tutorial using Delete button
- update the Tutorial details with Update button
<img width="656" height="415" alt="image" src="https://github.com/user-attachments/assets/a53d1c6c-afeb-4be3-b722-3d2704848e3d" />
– Search Tutorials by title:
<img width="420" height="330" alt="image" src="https://github.com/user-attachments/assets/7c748cd4-4bc0-481a-a62c-edbc2ffd5730" />
<img width="700" height="260" alt="image" src="https://github.com/user-attachments/assets/32c2a367-082a-4727-82c3-2b6b77661b4d" />

## Project setup

### Node.js Server
```
cd node-js-server
node server.js
```

### Angular Client
```
cd angular-12-client
```
Run `ng serve --port 8081` for a dev server. Navigate to `http://localhost:8081/`.
