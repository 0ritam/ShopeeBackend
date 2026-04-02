import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AddressService } from '../../../core/services/address.service';
import { AuthStateService } from '../../../core/services/auth-state.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Address } from '../../../core/models/address.model';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { ConfirmationDialogComponent } from '../../../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-address-list',
  standalone: true,
  imports: [CommonModule, RouterLink, LoadingSpinnerComponent, ConfirmationDialogComponent],
  templateUrl: './address-list.component.html',
  styleUrl: './address-list.component.scss'
})
export class AddressListComponent implements OnInit {
  private addressService = inject(AddressService);
  private authState = inject(AuthStateService);
  private notification = inject(NotificationService);

  addresses: Address[] = [];
  loading = true;
  deleteTarget: Address | null = null;
  showDeleteDialog = false;

  ngOnInit(): void {
    this.loadAddresses();
  }

  loadAddresses(): void {
    const user = this.authState.currentUserValue;
    if (!user) return;

    this.addressService.getByUserId(user.id).subscribe({
      next: (data) => {
        this.addresses = data;
        this.loading = false;
      },
      error: () => {
        this.addresses = [];
        this.loading = false;
      }
    });
  }

  confirmDelete(address: Address): void {
    this.deleteTarget = address;
    this.showDeleteDialog = true;
  }

  onConfirmDelete(): void {
    if (!this.deleteTarget) return;
    this.showDeleteDialog = false;

    this.addressService.delete(this.deleteTarget.id).subscribe({
      next: () => {
        this.addresses = this.addresses.filter(a => a.id !== this.deleteTarget!.id);
        this.notification.success('Address deleted');
        this.deleteTarget = null;
      },
      error: () => {
        this.deleteTarget = null;
      }
    });
  }

  onCancelDelete(): void {
    this.showDeleteDialog = false;
    this.deleteTarget = null;
  }
}
