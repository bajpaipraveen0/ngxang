import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// Angular Forms
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoaderComponent } from './component/loader/loader.component';
import { NavbarComponent } from './component/navbar/navbar.component';
import { JobcardComponent } from './component/jobcard/jobcard.component';
import { ModalComponent } from './component/modal/modal.component';
import { MaterialModule } from './material.module';

// Components
@NgModule({
  declarations: [
    LoaderComponent,
    NavbarComponent,
    JobcardComponent,
    ModalComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MaterialModule
  ],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    LoaderComponent,
    NavbarComponent,
    JobcardComponent,
    ModalComponent,
    MaterialModule
  ]
})
export class SharedModule {}
