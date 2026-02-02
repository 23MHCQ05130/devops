const express = require('express');
const mongoose = require('mongoose');

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


mongoose.connect('mongodb://localhost:27017/devopscse')
.then(() => console.log("MongoDB connected successfully"))
.catch(() => console.log("MongoDB connection failed"));


const cgpaSchema = new mongoose.Schema({
    _id: String,
    name: String,
    branch: String,
    email: String,
    mobile: Number,
    cgpa: Number
}, { versionKey: false });


const cgpamodel = mongoose.model("cgpacse", cgpaSchema, "csecgpa");


app.get('/postdata', (req, res) => {
    res.send(`
    <html>
    <head>
        <title>Enter CGPA Data</title>
        <style>
            body {
                font-family:Ariel;
                background: #bc8787df;
            }
            form {
                width: 400px;
                margin: 50px auto;
                background: white;
                padding: 20px;
                border: 1px solid #aca171ff;
            }
            h2 {
                text-align: center;
            }
            input {
                width: 100%;
                padding: 8px;
                margin: 8px 0;
            }
            button {
                width: 100%;
                padding: 10px;
                background: #34cac8dc;
                color: white;
                border: none;
                cursor: pointer;
            }
            button:hover {
                background: black;
            }
        </style>
    </head>
    <body>
        <form method="POST" action="/postdata">
            <h2>CSE CGPA FORM</h2>

            <input type="number" name="_id" placeholder="Enter ID" required>
            <input type="text" name="name" placeholder="Enter Name" required>
            <input type="text" name="branch" placeholder="Enter Branch" required>
            <input type="email" name="email" placeholder="Enter Email" required>
            <input type="number" name="mobile" placeholder="Enter Mobile" required>
            <input type="number" step="0.01" name="cgpa" placeholder="Enter CGPA" required>

            <button type="submit">Submit</button>
        </form>
    </body>
    </html>
    `);
});


app.post('/postdata', async (req, res) => {
    try {
        const data = new cgpamodel({
            _id: req.body._id,
            name: req.body.name,
            branch: req.body.branch,
            email: req.body.email,
            mobile: req.body.mobile,
            cgpa: req.body.cgpa
        });

        await data.save();
        res.redirect('/csedata');
    } catch (err) {
        res.send("Error saving data");
    }
});


app.get('/csedata', async (req, res) => {
    const data = await cgpamodel.find();

    let html = `
    <html>
    <head>
        <title>CSE CGPA Data</title>
        <style>
            body {
                font-family: Arial;
                background: #a15bb7ff;
            }
            h2 {
                text-align: center;
                font-family: Jokerman;
            }
            table {
                border-collapse: collapse;
                width: 90%;
                margin: auto;
                background: white;
            }
            th {
                border: 1px solid black;
                padding: 10px;
                text-align: center;
                background: #b5587aff;
                color: white;
                font-family: Jokerman;
                font-size: 18px;
            }
            td {
                border: 1px solid black;
                padding: 10px;
                text-align: center;
                font-family: "Comic Sans MS";
                font-size: 16px;
            }
        </style>
    </head>
    <body>
        <table>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Branch</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>CGPA</th>
            </tr>
    `;

    data.forEach(d => {
        html += `
        <tr>
            <td>${d._id}</td>
            <td>${d.name}</td>
            <td>${d.branch}</td>
            <td>${d.email}</td>
            <td>${d.mobile}</td>
            <td>${d.cgpa}</td>
        </tr>
        `;
    });

    html += `
        </table>
    </body>
    </html>
    `;

    res.send(html);
});


app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
