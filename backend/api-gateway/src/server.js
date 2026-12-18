
const express = require("express");
const app = express();

const { loadmail } = require("./Utils/loademail");
const connect = require("../config/db");

const authRoutes = require("./routes/SignupRoute");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);

const startServer = async () => {
    try {
        await connect();
        await loadmail();

        const port = 3000;

        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
