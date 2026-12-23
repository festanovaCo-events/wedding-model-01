import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MODEL_01_INFO } from '../../../../constants/copy/m01.constant';

@Component({
  selector: 'app-content-dress-code-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './content-dress-code-modal.component.html',
  styleUrl: './content-dress-code-modal.component.css',
})
export class ContentDressCodeModalComponent {
  dressCodeContent = MODEL_01_INFO.modals.dressCode.description;
}
