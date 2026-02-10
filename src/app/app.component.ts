import { Component } from '@angular/core';

type AdminAccessLevel = 'fullAdmin' | 'managerOnly';

interface AccessOption {
  value: AdminAccessLevel;
  label: string;
  description: string;
  permissions: readonly string[];
  restrictedActions: readonly string[];
}

interface SavedAdminConfiguration {
  adminName: string;
  accessLabel: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  readonly accessOptions: readonly AccessOption[] = [
    {
      value: 'fullAdmin',
      label: 'Admin should manage the platform',
      description: 'Full control over users, roles, and global settings.',
      permissions: [
        'Manage users and assign roles',
        'Update system-wide configuration',
        'Review reports and team activity'
      ],
      restrictedActions: []
    },
    {
      value: 'managerOnly',
      label: 'Admin has manager role only',
      description: 'Can run team operations but cannot change platform governance.',
      permissions: [
        'Manage team schedules and workflow',
        'Review team performance and reports'
      ],
      restrictedActions: [
        'Cannot assign admin roles',
        'Cannot update global platform settings'
      ]
    }
  ];

  adminName = '';
  selectedAccessLevel: AdminAccessLevel = 'fullAdmin';
  savedConfiguration: SavedAdminConfiguration | null = null;

  get selectedOption(): AccessOption {
    return this.accessOptions.find((option) => option.value === this.selectedAccessLevel) ?? this.accessOptions[0];
  }

  saveConfiguration(): void {
    this.savedConfiguration = {
      adminName: this.adminName.trim() || 'Admin user',
      accessLabel: this.selectedOption.label
    };
  }
}
