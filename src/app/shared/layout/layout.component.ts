import {
  Component,
  ElementRef,
  OnInit,
  Renderer2,
  ViewChild,
} from '@angular/core';
import {
  Router,
  NavigationStart,
  NavigationEnd,
  NavigationCancel,
  NavigationError,
} from '@angular/router';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoaderHeartComponent } from '../components/common/entrances/loader-heart/loader-heart.component';
import { SplashMusicComponent } from '../components/ui/lottie/splash-music/splash-music.component';
import { FooterComponent } from '../components/common/footer/footer.component';
import { ENTRANCE_COPY } from '../constants/copy/entrance.constant';
import { MAX_LOADER_MS, MIN_LOADER_MS, SPLASH_PAUSE_DELAY_MS } from '../constants/timing/ui-timing.constant';
import { WEDDING_INFO } from '../constants/identity/wedding.constant';
import { ModalFlowService } from '../services/modal-flow.service';

@Component({
  standalone: true,
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  imports: [
    CommonModule,
    RouterModule,
    LoaderHeartComponent,
    SplashMusicComponent,
    FooterComponent,
  ],
})
export class LayoutComponent implements OnInit {
  @ViewChild('modalContent', { static: false }) modalContent!: ElementRef;
  @ViewChild(SplashMusicComponent) splashComp!: SplashMusicComponent;

  isLoading = true;
  modalDismissed = false;
  showContent = false;
  bounce = false;
  welcome = ENTRANCE_COPY;
  weddingInfo = WEDDING_INFO;

  private audio: HTMLAudioElement | null = null;
  private isMusicPlaying = false;
  private minTime = MIN_LOADER_MS;
  private startTime = 0;

  constructor(
    private router: Router,
    private renderer: Renderer2,
    private modalFlowService: ModalFlowService,
  ) {}

  ngOnInit(): void {
    this.startTime = Date.now();

    setTimeout(() => {
      if (this.isLoading) {
        this.isLoading = false;
        this.showContent = true;
        this.enableScroll();
      }
    }, MAX_LOADER_MS);

    setTimeout(() => {
      this.isLoading = false;
      this.showContent = true;
      this.disableScroll();
    }, this.minTime);

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.startTime = Date.now();
        this.isLoading = true;
      }

      if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        const elapsed = Date.now() - this.startTime;
        const remaining = this.minTime - elapsed;

        if (remaining > 0) {
          setTimeout(() => {
            this.isLoading = false;
          }, remaining);
        } else {
          this.isLoading = false;
        }
      }
    });
  }

  onAccept(withMusic: boolean) {
    this.modalDismissed = true;
    this.enableScroll();
    this.modalFlowService.emitWelcomeModalAccepted();

    if (withMusic) {
      this.playBackgroundMusic();
    } else {
      setTimeout(() => {
        if (this.splashComp) {
          this.splashComp.pauseAnimation();
        }
      }, SPLASH_PAUSE_DELAY_MS);
    }
  }

  disableScroll() {
    this.renderer.setStyle(document.body, 'overflow', 'hidden');
  }

  enableScroll() {
    this.renderer.removeStyle(document.body, 'overflow');
  }

  playBackgroundMusic() {
    if (!this.audio) {
      this.audio = new Audio(this.weddingInfo.music.url);
      this.audio.loop = this.weddingInfo.music.loop;
      this.audio.volume = this.weddingInfo.music.volume;
    }

    this.audio.play();
    this.isMusicPlaying = true;
  }

  toggleMusic() {
    if (!this.audio) return;

    if (this.isMusicPlaying) {
      this.audio.pause();
      if (this.splashComp) {
        this.splashComp.pauseAnimation();
      }
    } else {
      this.audio.play();
      if (this.splashComp) {
        this.splashComp.playAnimation();
      }
    }

    this.isMusicPlaying = !this.isMusicPlaying;
  }

  triggerBounce() {
    const el = this.modalContent?.nativeElement;
    if (!el) return;

    this.renderer.removeClass(el, 'app-pulse');
    this.renderer.removeClass(el, 'app-slide-in-down');
    void el.offsetWidth;
    this.renderer.addClass(el, 'app-pulse');
  }
}
