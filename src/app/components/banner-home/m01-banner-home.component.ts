import { AnimationOptions, LottieComponent } from 'ngx-lottie';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnimationItem } from 'lottie-web';
import { TitleCoupleComponent } from "../../shared/components/ui/title-couple/title-couple.component";
import { PAGE_COPY } from '../../shared/constants/page-copy';
import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';
import { ACTIVE_THEME } from '../../shared/themes/active-theme';
@Component({
  selector: 'app-m01-banner-home',
  standalone: true,
  imports: [CommonModule, LottieComponent, TitleCoupleComponent],
  templateUrl: './m01-banner-home.component.html',
  styleUrl: './m01-banner-home.component.css'
})
export class M01BannerHomeComponent {
  private animationItem: AnimationItem | undefined;
  pageCopy = PAGE_COPY;
  weddingInfo = WEDDING_INFO;

  options: AnimationOptions = {
    animationData: ACTIVE_THEME.animations.arrowContinue,
    loop: true,
    autoplay: true,
  };

  animationCreated(animationItem: AnimationItem): void {
    this.animationItem = animationItem;
  }
}
