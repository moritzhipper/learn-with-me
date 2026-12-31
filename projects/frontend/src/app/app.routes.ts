import { Routes } from '@angular/router'
import { Onboarding } from './components/onboarding/onboarding/onboarding'
import { AboutPage } from './components/pages/about-page/about-page'
import { CardsPage } from './components/pages/cards-page/cards-page'
import { UserCollectionPage } from './components/pages/cards-page/user-collection-page/user-collection-page'
import { DashboardPage } from './components/pages/dashboard-page/dashboard-page'
import { DesignPage } from './components/pages/design-page/design-page'
import { PracticePage } from './components/pages/practice-page/practice-page'
import { SettingsPage } from './components/pages/settings-page/settings-page'
import { StatsPage } from './components/pages/stats-page/stats-page'
import { hasCardsGuard } from './guards/has-cards-guard'
import { onboardedGuard } from './guards/is-onboarded-guard'

export const routes: Routes = [
  {
    path: '',
    component: DashboardPage,
    title: 'LingoLizard | Dashboard',
    canActivate: [onboardedGuard.is]
  },
  {
    path: 'onboarding',
    title: 'LingoLizard | Hi',
    component: Onboarding,
    canActivate: [onboardedGuard.isNot]
  },
  {
    path: 'about',
    title: 'LinogLizard | Hi',
    component: AboutPage
  },
  {
    path: 'design',
    title: 'LinogLizard | Design',
    component: DesignPage
  },
  {
    path: '',
    canActivate: [onboardedGuard.is],
    canActivateChild: [onboardedGuard.is],
    children: [
      {
        path: '',
        canActivate: [hasCardsGuard],
        canActivateChild: [hasCardsGuard],
        children: [
          {
            component: CardsPage,
            path: 'collections'
          },
          {
            path: 'collections/:id',
            component: UserCollectionPage
          },
          {
            component: PracticePage,
            path: 'practice',
            title: 'lingolizard | Practice'
          },
          {
            component: StatsPage,
            title: 'lingolizard | Statis',
            path: 'stats'
          }
        ]
      },
      {
        component: SettingsPage,
        path: 'settings',
        title: 'lingolizard | Settings'
      },
      {
        loadComponent: () =>
          import('./components/pages/translate-page/translate-page').then((m) => m.TranslatePage),
        path: 'translate',
        title: 'lingolizard | Translate'
      },
      {
        path: 'community',
        title: 'lingolizard | Community',
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./components/pages/share-page/share-page').then((m) => m.SharePage)
          },
          {
            path: 'explore',
            loadComponent: () =>
              import('./components/pages/share-page/explore-page/explore-page').then(
                (m) => m.ExplorePage
              )
          },
          {
            path: 'bank/:id',
            loadComponent: () =>
              import('./components/pages/share-page/shared-collection-page/shared-bank-page').then(
                (m) => m.SharedBankPage
              )
          }
        ]
      }
    ]
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
]
