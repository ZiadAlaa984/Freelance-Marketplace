import app from "./app.js";
import connectDB from "./utils/connect.js";


app.listen(3000, () => {
    connectDB();
    console.log("Server is running on port 3000");
});



export default app;