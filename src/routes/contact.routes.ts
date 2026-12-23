import { Router } from "express";
import {
    getContacts,
    getContact,
    createContact,
    editContact,
    deleteContact
} from "../controllers/contact.controller";

const router = Router();

router.get("/", getContacts);
router.get("/:id", getContact);
router.post("/", createContact);
router.put("/:id", editContact);
router.delete("/:id", deleteContact);

export default router;
