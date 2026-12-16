/*
 * Copyright (c) 2018-2026 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {EnvironmentProviders, makeEnvironmentProviders} from '@angular/core';
import {PartComponent} from './part/part.component';
import {MainAreaPartComponent} from './part/main-area-part/main-area-part.component';
import {PartSlotComponent} from './part/part-slot/part-slot.component';
import {ViewSlotComponent} from './view/view-slot.component';
import {WorkbenchDialogComponent} from './dialog/workbench-dialog.component';
import {WorkbenchNotificationComponent} from './notification/workbench-notification.component';
import {WorkbenchPopupComponent} from './popup/workbench-popup.component';
import {WorkbenchTypeReferences} from './workbench-type-references';

export function provideWorkbenchTypeReferences(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {provide: WorkbenchTypeReferences.PartComponent, useValue: PartComponent},
    {provide: WorkbenchTypeReferences.MainAreaPartComponent, useValue: MainAreaPartComponent},
    {provide: WorkbenchTypeReferences.PartSlotComponent, useValue: PartSlotComponent},
    {provide: WorkbenchTypeReferences.ViewSlotComponent, useValue: ViewSlotComponent},
    {provide: WorkbenchTypeReferences.WorkbenchDialogComponent, useValue: WorkbenchDialogComponent},
    {provide: WorkbenchTypeReferences.WorkbenchNotificationComponent, useValue: WorkbenchNotificationComponent},
    {provide: WorkbenchTypeReferences.WorkbenchPopupComponent, useValue: WorkbenchPopupComponent},
  ]);
}
