import { Contact } from "../types";

const contacts: Contact[] = [];
let nextId = 1;

export function listContacts(): Contact[] {
    return contacts;
}

export function findContact(id: number): Contact | undefined {
    return contacts.find(contact => contact.id === id);
}

export function addContact(name: string, phone: string): Contact {
    const contact: Contact = { id: nextId++, name, phone };
    contacts.push(contact);
    return contact;
}

export function updateContact(
    id: number,
    name: string,
    phone: string
): Contact | undefined {
    const contact = findContact(id);
    if (!contact) return undefined;

    contact.name = name;
    contact.phone = phone;
    return contact;
}

export function removeContact(id: number): boolean {
    const index = contacts.findIndex(contact => contact.id === id);
    if (index === -1) return false;

    contacts.splice(index, 1);
    return true;
}
