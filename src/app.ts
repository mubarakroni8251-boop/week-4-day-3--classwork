import express, { Request, Response } from "express";
import contactRoutes from "./routes/contact.routes";
import { logger } from "./middleware/logger";

const app = express();

app.use(express.json());
app.use(logger);
app.use("/contacts", contactRoutes);

// Keep the 404 handler last.
app.use((req: Request, res: Response) => {
    res.status(404).json({ error: "Route not found" });
});

export default app;
