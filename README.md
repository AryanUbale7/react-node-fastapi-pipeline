## React ↔ Node ↔ FastAPI Integration Pipeline

### Overview

This project demonstrates a complete end-to-end integration pipeline connecting three technologies:

* React.js (Frontend)
* Node.js (Backend Bridge)
* FastAPI (Python Microservice)

The system enables smooth communication between a modern web interface (React), a Node.js API gateway, and a Python-based backend powered by FastAPI for data or image processing.

Goal: Build a modular, multi-service architecture showcasing interoperability between JavaScript and Python ecosystems.

---

### Tech Stack

| Layer         | Technology                            | Description                                                   |
| ------------- | ------------------------------------- | ------------------------------------------------------------- |
| Frontend      | React.js                              | UI for user interaction and data upload                       |
| Middleware    | Node.js + Express                     | Acts as a bridge between React and Python                     |
| Backend       | FastAPI                               | Processes requests (e.g., image processing, data computation) |
| Communication | REST API + Axios                      | Used for sending/receiving JSON and file data                 |
| Environment   | VS Code + GitHub + Python Virtual Env | Local development and deployment setup                        |

---

### System Architecture

**Data Flow:**

```
React (Frontend)  →  Node.js (Backend)  →  FastAPI (Python Service)
          ↑                                      ↓
          ←–––––––––––––––– JSON Response ––––––––
```

* React UI sends user input or file (e.g., image).
* Node.js server receives it and forwards it to FastAPI.
* FastAPI performs processing (e.g., grayscale image conversion).
* The response is returned via Node to React UI.

---

### Features

* React-based interactive frontend interface
* Node.js API bridge handling requests/responses
* Python FastAPI service performing computation or image conversion
* Real-time UI updates based on FastAPI output
* Modular and scalable architecture — ideal for ML or data apps

---

### How to Run Locally

#### 1. Clone the Repository

```bash
git clone https://github.com/AryanUbale7/react-node-fastapi-pipeline.git
cd react-node-fastapi-pipeline
```

#### 2. Start the FastAPI Service

```bash
cd python_service
pip install -r requirements.txt
uvicorn app:app --reload --port 8000
```

#### 3. Start the Node.js Backend

```bash
cd ../backend
npm install
node server.js
```

#### 4. Start the React Frontend

```bash
cd ../frontend
npm install
npm start
```

Then open your browser:
**[http://localhost:3000](http://localhost:3000)**

---

### Example Workflow

1. Upload an image via React UI.
2. Node forwards it to FastAPI.
3. FastAPI processes it (e.g., converts to grayscale).
4. The processed image is sent back and displayed in React UI.

---

### Author

**Aryan Gajanan Ubale**
Second-Year Information Technology Student
**Shree L. R. Tiwari College of Engineering**
*University of Mumbai*

Email: [aryanubale318@gmail.com](mailto:aryanubale318@gmail.com)
LinkedIn: [www.linkedin.com/in/aryan-ubale-400570329](https://www.linkedin.com/in/aryan-ubale-400570329)

---

### Summary

This project is a proof of concept for multi-language microservice communication, demonstrating how Node.js and FastAPI can work together efficiently to bridge frontend and backend ecosystems.
Ideal for AI, ML, or Data Visualization applications where Python logic meets a JavaScript-based UI.
