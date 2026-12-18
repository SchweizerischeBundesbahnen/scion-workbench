/*
 * Copyright (c) 2018-2025 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {TestBed} from '@angular/core/testing';
import {provideRouter, RouterOutlet} from '@angular/router';
import {provideWorkbenchForTest} from '../testing/workbench.provider';
import {styleFixture, waitUntilWorkbenchStarted} from '../testing/testing.util';
import {Component, ErrorHandler} from '@angular/core';
import {WorkbenchComponent} from '../workbench.component';
import {canMatchWorkbenchPart} from '../routing/workbench-route-guards';
import PageNotFoundComponent from '../page-not-found/page-not-found.component';
import {GridComponent} from '../layout/grid/grid.component';
import {GridElementComponent} from '../layout/grid-element/grid-element.component';
import {ViewDropZoneDirective} from '../view-dnd/view-drop-zone.directive';
import {RequiresDropZonePipe} from '../view-dnd/requires-drop-zone.pipe';
import {PartComponent} from './part.component';
import {PartBarComponent} from './part-bar/part-bar.component';
import {WorkbenchPortalOutletDirective} from '../portal/workbench-portal-outlet.directive';

describe('CanMatchWorkbenchPart Guard', () => {

  it('should match route if target of a workbench part', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideWorkbenchForTest({
          layout: factory => factory
            .addPart('part.1')
            .navigatePart('part.1', ['path/to/part']),
        }),
        provideRouter([
          {path: 'path/to/part', canMatch: [canMatchWorkbenchPart(false)], component: Part1Component},
          {path: 'path/to/part', canMatch: [canMatchWorkbenchPart(true)], component: Part2Component},
          {path: 'path/to/part', component: Part3Component},
        ]),
      ],
    });
    const fixture = styleFixture(TestBed.createComponent(WorkbenchComponent));
    await waitUntilWorkbenchStarted();

    expect(fixture).toShow(Part2Component);
  });

  it('should match empty-path route if target of a workbench part', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideWorkbenchForTest({
          layout: factory => factory
            .addPart('part.1')
            .navigatePart('part.1', ['']),
        }),
        provideRouter([
          {path: '', canMatch: [canMatchWorkbenchPart(false)], component: Part1Component},
          {path: '', canMatch: [canMatchWorkbenchPart(true)], component: Part2Component},
          {path: '', component: Part3Component},
        ]),
      ],
    });
    const fixture = styleFixture(TestBed.createComponent(WorkbenchComponent));
    await waitUntilWorkbenchStarted();

    expect(fixture).toShow(Part2Component);
  });

  it('should match route if matching the hint passed to the navigation', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideWorkbenchForTest({
          layout: factory => factory
            .addPart('part.1')
            .navigatePart('part.1', ['path/to/part'], {hint: 'hint-2'}),
        }),
        provideRouter([
          {path: 'path/to/part', canMatch: [canMatchWorkbenchPart('hint-1')], component: Part1Component},
          {path: 'path/to/part', canMatch: [canMatchWorkbenchPart('hint-2')], component: Part2Component},
          {path: 'path/to/part', component: Part3Component},
        ]),
      ],
    });
    const fixture = styleFixture(TestBed.createComponent(WorkbenchComponent));
    await waitUntilWorkbenchStarted();

    expect(fixture).toShow(Part2Component);
  });

  it('should match empty-path route if matching the hint passed to the navigation', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideWorkbenchForTest({
          layout: factory => factory
            .addPart('part.1')
            .navigatePart('part.1', [''], {hint: 'hint-2'}),
        }),
        provideRouter([
          {path: '', canMatch: [canMatchWorkbenchPart('hint-1')], component: Part1Component},
          {path: '', canMatch: [canMatchWorkbenchPart('hint-2')], component: Part2Component},
          {path: '', component: Part3Component},
        ]),
      ],
    });
    const fixture = styleFixture(TestBed.createComponent(WorkbenchComponent));
    await waitUntilWorkbenchStarted();

    expect(fixture).toShow(Part2Component);
  });

  it('should not match route if navigating without hint', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideWorkbenchForTest({
          layout: factory => factory
            .addPart('part.1')
            .navigatePart('part.1', ['path/to/part']),
        }),
        provideRouter([
          {path: 'path/to/part', canMatch: [canMatchWorkbenchPart('hint')], component: Part1Component},
          {path: 'path/to/part', component: Part2Component},
        ]),
      ],
    });
    const fixture = styleFixture(TestBed.createComponent(WorkbenchComponent));
    await waitUntilWorkbenchStarted();

    expect(fixture).toShow(Part2Component);
  });

  it('should not match empty-path route if navigating without hint', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideWorkbenchForTest({
          layout: factory => factory
            .addPart('part.1')
            .navigatePart('part.1', ['']),
        }),
        provideRouter([
          {path: '', canMatch: [canMatchWorkbenchPart('hint')], component: Part1Component},
          {path: '', component: Part2Component},
        ]),
      ],
    });
    const fixture = styleFixture(TestBed.createComponent(WorkbenchComponent));
    await waitUntilWorkbenchStarted();

    expect(fixture).toShow(Part2Component);
  });

  it('should error when loading the application\'s default route into a part', async () => {
    const errors = vi.fn<(message: string | unknown) => void>();
    TestBed.configureTestingModule({
      rethrowApplicationErrors: false,
      providers: [
        {provide: ErrorHandler, useValue: {handleError: (error: unknown) => errors(error instanceof Error ? error.message : error)}},
        provideWorkbenchForTest({
          layout: factory => factory
            .addPart('part.1')
            .navigatePart('part.1', [''], {hint: 'hint'}),
        }),
        provideRouter([
          {path: '', component: WorkbenchComponent}, // do not guard the application's default route
          {path: '', canMatch: [canMatchWorkbenchPart(true)], component: Part1Component},
        ]),
      ],
    });
    // Reapply the standalone imports after the test bundle's circular dependencies have initialized.
    // TODO [vitest]: remove overrides, once fix is merged.
    TestBed.overrideComponent(GridComponent, {set: {imports: [GridElementComponent, ViewDropZoneDirective, RequiresDropZonePipe]}});
    TestBed.overrideComponent(PartComponent, {set: {imports: [PartBarComponent, ViewDropZoneDirective, WorkbenchPortalOutletDirective]}});
    const fixture = styleFixture(TestBed.createComponent(RouterOutletComponent));
    await waitUntilWorkbenchStarted();

    expect(errors).toHaveBeenCalledWith(expect.stringMatching(/\[WorkbenchError] Circular loading of the workbench component detected in workbench outlet 'part\.1'\./));
    expect(fixture).not.toShow(Part1Component);
  });
});

describe('CanMatchNotFoundPage', () => {

  it('should display "Not Found" page if not matching a route', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideWorkbenchForTest({
          layout: factory => factory
            .addPart('part.1')
            .navigatePart('part.1', ['path/to/part']),
        }),
      ],
    });
    const fixture = styleFixture(TestBed.createComponent(WorkbenchComponent));
    await waitUntilWorkbenchStarted();

    expect(fixture).toShow(PageNotFoundComponent);
  });
});

@Component({
  selector: 'spec-part-1',
  template: 'Part 1',
})
class Part1Component {
}

@Component({
  selector: 'spec-part-2',
  template: 'Part 2',
})
class Part2Component {
}

@Component({
  selector: 'spec-part-3',
  template: 'Part 3',
})
class Part3Component {
}

@Component({
  selector: 'spec-router-outlet',
  template: '<router-outlet/>',
  styles: [':host { display: grid; }'],
  imports: [
    RouterOutlet,
  ],
})
class RouterOutletComponent {
}
