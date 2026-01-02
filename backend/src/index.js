import express from "express"
import {ENV} from "./config/env.js"
import { ConnectDB } from "./lib/db.js";
import authRoutes from "./routes/authRoutes.js"
import bookRoutes from "./routes/bookRoutes.js"
import cors from "cors"


const app = express();
app.use(express.json());
app.use("/api/auth" , authRoutes)
app.use("/api/books" , bookRoutes)

app.use(cors());


app.listen(ENV.PORT , () => {
    console.log("server is running");
    ConnectDB();
})