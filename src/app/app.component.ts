import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from './services/theme.service';
import { CursorComponent }        from './components/cursor/cursor.component';
import { ToastComponent }          from './components/toast/toast.component';
import { NavComponent }            from './components/nav/nav.component';
import { HeroComponent }           from './components/hero/hero.component';
import { AboutComponent }          from './components/about/about.component';
import { FeaturedComponent }       from './components/featured/featured.component';
import { ExperienceComponent }     from './components/experience/experience.component';
import { EducationComponent }      from './components/education/education.component';
import { SkillsComponent }         from './components/skills/skills.component';
import { ProjectsComponent }       from './components/projects/projects.component';
import { GalleryComponent }        from './components/gallery/gallery.component';
import { CertificationsComponent } from './components/certifications/certifications.component';
import { ContactComponent }        from './components/contact/contact.component';
import { FooterComponent }         from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    CursorComponent, ToastComponent, NavComponent,
    HeroComponent, AboutComponent, FeaturedComponent,
    ExperienceComponent, EducationComponent, SkillsComponent,
    ProjectsComponent, GalleryComponent, CertificationsComponent,
    ContactComponent, FooterComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  private theme = inject(ThemeService);
  ngOnInit(): void { this.theme.apply(); }
}
