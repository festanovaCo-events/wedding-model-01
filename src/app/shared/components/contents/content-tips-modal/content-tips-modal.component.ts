import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MODEL_01_INFO } from '../../../../constants/copy/m01.constant';

@Component({
  selector: 'app-content-tips-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './content-tips-modal.component.html',
  styleUrl: './content-tips-modal.component.css',
})
export class ContentTipsModalComponent {
  tipsContent = MODEL_01_INFO.modals.tipsAndNotes.description;
}
