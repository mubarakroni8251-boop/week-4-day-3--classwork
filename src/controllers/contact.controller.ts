import { Request, Response } from "express";
import {
    listContacts,
    findContact,
    addContact,
    updateContact,
    removeContact
} from "../services/contact.service";

export function getContacts(_req: Request, res: Response) {
    res.json(listContacts());
}

export function getContact(req: Request, res: Response) {
    const id = Number(req.params.id);
    const contact = findContact(id);

    if (!Number.isInteger(id) || id < 1) {
        res.status(400).json({ error: "Invalid contact ID" });
        return;
    }
    if (!contact) {
        res.status(404).json({ error: "Contact not found" });
        return;
    }
    res.json(contact);
}

export function createContact(req: Request, res: Response) {
    const { name, phone } = req.body ?? {};
    if (typeof name !== "string" || !name.trim() ||
        typeof phone !== "string" || !phone.trim()) {
        res.status(400).json({ error: "Name and phone are required" });
        return;
    }

    const contact = addContact(name.trim(), phone.trim());
    res.status(201).json(contact);
}

export function editContact(req: Request, res: Response) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        res.status(400).json({ error: "Invalid contact ID" });
        return;
    }

    const { name, phone } = req.body ?? {};
    if (typeof name !== "string" || !name.trim() ||
        typeof phone !== "string" || !phone.trim()) {
        res.status(400).json({ error: "Name and phone are required" });
        return;
    }

    const contact = updateContact(id, name.trim(), phone.trim());
    if (!contact) {
        res.status(404).json({ error: "Contact not found" });
        return;
    }
    res.json(contact);
}

export function deleteContact(req: Request, res: Response) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        res.status(400).json({ error: "Invalid contact ID" });
        return;
    }

    const deleted = removeContact(id);
    if (!deleted) {
        res.status(404).json({ error: "Contact not found" });
        return;
    }
    res.json({ message: "Contact deleted successfully" });
}
