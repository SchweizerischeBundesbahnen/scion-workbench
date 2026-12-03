<a href="/README.md"><img src="/resources/branding/scion-workbench-banner.svg" height="50" alt="SCION Workbench"></a>

| SCION Workbench | [Projects Overview][menu-projects-overview] | [Changelog][menu-changelog] | [Contributing][menu-contributing] | [Sponsoring][menu-sponsoring] |  
|-----------------|---------------------------------------------|-----------------------------|-----------------------------------|-------------------------------|

## [SCION Workbench][menu-home] > [How To Guides][menu-how-to] > Installation

### How to Install the SCION Workbench

Follow these steps to install the SCION Workbench in an Angular application.

<details>
    <summary><strong>Install SCION Workbench from NPM</strong></summary>
    <br>

Run the following command to install the SCION Workbench and required dependencies.

```console
npm install @scion/workbench @scion/workbench-client @scion/workbench-client-angular @scion/toolkit @scion/components @scion/microfrontend-platform @angular/cdk
```

</details>

<details>
    <summary><strong>Register SCION Workbench Providers</strong></summary>
    <br>

Add `provideWorkbench()` to the list of providers in your `app.config.ts`.

```ts
import {ApplicationConfig} from '@angular/core';
import {provideRouter} from '@angular/router';
import {provideAnimations} from '@angular/platform-browser/animations';
import {provideWorkbench} from '@scion/workbench';

export const appConfig: ApplicationConfig = {
  providers: [
    provideWorkbench(),
    provideRouter([]), // Required by the SCION Workbench.
    provideAnimations(), // Required until SCION Workbench drops the deprecated Angular animations dependency.
  ],
};
```

If you are not using `app.config.ts`, register the SCION Workbench directly in `main.ts`.

```ts
import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter} from '@angular/router';
import {provideAnimations} from '@angular/platform-browser/animations';
import {provideWorkbench} from '@scion/workbench';

bootstrapApplication(AppComponent, {
  providers: [
    provideWorkbench(),
    provideRouter([]), // Required by the SCION Workbench.
    provideAnimations(), // Required until SCION Workbench drops the deprecated Angular animations dependency.
  ],
});
```

</details>

<details>
    <summary><strong>Insert Workbench Component</strong></summary>
    <br>

Open `app.component.html` and replace it with the following content:

```html 
<wb-workbench/>
```

Import the SCION Workbench component in `app.component.ts`. Added lines are marked with `[+]`.

```ts
    import {Component} from '@angular/core';
[+] import {WorkbenchComponent} from '@scion/workbench';

    @Component({
      selector: 'app-root',
      imports: [
[+]     WorkbenchComponent
      ],
      templateUrl: './app.component.html',
      styleUrl: './app.component.scss'
    })
    export class AppComponent {
      title = 'workbench-getting-started';
    }
```

The workbench itself does not position nor lay out the `<wb-workbench>` component. Depending on your requirements, you may want the workbench to fill the entire page viewport or only parts of it, for example, if you have a header or footer.

For a quick start, position the workbench absolutely and align it with the page viewport. Open `app.component.scss` and change it as follows:

```scss
wb-workbench {
  position: absolute;
  inset: 0;
}
```
</details>

<details>
    <summary><strong>Add SCION Workbench Styles</strong></summary>
    <br>

Import required styles and icons in `src/styles.scss`:

```scss
// Load workbench theme.
@use '@scion/workbench';

// Load SCION icon font.
@import url('https://cdn.jsdelivr.net/npm/@scion/icons/scion-icon-font.css');
``` 

</details>

After completing the above steps, start your application by running `ng serve`. Open a browser at http://localhost:4200. You should see a blank page.

***
**Further Reading:**
- [How to Create a Workbench Layout](how-to-define-layout.md)
- [How to Configure a Desktop](how-to-provide-desktop.md)
- [How to Define Routes](how-to-define-routes.md)
- [How to Open a View](how-to-open-view.md)
- [How to Display Content in a Part](how-to-navigate-part.md)
- [How to Provide Icons to the SCION Workbench](how-to-icons.md)
- [How to Localize Texts in the SCION Workbench](how-to-localize.md)
***

[menu-how-to]: /docs/site/howto/how-to.md

[menu-home]: /README.md
[menu-projects-overview]: /docs/site/projects-overview.md
[menu-changelog]: /docs/site/changelog.md
[menu-contributing]: /CONTRIBUTING.md
[menu-sponsoring]: /docs/site/sponsoring.md
