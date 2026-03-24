import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-featured',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './featured.component.html',
  styleUrl: './featured.component.scss',
})
export class FeaturedComponent {
  i18n = inject(I18nService);

  metrics = [
    { num: '↓ 80%', key: 'fm1' },
    { num: '5M+',   key: 'fm2' },
    { num: '30%',   key: 'fm3' },
  ];

  stack = ['Spring Boot', 'Redis', 'PostgreSQL', 'Angular 12', 'HighCharts.js', 'Docker', 'Jenkins', 'AWS'];

  codeSnippet = `<span class="c">// Redis distributed caching layer</span>
<span class="k">@Cacheable</span>(<span class="s">"kpi-dashboard"</span>)
<span class="k">public</span> DashboardDTO <span class="v">getKpiData</span>(
  String subscriberId,
  TimeRange range
) {
  <span class="c">// Was: ~800ms (N+1 JPA queries)</span>
  <span class="c">// Now:  ~150ms (cached + batch)</span>
  <span class="k">return</span> kpiService
    .fetchBatched(subscriberId, range)
    .withCacheKey(range.toKey());
}
<span class="c">// Result: ↓ 80% latency, 5M+ users</span>`;
}
