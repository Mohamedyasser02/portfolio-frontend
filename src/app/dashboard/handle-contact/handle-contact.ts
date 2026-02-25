import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IContact } from '../../../core/Model/contact';
import { ContactService } from '../../../core/services/contact.service';

@Component({
  selector: 'app-handle-contact',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './handle-contact.html',
  styleUrl: './handle-contact.css',
})
export class HandleContact implements OnInit {
  contacts = signal<IContact[]>([]);
  showEditModal = signal(false);
  selectedContact = signal<IContact | null>(null);

  addForm = new FormGroup({
    name: new FormControl('', Validators.required),
    link: new FormControl('', Validators.required),
  });

  editForm = new FormGroup({
    name: new FormControl('', Validators.required),
    link: new FormControl('', Validators.required),
  });

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts(): void {
    this.contactService.getContacts().subscribe((res) => {
      this.contacts.set(res as IContact[]);
    });
  }

  addContact(): void {
    if (this.addForm.invalid) {
      return;
    }

    const payload = {
      name: this.addForm.get('name')?.value ?? '',
      link: this.addForm.get('link')?.value ?? '',
    };

    this.contactService.addContact(payload).subscribe((created) => {
      this.contacts.update((prev) => [...prev, created]);
      this.addForm.reset();
    });
  }

  openEditModal(contact: IContact): void {
    this.selectedContact.set(contact);
    this.editForm.patchValue({
      name: contact.name,
      link: contact.link,
    });
    this.showEditModal.set(true);
  }

  closeEditModal(): void {
    this.showEditModal.set(false);
    this.selectedContact.set(null);
  }

  saveEdit(): void {
    const current = this.selectedContact();
    if (!current || this.editForm.invalid) {
      return;
    }

    const payload = {
      name: this.editForm.get('name')?.value ?? '',
      link: this.editForm.get('link')?.value ?? '',
    };

    this.contactService.updateContact(current._id, payload).subscribe((updated) => {
      this.contacts.update((prev) =>
        prev.map((contact) => (contact._id === current._id ? updated : contact))
      );
      this.closeEditModal();
    });
  }

  deleteContact(contactId: string): void {
    this.contactService.deleteContact(contactId).subscribe(() => {
      this.contacts.update((prev) => prev.filter((contact) => contact._id !== contactId));
    });
  }

}
