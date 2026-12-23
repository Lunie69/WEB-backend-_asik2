const express = require("express");
const app = express();
const profileRoutes = require("./routes/profileRoutes");
const errorHandler = require("./middleware/errorHandler");
//mw parse json
app.use(express.json());
//req logging mw
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

//routes
app.use("/api/profiles", profileRoutes);
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
