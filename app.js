const express = require('express');
const app = express();
const port = 3000;

let isMaintenance = false;

app.use((req, res, next) => {
    console.log('Time:', Date.now());
    console.log('Method:', req.method);
    console.log('URL:', req.url); next();
    next();
});
app.use((req, res, next) => {
    if (isMaintenance) {
        return res.send("სერვერზე მიმდინარეობს განახლება, სცადეთ მოგვიანებით");
    }
    next();
});
app.use(express.json());

function checkPassword(req, res, next) {
    const { password } = req.body;

    if (password === "mySecret123") {
        next();
    } else {
        res.status(401).json({ message: "Wrong Password!" });
    }
}
function sanitizeName(req, res, next) {
    let { username } = req.body;

    if (username) {
        username = username.trim().toUpperCase();
        req.body.username = username;
    }
    next();
}

app.get('/hello', (req, res) => {
    res.send('Hello World');
});
app.post('/secret-data', checkPassword, (req, res) => {
    res.json({ secret: "თქვენ მოხვდით საიდუმლო გვერდზე" });
});
app.post('/create-user', sanitizeName, (req, res) => {
    res.send(`მომხმარებელი ${req.body.username} შეიქმნა`);
});

app.get('/home', (req, res) => {
    res.send("Home Page");
});

app.get('/about', (req, res) => {
    res.send("About Page");
});
app.use((req, res) => {
    res.status(404).send("გვერდი ვერ მოიძებნა 😢");
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});