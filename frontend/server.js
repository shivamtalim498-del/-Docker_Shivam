const express = require("express");

const app = express();
const PORT = 3000;
const BACKEND_URL = process.env.BACKEND_URL || "http://backend:5000";

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Docker Assignment</title>
        </head>
        <body>
            <h2>Student Information Form</h2>

            <form action="/submit" method="POST">
                <label>Name:</label><br>
                <input type="text" name="name" required><br><br>

                <label>Email:</label><br>
                <input type="email" name="email" required><br><br>

                <button type="submit">Submit</button>
            </form>
        </body>
        </html>
    `);
});

app.post("/submit", async (req, res) => {
    try {
        const response = await fetch(`${BACKEND_URL}/submit`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(req.body)
        });

        const result = await response.json();

        res.send(`
            <h2>${result.message}</h2>
            <p>Name: ${result.name}</p>
            <p>Email: ${result.email}</p>
            <a href="/">Go Back</a>
        `);
    } catch (error) {
        res.status(500).send("Backend connection failed");
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Frontend running on port ${PORT}`);
});
