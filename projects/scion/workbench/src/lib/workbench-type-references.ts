/*
 * Copyright (c) 2018-2026 Swiss Federal Railways
 *
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 */

import {InjectionToken, Type} from '@angular/core';
import {type PartComponent} from './part/part.component';
import {type MainAreaPartComponent} from './part/main-area-part/main-area-part.component';
import {type PartSlotComponent} from './part/part-slot/part-slot.component';
import {type ViewSlotComponent} from './view/view-slot.component';
import {type WorkbenchDialogComponent} from './dialog/workbench-dialog.component';
import {type WorkbenchNotificationComponent} from './notification/workbench-notification.component';
import {type WorkbenchPopupComponent} from './popup/workbench-popup.component';

/**
 * Reference to component types of SCION Workbench handles.
 *
 * Use to prevent circular dependency error `NG0919` when creating SCION Workbench handles such as {@link WorkbenchPart} or {@link WorkbenchView}.
 *
 * @see https://angular.dev/errors/NG0919
 */
export const WorkbenchTypeReferences = {
  PartComponent: new InjectionToken<Type<PartComponent>>('PartComponent'),
  MainAreaPartComponent: new InjectionToken<Type<MainAreaPartComponent>>('MainAreaPartComponent'),
  PartSlotComponent: new InjectionToken<Type<PartSlotComponent>>('PartSlotComponent'),
  ViewSlotComponent: new InjectionToken<Type<ViewSlotComponent>>('ViewSlotComponent'),
  WorkbenchDialogComponent: new InjectionToken<Type<WorkbenchDialogComponent>>('WorkbenchDialogComponent'),
  WorkbenchNotificationComponent: new InjectionToken<Type<WorkbenchNotificationComponent>>('WorkbenchNotificationComponent'),
  WorkbenchPopupComponent: new InjectionToken<Type<WorkbenchPopupComponent>>('WorkbenchPopupComponent'),
};
