# AZ-900 Exam Simulator

A lightweight, client-side exam simulator for **Microsoft Azure certifications**

The project is designed to be easily extensible, allowing new certifications to be added simply by including a new question bank.

## ✨ Features

- Practice with a random subset of questions.
- Configurable number of questions.
- Immediate feedback after finishing the exam.
- Correct answer and explanation for every question.
- Attempt history stored locally using `localStorage`.
- Responsive design.
- Automatic light/dark mode support.
- No backend required.

## 🚀 Current Certifications

- ✅ AZ-900 – Microsoft Azure Fundamentals
- 🚧 AZ-104 – Planned
- 🚧 AZ-305 – Planned
- 🚧 AI-102 – Could be

## 🛠️ Technologies

- HTML5
- JavaScript (Vanilla)
- Tailwind CSS
- SweetAlert2

## 📂 Project Structure

```text
.
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   └── questions/
│       ├── questions_AZ900.js
│       ├── questions_AZ104.js
│       └── ...
└── README.md
```

## 📝 Question Model

Each question follows this structure:

```javascript
{
    id: 1,
    domain: "Cloud Concepts",
    topic: "Cloud Computing",
    difficulty: "Easy",
    question: "What is cloud computing?",
    options: [
        "Running applications only on local servers",
        "Delivering computing services over the internet",
        "Connecting computers within a private LAN",
        "Installing software on physical servers"
    ],
    answer: "Delivering computing services over the internet",
    explanation: "Cloud computing provides computing resources such as servers, storage, databases and networking over the Internet on demand."
}
```

## ➕ Adding a New Certification

Adding support for a new certification only requires the following steps:

1. **Create a new question bank** inside the `questions` directory.

Example:

```javascript
window.questions_AZ104 = [
    ...
];
```

2. **Import the new question bank** into your HTML file.

Example:

```html
<script src="./js/questions/questions_AZ104.js"></script>
```

3. **Add the certification to the selector** and make sure the `value` matches the name of the question bank suffix.

Example:

```html
<option value="AZ104">
    AZ-104 - Azure Administrator Associate
</option>
```

Since the simulator loads the question bank using:

```javascript
window[`questions_${certification}`]
```

the following values **must match**:

- File: `questions_AZ104.js`
- Global variable: `window.questions_AZ104`
- `<option value="AZ104">`

No changes to the exam engine are required.


## 🤝 Contributing

Contributions are welcome.

If you find an issue or would like to improve the simulator, feel free to open an issue or submit a pull request.

## 📄 License

This project is licensed under the MIT License.