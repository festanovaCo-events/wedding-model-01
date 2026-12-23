import { Component } from '@angular/core';
import { EventCardComponent } from '../../shared/components/cards/event-card/event-card.component';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';
import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';

@Component({
  selector: 'app-m01-event-schedule',
  standalone: true,
  imports: [EventCardComponent],
  templateUrl: './m01-event-schedule.component.html',
  styleUrl: './m01-event-schedule.component.css',
})

export class M01EventScheduleComponent {
  info = MODEL_01_INFO;
  weddingInfo = WEDDING_INFO;
}
