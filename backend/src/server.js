import util from "util";
import { loadTranslations } from "./utils/translation.js";
process.on("uncaughtException", (err) => {
    console.error("Uncaught Exception:", err instanceof Error ? err.stack || err.message : util.inspect(err, { depth: null }));
    process.exit(1);
});
process.on("unhandledRejection", (reason) => {
    console.error("Unhandled Rejection:", util.inspect(reason, { depth: null }));
});
async function start() {
    try {
        // perform imports dynamically to catch import-time failures with better stack/info
        await import("./config/env.js");
        const appModule = await import("./app.js");
        const dbModule = await import("./config/database.js");
        const app = appModule.default;
        const connectDB = dbModule.default;
        await connectDB();
        const maskedEmail = process.env.EMAIL_USER ? String(process.env.EMAIL_USER).replace(/(.).+(@.+)/, "$1***$2") : undefined;
        // console.log("EMAIL_USER =", maskedEmail);
        loadTranslations();
        const port = process.env.PORT || 3000;
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    }
    catch (error) {
        console.error("Failed to start server:", error instanceof Error ? error.stack || error.message : util.inspect(error, { depth: null }));
        process.exit(1);
    }
}
start();
