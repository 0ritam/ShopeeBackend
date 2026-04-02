import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AddressService } from '../../../core/services/address.service';
import { AuthStateService } from '../../../core/services/auth-state.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Address } from '../../../core/models/address.model';

@Component({
  selector: 'app-address-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './address-form.component.html',
  styleUrl: './address-form.component.scss'
})
export class AddressFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private addressService = inject(AddressService);
  private authState = inject(AuthStateService);
  readonly router = inject(Router);
  private route = inject(ActivatedRoute);
  private notification = inject(NotificationService);

  addressForm!: FormGroup;
  isEditMode = false;
  addressId = 0;
  loading = false;

  ngOnInit(): void {
    this.addressForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      addressLine: ['', [Validators.required, Validators.minLength(5)]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      landmark: ['']
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.addressId = Number(idParam);
      this.loadAddress();
    }
  }

  loadAddress(): void {
    const user = this.authState.currentUserValue;
    if (!user) return;

    this.addressService.getByUserId(user.id).subscribe({
      next: (addresses) => {
        const address = addresses.find(a => a.id === this.addressId);
        if (address) {
          this.addressForm.patchValue({
            name: address.name,
            addressLine: address.addressLine,
            city: address.city,
            state: address.state,
            pincode: address.pincode,
            phone: address.phone,
            landmark: address.landmark || ''
          });
        }
      }
    });
  }

  onSubmit(): void {
    if (this.addressForm.invalid) {
      this.addressForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    const user = this.authState.currentUserValue;
    if (!user) return;

    const addressData: Address = {
      id: this.isEditMode ? this.addressId : 0,
      userId: user.id,
      ...this.addressForm.value
    };

    const request = this.isEditMode
      ? this.addressService.update(addressData)
      : this.addressService.create(addressData);

    request.subscribe({
      next: () => {
        this.notification.success(
          this.isEditMode ? 'Address updated' : 'Address added'
        );
        this.router.navigate(['/address']);
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
