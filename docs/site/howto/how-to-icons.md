<a href="/README.md"><img src="/resources/branding/scion-workbench-banner.svg" height="50" alt="SCION Workbench"></a>

| SCION Workbench | [Projects Overview][menu-projects-overview] | [Changelog][menu-changelog] | [Contributing][menu-contributing] | [Sponsoring][menu-sponsoring] |  
|-----------------|---------------------------------------------|-----------------------------|-----------------------------------|-------------------------------|

## [SCION Workbench][menu-home] > [How To Guides][menu-how-to] > Icons

Learn how to provide application-specific icons to the SCION Workbench.

***
**Content:**
- [Icon Provider](#icon-provider)
- [Material Icons](#material-icons)
- [SCION Icons](#scion-icons)
- [Further Reading](#further-reading)
***


### Icon Provider
Icon providers are used to provide icons to the SCION Workbench. An icon provider is a function that returns a component for an icon. The component renders the icon.

An icon provider can be registered using the `provideIconProvider` function.

```ts
import {bootstrapApplication} from '@angular/platform-browser';
import {inputBinding} from '@angular/core';
import {provideWorkbench} from '@scion/workbench';
import {provideIconProvider} from '@scion/components/icon';

bootstrapApplication(AppComponent, {
  providers: [
    provideWorkbench(),
    provideIconProvider(icon => {
      if (icon.startsWith('scion:')) {
        return undefined;
      }

      return {
        component: YourIconComponent, // `YourIconComponent` is illustrative
        bindings: [inputBinding('icon', () => icon)], // pass inputs to the icon component
      };
    }),
  ],
});
```

> [!TIP]
> - The function can call `inject` to get required dependencies.
> - SCION icons start with the `scion:` prefix.

Multiple icon providers can be registered. Providers are called in registration order. Returning `undefined` delegates to the next provider.

#### Material Icons
If no icon provider provides an icon, SCION interprets the icon as a Material icon font ligature.

Refer to https://fonts.google.com/icons for available Material icons and https://developers.google.com/fonts/docs/material_symbols#use_in_web for instructions on including the Material icon font.

Example of including the Material icon font in `src/styles.scss`:
```scss
@import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL@20..24,400,0&display=block');
```

#### SCION Icons
SCION requires the SCION icon font, which can be loaded from the CDN by importing `scion-icon-font.css` in `src/styles.scss`:

```scss
@import url('https://cdn.jsdelivr.net/npm/@scion/icons/scion-icon-font.css');
```

SCION icon ligatures start with the `scion:` prefix and can be replaced using an icon provider. Refer to https://icons.scion.vercel.app for available SCION icons.

### Further Reading
The SCION Workbench uses the icon mechanism of `@scion/components`. Refer to the [documentation][link-scion-components-icons] for more information about icon providers, self-hosting workbench icons, and related APIs.


[menu-how-to]: /docs/site/howto/how-to.md
[menu-home]: /README.md
[menu-projects-overview]: /docs/site/projects-overview.md
[menu-changelog]: /docs/site/changelog.md
[menu-contributing]: /CONTRIBUTING.md
[menu-sponsoring]: /docs/site/sponsoring.md

[link-scion-components-icons]: https://github.com/SchweizerischeBundesbahnen/scion-toolkit/blob/master/docs/site/scion-icons.md
