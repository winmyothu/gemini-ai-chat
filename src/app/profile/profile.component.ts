import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDividerModule } from '@angular/material/divider';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  photoUrl: string;
  address: string;
  accountNumber: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatDividerModule
  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  isEditing = false;
  userProfile: UserProfile = {
    firstName: 'ကျော်ဇင်',
    lastName: 'ဦး',
    email: 'kyawzin@example.com',
    phone: '+1 (555) 123-4567',
    photoUrl: 'assets/default-avatar.png',
    address: '123 Main St, City, Country',
    accountNumber: '**** **** **** 1234'
  };

  editedProfile: UserProfile = { ...this.userProfile };

  toggleEdit() {
    if (this.isEditing) {
      // Save changes
      this.userProfile = { ...this.editedProfile };
    } else {
      // Start editing
      this.editedProfile = { ...this.userProfile };
    }
    this.isEditing = !this.isEditing;
  }

  onPhotoChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.editedProfile.photoUrl = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  triggerPhotoUpload() {
    document.getElementById('photoUpload')?.click();
  }

  cancelEdit() {
    this.isEditing = false;
    this.editedProfile = { ...this.userProfile };
  }

  getInitials(): string {
    const profile = this.isEditing ? this.editedProfile : this.userProfile;
    const first = profile.firstName?.charAt(0) || '';
    const last = profile.lastName?.charAt(0) || '';
    return (first + last).toUpperCase();
  }

  isPhotoEmpty(): boolean {
    const profile = this.isEditing ? this.editedProfile : this.userProfile;
    return !profile.photoUrl || profile.photoUrl === 'assets/default-avatar.png';
  }
}
