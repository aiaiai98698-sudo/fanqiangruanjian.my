import { defineAsyncComponent } from 'vue';
import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import Layout from './Layout.vue';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/dark-report.css';
import './styles/responsive.css';

import AffiliateCTA from './components/AffiliateCTA.vue';
import SoftwareHero from './components/SoftwareHero.vue';
import PlatformLauncher from './components/PlatformLauncher.vue';
import SoftwareCard from './components/SoftwareCard.vue';
import SoftwareDirectory from './components/SoftwareDirectory.vue';
import FeaturedAirport from './components/FeaturedAirport.vue';
import SvgChart from './components/SvgChart.vue';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('AffiliateCTA', AffiliateCTA);
    app.component('SoftwareHero', SoftwareHero);
    app.component('PlatformLauncher', PlatformLauncher);
    app.component('SoftwareCard', SoftwareCard);
    app.component('SoftwareDirectory', SoftwareDirectory);
    app.component('FeaturedAirport', FeaturedAirport);
    app.component('SvgChart', SvgChart);

    // Lazy-split subpage interactive modules to keep initial bundle lean
    app.component('OfficialSourcePanel', defineAsyncComponent(() => import('./components/OfficialSourcePanel.vue')));
    app.component('SoftwareReleaseTable', defineAsyncComponent(() => import('./components/SoftwareReleaseTable.vue')));
    app.component('ArchitectureSelector', defineAsyncComponent(() => import('./components/ArchitectureSelector.vue')));
    app.component('SoftwareComparison', defineAsyncComponent(() => import('./components/SoftwareComparison.vue')));
    app.component('CompatibilityMatrix', defineAsyncComponent(() => import('./components/CompatibilityMatrix.vue')));
    app.component('ConfigStructureCheck', defineAsyncComponent(() => import('./components/ConfigStructureCheck.vue')));
    app.component('GuideSteps', defineAsyncComponent(() => import('./components/GuideSteps.vue')));
    app.component('DiagnosticFlow', defineAsyncComponent(() => import('./components/DiagnosticFlow.vue')));
    app.component('BrandDirectory', defineAsyncComponent(() => import('./components/BrandDirectory.vue')));
    app.component('PlanPriceTable', defineAsyncComponent(() => import('./components/PlanPriceTable.vue')));
    app.component('BrandComparison', defineAsyncComponent(() => import('./components/BrandComparison.vue')));
    app.component('TrafficCalculator', defineAsyncComponent(() => import('./components/TrafficCalculator.vue')));
    app.component('CostCalculator', defineAsyncComponent(() => import('./components/CostCalculator.vue')));
    app.component('ShortDramaCost', defineAsyncComponent(() => import('./components/ShortDramaCost.vue')));
    app.component('EvidencePanel', defineAsyncComponent(() => import('./components/EvidencePanel.vue')));
    app.component('AiDirectory', defineAsyncComponent(() => import('./components/AiDirectory.vue')));
    app.component('ShortDramaDirectory', defineAsyncComponent(() => import('./components/ShortDramaDirectory.vue')));
    app.component('ResourceDirectory', defineAsyncComponent(() => import('./components/ResourceDirectory.vue')));
  },
} satisfies Theme;
