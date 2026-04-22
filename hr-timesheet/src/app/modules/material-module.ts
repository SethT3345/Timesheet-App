import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card'; // <-- New
import { MatListModule } from '@angular/material/list'; // <-- New
import { MatFormFieldModule } from '@angular/material/form-field'; // <-- New
import { MatInputModule } from '@angular/material/input'; // <-- New
import { FormsModule } from '@angular/forms'; // <-- New
import { MatTabsModule } from '@angular/material/tabs'; // <-- New Import

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule, // <-- New
    MatListModule, // <-- New
    MatFormFieldModule, // <-- New
    MatInputModule, // <-- New
    FormsModule, // <-- New
    MatTabsModule, // <-- New Import
  ],
  exports: [
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule, // <-- New
    MatListModule, // <-- New
    MatFormFieldModule, // <-- New
    MatInputModule, // <-- New
    FormsModule, // <-- New
    MatTabsModule, // <-- New Export

  ]
})
export class MaterialModule { }