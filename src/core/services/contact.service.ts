import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IContact } from '../Model/contact';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
    private readonly contactUrl = 'http://localhost:3000/contact';
    private readonly adminContactUrl = 'http://localhost:3000/admin/contact';

    constructor(private http: HttpClient) {}

    getContacts() {
        return this.http.get<IContact[]>(this.contactUrl);
    }

    addContact(contact: Omit<IContact, '_id'>) {
        const token = localStorage.getItem('authToken');
        return this.http.post<IContact>(this.adminContactUrl, contact, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        });
    }

    updateContact(contactId: string, contact: Omit<IContact, '_id'>) {
        const token = localStorage.getItem('authToken');
        return this.http.put<IContact>(`${this.adminContactUrl}/${contactId}`, contact, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        });
    }

    deleteContact(contactId: string) {
        const token = localStorage.getItem('authToken');
        return this.http.delete(`${this.adminContactUrl}/${contactId}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        });
    }
}