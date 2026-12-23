Women Support & Awareness Portal:

A MERN stack web application designed to provide information about women's rights, government schemes, helplines, and support organizations in one place.

About the Project:

The Women Support & Awareness Portal aims to create awareness and make essential information and support resources easily accessible to women.

The platform allows users to explore useful resources, while administrators can securely manage the information through an admin dashboard.

Features:

User Features:

- View women's rights information
  
- Explore government schemes

- Access important women's helpline details

- Find women support organizations

- Search resources using keywords

- Filter resources by category

- View detailed resource information and useful links

Admin Features:

- Secure admin login

- JWT-based authentication

- Add new resources

- Edit existing resources

- Delete resources

- Manage resources through an admin dashboard

Project Structure:

```text
women-support-portal/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Login.jsx
│   │   └── AdminDashboard.jsx
│   └── package.json
│
├── server/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Admin.js
│   │   └── Resource.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── resourceRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

Database:

MongoDB is used to store:

- Administrator account details

- Women's rights information

- Government scheme information

- Helpline details

- Support organization information

Security:

- Passwords are hashed using bcrypt.js
  
- JWT is used for admin authentication

- Protected API routes restrict resource management to authenticated administrators

- Environment variables are used to store sensitive configuration

Future Enhancements:

- Improved mobile responsiveness

- Additional women's welfare resources

- Enhanced search and filtering

- Public deployment and accessibility

Project Objective:

To develop a centralized digital platform that promotes women's awareness, provides useful support information, and makes important resources easier to access.

Author:

Rami Reddy Geetha Madhuri
