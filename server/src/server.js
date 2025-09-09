import { app } from "./app.js";
import connectDB from "./config/db.js";
import { PORT } from "./config/env.js";


const port = PORT || 7860

try {
    connectDB()
} catch (error) {
    console.error("Error MongoDB connection", error)
}

try {
    app.listen(port, () => {
        console.log(`Server is running on ${port}` )
    })
} catch (error) {
    console.error("Error in starting server", error)
}