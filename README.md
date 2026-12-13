# Angular 12 Node.js Project: CRUD example

In this tutorial, I will show you how to build a full-stack Angular 12 + Node.js example with a CRUD Application. The back-end server uses Node.js + Express for REST APIs, front-end side is an Angular App with HTTPClient.

We will build a full-stack Tutorial Application in that:
- Tutorial has id, title, description, published status.
- User can create, retrieve, update, delete Tutorials.
- There is a search box for finding Tutorials by title.

- Add a Tutorial:
<img width="560" height="340" alt="image" src="https://github.com/user-attachments/assets/d6bf481d-949e-472c-a050-2336dedeca02" />

- Retrieve all Tutorials:
<img width="680" height="510" alt="image" src="https://github.com/user-attachments/assets/3a75248d-3ad4-4972-8649-5d9b6d85c520" />

- Click on Edit button to update a Tutorial:
<img width="560" height="400" alt="image" src="https://github.com/user-attachments/assets/7e80b2c9-5b64-42e0-be0d-1852a636106a" />

- On this Page, you can:
    - change status to Published using Publish button
    - delete the Tutorial using Delete button
    - update the Tutorial details with Update button
<img width="420" height="330" alt="image" src="https://github.com/user-attachments/assets/85643a03-ccee-4a70-adc0-b0bb6d0a7271" />

- Search Tutorials by title:
<img width="700" height="260" alt="image" src="https://github.com/user-attachments/assets/6264edfa-8766-43bd-b7f6-1ef2edffdc7e" />

Full-stack CRUD App Architecture:

<img width="700" height="250" alt="image" src="https://github.com/user-attachments/assets/95820173-8318-4d22-a7e3-053d791187c5" />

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
