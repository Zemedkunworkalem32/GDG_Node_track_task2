import express from 'express';
const app = express();
const PORT =3000;

app.get("/home", (req, res) => {
  res.status(200).type("text/html").send('<h1 style="color: green;">Welcome to the home page</h1>');
});

app.get("/about", (req, res) => {
    res.status(200).type("text/plain").send({ message: "This is the about page"});
});
app.get("/students/:studentId", (req, res) => {
    const { studentId } = req.params;
    const { department } = req.query;
    res.status(200).type("text/plain").send(`Student ID: ${studentId}, Department: ${department}`);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});