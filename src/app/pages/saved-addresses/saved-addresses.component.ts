import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { AddressService, Address } from '../../core/services/address.service';

@Component({
  selector: 'app-saved-addresses',
  imports: [NavbarComponent, FormsModule],
  template: `
    <app-navbar />
    <div class="container mt-4" style="max-width: 700px;">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h5 class="mb-0">Saved Addresses</h5>
        @if (!showForm) {
          <button class="btn btn-sm text-white" style="background:#27ae60" (click)="openNew()">
            + Add Address
          </button>
        }
      </div>

      @if (error) {
        <div class="alert alert-danger alert-dismissible py-2 small">
          {{ error }}
          <button type="button" class="btn-close" (click)="error=''"></button>
        </div>
      }
      @if (success) {
        <div class="alert alert-success alert-dismissible py-2 small">
          {{ success }}
          <button type="button" class="btn-close" (click)="success=''"></button>
        </div>
      }

      @if (showForm) {
        <div class="card shadow-sm mb-4">
          <div class="card-body">
            <h6 class="mb-3">{{ editing ? 'Edit Address' : 'New Address' }}</h6>

            <div class="mb-3">
              <label class="form-label small text-muted">Label</label>
              <div class="d-flex gap-2 flex-wrap mb-2">
                @for (preset of presetLabels; track preset) {
                  <button
                    class="btn btn-sm"
                    [class.btn-success]="form.label === preset"
                    [class.btn-outline-secondary]="form.label !== preset"
                    (click)="form.label = preset; customLabel = false">
                    {{ preset }}
                  </button>
                }
                <button
                  class="btn btn-sm"
                  [class.btn-success]="customLabel"
                  [class.btn-outline-secondary]="!customLabel"
                  (click)="customLabel = true; form.label = ''">
                  Custom
                </button>
              </div>
              @if (customLabel) {
                <input type="text" class="form-control" [(ngModel)]="form.label" placeholder="e.g. Grandma's house" />
              }
            </div>

            <div class="mb-3">
              <label class="form-label small text-muted">Street Address</label>
              <input type="text" class="form-control" [(ngModel)]="form.street" placeholder="e.g. 123 Main Road" />
            </div>
            <div class="row mb-3">
              <div class="col">
                <label class="form-label small text-muted">City</label>
                <input type="text" class="form-control" [(ngModel)]="form.city" />
              </div>
              <div class="col">
                <label class="form-label small text-muted">Province</label>
                <input type="text" class="form-control" [(ngModel)]="form.province" />
              </div>
            </div>
            <div class="mb-3">
              <label class="form-label small text-muted">Postal Code</label>
              <input type="text" class="form-control" [(ngModel)]="form.postalCode" style="max-width:200px" />
            </div>

            <div class="d-flex gap-2">
              <button class="btn text-white" style="background:#27ae60" (click)="save()" [disabled]="saving">
                {{ saving ? 'Saving...' : (editing ? 'Update' : 'Save') }}
              </button>
              <button class="btn btn-outline-secondary" (click)="cancel()">Cancel</button>
            </div>
          </div>
        </div>
      }

      @if (addresses.length === 0 && !showForm) {
        <div class="text-center py-5">
          <div style="font-size: 3rem;"><i class="bi bi-geo-alt"></i></div>
          <p class="text-muted mt-3">You have no saved addresses yet.</p>
          <button class="btn text-white" style="background:#27ae60" (click)="openNew()">Add Your First Address</button>
        </div>
      }

      @for (addr of addresses; track addr.id) {
        <div class="card mb-3 shadow-sm">
          <div class="card-body d-flex justify-content-between align-items-start">
            <div>
              <span class="badge bg-secondary me-2">{{ addr.label }}</span>
              <p class="mb-1 mt-2 fw-semibold">{{ addr.street }}</p>
              <p class="text-muted small mb-0">{{ addr.city }}, {{ addr.province }} {{ addr.postalCode }}</p>
            </div>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-outline-success" (click)="edit(addr)"><i class="bi bi-pencil"></i></button>
              <button class="btn btn-sm btn-outline-danger" (click)="remove(addr)"><i class="bi bi-trash"></i></button>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class SavedAddressesComponent implements OnInit {
  addresses: Address[] = [];
  showForm = false;
  editing = false;
  editingId: number | null = null;
  customLabel = false;
  saving = false;
  error = '';
  success = '';
  presetLabels = ['Home', 'Work', "Mom's House", "Dad's House"];

  form: Address = this.emptyForm();

  constructor(private addressService: AddressService) {}

  ngOnInit() { this.load(); }

  load() {
    this.addressService.getAll().subscribe({
      next: (list) => this.addresses = list,
      error: () => this.error = 'Failed to load addresses.'
    });
  }

  emptyForm(): Address {
    return { label: '', street: '', city: '', province: '', postalCode: '' };
  }

  openNew() {
    this.form = this.emptyForm();
    this.editing = false;
    this.editingId = null;
    this.customLabel = false;
    this.showForm = true;
  }

  edit(addr: Address) {
    this.form = { ...addr };
    this.editing = true;
    this.editingId = addr.id!;
    this.customLabel = !this.presetLabels.includes(addr.label);
    this.showForm = true;
  }

  cancel() {
    this.showForm = false;
    this.form = this.emptyForm();
  }

  save() {
    if (!this.form.label || !this.form.street || !this.form.city) {
      this.error = 'Please fill in at least the label, street, and city.';
      return;
    }
    this.saving = true;
    this.error = '';
    this.success = '';

    const obs = this.editing
      ? this.addressService.update(this.editingId!, this.form)
      : this.addressService.add(this.form);

    obs.subscribe({
      next: () => {
        this.saving = false;
        this.success = this.editing ? 'Address updated.' : 'Address saved.';
        this.showForm = false;
        this.form = this.emptyForm();
        this.load();
      },
      error: () => {
        this.saving = false;
        this.error = 'Failed to save address.';
      }
    });
  }

  remove(addr: Address) {
    if (!confirm(`Delete "${addr.label}" address?`)) return;
    this.addressService.delete(addr.id!).subscribe({
      next: () => {
        this.success = 'Address deleted.';
        this.load();
      },
      error: () => this.error = 'Failed to delete address.'
    });
  }
}
