const exp = require("express");
const app = exp();
const connectDB = require("./config/db");
connectDB();
const { testRoutes } = require("./controllers/testController");
const cors = require("cors");

app.use(cors({
    origin: "http://localhost:5173",
}));
app.use(exp.json());

app.get("/", (req, res) => {
    res.send("Hello, World!");
})

app.get("/api/test", (req, res) => {
    testRoutes(req, res); // ✅ SOLUTION: Let the controller handle the response
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
    console.log("site is live at http://localhost:3000");
})