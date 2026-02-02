import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  section: string = 'profile'; 
  currentUser: any = JSON.parse(localStorage.getItem('userData') || '{}');
  addresses: any[] = JSON.parse(localStorage.getItem('userAddresses') || '[]');
  showAddressForm: boolean = false;
  newAddr = { label: '', detail: '', isDefault: false };

  constructor() { }

  ngOnInit(): void { }

  addAddress() {
    if (this.newAddr.label && this.newAddr.detail) {
      if (this.addresses.length === 0) this.newAddr.isDefault = true;
      this.addresses.push({ ...this.newAddr });
      this.saveAddresses();
      this.newAddr = { label: '', detail: '', isDefault: false };
      this.showAddressForm = false;
    }
  }

  setDefault(index: number) {
    this.addresses.forEach((addr, i) => addr.isDefault = (i === index));
    this.saveAddresses();
  }

  deleteAddress(index: number) {
    this.addresses.splice(index, 1);
    this.saveAddresses();
  }

  private saveAddresses() {
    localStorage.setItem('userAddresses', JSON.stringify(this.addresses));
  }
}