# GoFood – Food Ordering App (MERN)

GoFood is a MERN stack food ordering web application built as a learning project.
The goal of this project was to understand how React frontend connects with
Node/Express backend and how real food ordering flow works.

---

## What this app does
- Users can sign up and log in
- Food items are fetched from database
- Users can add items to cart
- Cart updates quantity and total price
- Orders can be placed after login
- Backend APIs handle orders and users
- Basic validation and error handling is implemented

---

## Tech used
- Frontend: React.js, HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB
- Authentication: JWT
- API style: REST APIs

---

## Project structure
gofood/
│
├── mernapp/
│ │
│ ├── backend/ → Node.js + Express backend
│ │ ├── models/
│ │ ├── routes/
│ │ ├── controllers/
│ │ ├── middlewares/
│ │ └── index.js
│ │
│ ├── src/ → React frontend
│ │ ├── components/
│ │ ├── pages/
│ │ ├── context/
│ │ └── App.js
│ │
│ └── package.json
│
└── README.md


---

## How to run this project locally

1. Clone the repository
```bash
git clone https://github.com/yourusername/gofood.git
cd gofood/mernapp/backend
npm install
npm start
cd gofood/mernapp
npm install
npm start
http://localhost:3000

Screenshots

![signup page](https://github.com/user-attachments/assets/d30a428a-f12b-4ee4-90c6-34161a215dcb)
![my order page](https://github.com/user-attachments/assets/5ef3b5a5-d72c-4470-a75d-5826d4560ce1)
![login page](https://github.com/user-attachments/assets/6a164521-223d-4b73-adcc-9fef29735c80)
![home page](https://github.com/user-attachments/assets/6e49e0b5-8ab3-4994-b583-63e51fdaf016)
![home page 3](https://github.com/user-attachments/assets/49d0daa2-cb3b-4ee6-82bd-076b6ffba2a3)
![home page 2](https://github.com/user-attachments/assets/39e06c0a-88a9-4384-9405-8267abb7d52b)
![cart page](https://github.com/user-attachments/assets/af3a9013-9afc-449e-abf7-65aac8a36202)

Why I built this

I built this project to practice MERN stack development
and to understand how authentication, cart management,
and order handling work together in a real application.

Author

Mulukraj Verma
MCA Student | MERN Stack Developer
