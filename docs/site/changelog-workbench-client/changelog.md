<a href="/README.md"><img src="/resources/branding/scion-workbench-banner.svg" height="50" alt="SCION Workbench"></a>

| [SCION Workbench][menu-home] | [Projects Overview][menu-projects-overview] | Changelog | [Contributing][menu-contributing] | [Sponsoring][menu-sponsoring] |  
| --- | --- | --- | --- | --- |

## [Changelog][menu-changelog] > Workbench Client (@scion/workbench-client)


# [1.0.0-beta.44](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.43...workbench-client-1.0.0-beta.44) (2026-11-30)


### Bug Fixes

* **workbench-client/text:** support newline characters in translation params ([2fc4586](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/2fc45861bebeabfdd0ffdd91ebdd6ecb53d0204d))


# [1.0.0-beta.43](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.42...workbench-client-1.0.0-beta.43) (2026-08-28)


### Bug Fixes

* **workbench-client:** ensure workbench elements are destroyed ([f168317](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/f1683171883bce95c1f6433fd124afd0ba4c82b6))


### Features

* **workbench-client:** add support for `@scion/microfrontend-platform` version `3.0.0` ([5bbc793](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/5bbc79317c6b280e091a0ef6a767d2fd3f5240bf))


### BREAKING CHANGES

* **workbench-client:** SCION Workbench Client now requires `@scion/microfrontend-platform` version `3.0.0` or higher. For more information, refer to the changelog of `@scion/microfrontend-platform`.


# [1.0.0-beta.42](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.41...workbench-client-1.0.0-beta.42) (2026-06-16)

### Features

* **workbench-client/dialog:** add referring application to `WorkbenchDialog` handle ([a6e55e0](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/a6e55e09d4b9f0ab9f5da72759c98172c0699085))
* **workbench-client/popup:** add referring application to `WorkbenchPopup` handle ([b6b6d81](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/b6b6d81121df17f37f68de49e6fbb55c59f7ab75))


### Code Refactoring

* **workbench-client:** remove deprecated view context signature ([ef71fb3](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/ef71fb3516dcd5d8ceb3aae096195743852171f1))
* **workbench-client/notification:** remove deprecated Workbench Notification API ([e5f7b37](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/e5f7b37edd343627705cff1bae933997f556e3b8))
* **workbench-client/popup:** remove deprecated Workbench Popup API ([0d63673](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/0d63673c4c283761c51dea50da897fb3f585d194))
* **workbench-client/popup:** remove deprecated properties from `WorkbenchPopup` handle ([0b7f7e9](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/0b7f7e955bdad4c470c851e59a7155707885fd87))
* **workbench-client/view:** remove support for deprecated transient parameters ([87a4cea](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/87a4ceaa6761afd8d057ea2e4cdacb672d02fc7b))
* **workbench-client/perspective:** remove support for deprecated perspective definition ([06cd3f5](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/06cd3f53ec5106f3089eed6a8461e56fc6773194))

### BREAKING CHANGES

* **workbench-client:** Deprecated view context signature has been removed.
 
  To migrate, refer to the Deprecations section in the changelog of version [`1.0.0-beta.34` (2025-11-11)](https://github.com/SchweizerischeBundesbahnen/scion-workbench/blob/master/docs/site/changelog-workbench-client/changelog.md#100-beta34-2025-11-11).

* **workbench/notification:** Deprecated Notification API has been removed.

  To migrate, refer to the Deprecations section in the changelog of version [`1.0.0-beta.36` (2025-11-27)](https://github.com/SchweizerischeBundesbahnen/scion-workbench/blob/master/docs/site/changelog-workbench-client/changelog.md#100-beta36-2025-11-27).

* **workbench-client/popup:** Deprecated Popup API has been removed.

  To migrate, refer to the Deprecations section in the changelog of version [`1.0.0-beta.36` (2025-11-27)](https://github.com/SchweizerischeBundesbahnen/scion-workbench/blob/master/docs/site/changelog-workbench-client/changelog.md#100-beta36-2025-11-27).

* **workbench-client/popup:** Deprecated referrer properties `viewId` and `viewCapabilityId` have been removed from `WorkbenchPopup` handle.

  To migrate, refer to the Deprecations section in the changelog of version [`1.0.0-beta.34` (2025-11-11)](https://github.com/SchweizerischeBundesbahnen/scion-workbench/blob/master/docs/site/changelog-workbench-client/changelog.md#100-beta34-2025-11-11).

* **workbench-client/view:** Support for deprecated transient parameters has been removed.

  To migrate, refer to the Deprecations section in the changelog of version [`1.0.0-beta.36` (2025-11-27)](https://github.com/SchweizerischeBundesbahnen/scion-workbench/blob/master/docs/site/changelog-workbench-client/changelog.md#100-beta36-2025-11-27).

* **workbench-client/perspective:** Support for deprecated perspective definition has been removed. Parts must now be modeled as separate part capabilities and views referenced from part capabilities.

  To migrate, refer to the Deprecations section in the changelog of version [`1.0.0-beta.34` (2025-11-11)](https://github.com/SchweizerischeBundesbahnen/scion-workbench/blob/master/docs/site/changelog-workbench-client/changelog.md#100-beta34-2025-11-11).

# [1.0.0-beta.41](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.40...workbench-client-1.0.0-beta.41) (2026-04-13)


### Bug Fixes

* **workbench-client/notification:** prevent scrolling but close notification on auxiliary mouse button click if notification content overflows ([e653859](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/e653859596f4d0eff96ec86e648fbd8bf27cf4f4))



# [1.0.0-beta.40](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.39...workbench-client-1.0.0-beta.40) (2026-02-26)


### Features

* **workbench-client/notification:** support notification-modal dialog and notification-relative popup anchor ([e752bc2](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/e752bc206a415c5a7ac225b4a1016324b5c3ed75))


# [1.0.0-beta.39](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.38...workbench-client-1.0.0-beta.39) (2026-02-16)


### Bug Fixes

* **workbench-client/view:** navigate microfrontend view only if parameters or capability have changed ([61cbeeb](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/61cbeebf2bca232f3690a0af12634672699e745c))


### Features

* **workbench-client/notification:** support displaying a microfrontend in a workbench notification ([7082a05](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/7082a053ffee2539fe5beac3c4054c0607f70f96)), closes [#413](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/413)


### Dependencies

* **workbench-client:** SCION Workbench Client requires `@scion/toolkit` `v2.1.0` or higher.

### Recommendations

* **workbench-client:** For Angular applications, provide `WorkbenchNotification` for dependency injection. See [documentation](https://microfrontend-platform-developer-guide.scion.vercel.app/#chapter:angular-integration-guide:providing-platform-beans-for-dependency-injection) for details.
  ```ts
  {provide: WorkbenchNotification, useFactory: () => Beans.opt(WorkbenchNotification)}
  ```


# [1.0.0-beta.38](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.37...workbench-client-1.0.0-beta.38) (2026-01-21)


### Features

* **workbench-client:** add support for `@scion/microfrontend-platform` version `2.0.0` ([690bfb0](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/690bfb0a9496144ed1a4d9177254b34cf32d82df))


### BREAKING CHANGES

* **workbench-client:** SCION Workbench Client now requires `@scion/microfrontend-platform` version `2.0.0` or higher. For more information, refer to the [changelog](https://github.com/SchweizerischeBundesbahnen/scion-microfrontend-platform/blob/master/CHANGELOG.md) of `@scion/microfrontend-platform`.



# [1.0.0-beta.37](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.36...workbench-client-1.0.0-beta.37) (2026-01-19)


### Bug Fixes

* **workbench-client/dialog:** open dialog in calling context when opened from host ([9d1d06f](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/9d1d06f9f079c76558f57edeed658c9acb73abaf))
* **workbench-client/messagebox:** open message box in calling context when opened from host ([917c683](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/917c68371c6a2490b1cfbacc81cf6a7540133e4f))
* **workbench-client/popup:** open popup in calling context when opened from host ([992a544](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/992a5446266b8a91221b9f6fca6543d90c636933))


### Features

* **workbench-client:** enable host app to contribute microfrontends for parts and views ([6d8590c](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/6d8590c342f4e1698b7e9335c8f02338ef6b7ba2)), closes [#271](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/271)



# [1.0.0-beta.36](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.35...workbench-client-1.0.0-beta.36) (2025-11-27)


### Code Refactoring

* **workbench-client/view:** change signature of `WorkbenchView.params$ ` and `WorkbenchView.snapshot.params` from `Map<string, any>` to `Map<string, unknown>` ([2cb37ec](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/2cb37ec71396576d92356ccc4454a628feb9450c))
* **workbench-client/view:** remove deprecated API to set title and heading as Observable ([b55c635](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/b55c6357c7eb80e72692a352113686b0fe7f6aff))
* **workbench-client/view:** deprecate transient view parameters ([a43db8c](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/a43db8cfddfa31df8f0965d0d4f91878394914eb))
* **workbench-client/dialog:** remove deprecated API to set title as Observable ([407cd13](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/407cd138c08ab26cfe06b4763c38aa56fa488f20))
* **workbench-client/dialog:** remove generic from dialog handle ([7e8ee5d](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/7e8ee5d4984c455466be580dd9010bab8c78dc39))
* **workbench-client/popup:** refactor Workbench Popup API ([57c5406](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/57c5406c38f270f95a91edd32d607598e524cf40))
* **workbench-client/notification:** refactor Workbench Notification API ([55e451f](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/55e451fb0646683742092a7ae50476e180079fe5))

### BREAKING CHANGES

* **workbench-client/view:** Changed signature of `WorkbenchView.params$ ` and `WorkbenchView.snapshot.params` from `Map<string, any>` to `Map<string, unknown>`. An explicit cast may be required now.
* **workbench-client/view:** Removed deprecated API to set title and heading as Observable. To migrate, pass a translatable and provide the text using a text provider registered in `WorkbenchClient.registerTextProvider`.
* **workbench-client/popup:** Changed signature of `WorkbenchPopup.params` from `Map<string, any>` to `Map<string, unknown>`. An explicit cast may be required now.
* **workbench-client/popup:** Removed generic from popup handle as not required on type-level.
* **workbench-client/dialog:** Removed generic from dialog handle as not required on type-level.
* **workbench-client/dialog:** Removed deprecated API to set title as Observable. To migrate, pass a translatable and provide the text using a text provider registered in `WorkbenchClient.registerTextProvider`.
* **workbench-client:** SCION Workbench Client now requires `@scion/toolkit` version `2.0.0` or higher. For more information, refer to the [changelog](https://github.com/SchweizerischeBundesbahnen/scion-toolkit/blob/master/CHANGELOG_TOOLKIT.md) of `@scion/toolkit`.
* **workbench-client:** SCION Workbench Client now requires `@scion/microfrontend-platform` version `1.6.0` or higher. For more information, refer to the [changelog](https://github.com/SchweizerischeBundesbahnen/scion-microfrontend-platform/blob/master/CHANGELOG.md) of `@scion/microfrontend-platform`.

### Deprecations

* **workbench-client/popup:** Refactored the Workbench Popup API to align with other Workbench APIs like Dialog, MessageBox, and Notification. Deprecated the old API and marked it for removal.

  To migrate, use `WorkbenchPopupOptions` instead of `WorkbenchPopupConfig`.
* **workbench-client/notification:** Refactored the Workbench Notification API to align with other Workbench APIs like Dialog, MessageBox, and Popup. Deprecated the old API and marked it for removal.

  To migrate:
  - Pass text or qualifier as the first argument to `WorkbenchNotificationService.show`.
  - Set duration in milliseconds, not seconds.
  - Use `WorkbenchNotificationOptions` instead of `WorkbenchNotificationConfig`.
* **workbench-client/view:** Transient view parameters are deprecated. API marked for removal. No replacement.

  To migrate, send large data as a retained message to a random topic and pass the topic as parameter. After receiving the data, the view should delete the retained message to free resources.

  **Example for sending large data**
  ```ts
  import {Beans} from '@scion/toolkit/bean-manager';
  import {MessageClient} from '@scion/microfrontend-platform';
  import {WorkbenchRouter} from '@scion/workbench-client';
  
  // Define topic to transfer large data.
  const dataTransferTopic = crypto.randomUUID();
  
  // Open view, passing the transfer topic as a view parameter.
  Beans.get(WorkbenchRouter).navigate({component: 'view'}, {
    params: {dataTransferTopic: dataTransferTopic},
  });
  
  // Send large data to transfer topic.
  const largeData = 'Large Data';
  Beans.get(MessageClient).publish(dataTransferTopic, largeData, {retain: true});
  ```

  **Example for receiving large data**
  ```ts
  import {Beans} from '@scion/toolkit/bean-manager';
  import {MessageClient} from '@scion/microfrontend-platform';
  import {WorkbenchView} from '@scion/workbench-client';
  
  // Read transfer topic from view parameters.
  const transferTopic = Beans.get(WorkbenchView).snapshot.params.get('dataTransferTopic') as string;
  
  // Receive large data.
  Beans.get(MessageClient).onMessage(transferTopic, msg => {
    console.log('large data', msg.body);
  
    // Delete retained message to free resources.
    Beans.get(MessageClient).publish(transferTopic, undefined, {retain: true});
  });
  ```

# [1.0.0-beta.35](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.34...workbench-client-1.0.0-beta.35) (2025-11-12)


### Features

* **workbench-client:** enable microfrontend to inject current workbench element ([d2e4537](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/d2e45371d7c549e3b74ba5782b7d51b4181961e7))



# [1.0.0-beta.34](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.33...workbench-client-1.0.0-beta.34) (2025-11-11)


### Features

* **workbench-client/perspective:** enable contribution of microfrontend parts to a workbench perspective ([b6d25cf](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/b6d25cf23d3916f46780e25caff67618ad39597a)), closes [#683](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/683)
* **workbench-client/dialog:** add support for non-blocking dialog ([28b0291](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/28b0291c6a677e7ae2f81dcd2f9e6997195364c7))
* **workbench-client/dialog:** add support for part-modal dialog ([4411246](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/441124656bed66b227471fdb3f11a8e386733f63))
* **workbench-client/text:** support passing interpolation parameters via options ([17718d0](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/17718d034551bf0a1ae49ade36a2276d3a7d238e))


### Recommendations
* **workbench-client:** For Angular applications, provide `WorkbenchPart` for dependency injection. See [documentation](https://microfrontend-platform-developer-guide.scion.vercel.app/#chapter:angular-integration-guide:providing-platform-beans-for-dependency-injection) for details.
  ```ts
  import {WorkbenchPart} from '@scion/workbench-client';
  import {Beans} from '@scion/toolkit/bean-manager';
  
  {provide: WorkbenchPart, useFactory: () => Beans.opt(WorkbenchPart)}
  ```
* To use icons in docked parts, configure an icon provider in the workbench host application or include the Material icon font. See [documentation](https://github.com/SchweizerischeBundesbahnen/scion-workbench/blob/master/docs/site/howto/how-to-icons.md#default-icon-provider) for details.


### Deprecations
* **workbench-client/perspective:** The modeling of a workbench perspective capability has changed: Parts must be modeled as separate part capabilities and views referenced from part capabilities. To migrate, refer to the documentation of [WorkbenchPerspectiveCapability](https://workbench-client-api.scion.vercel.app/interfaces/WorkbenchPerspectiveCapability.html) and [WorkbenchPartCapability](https://workbench-client-api.scion.vercel.app/interfaces/WorkbenchPartCapability.html). Support for the deprecated model will be removed in SCION Workbench version 22.

  **Before migration:**
  ```json
  {
    "type": "perspective",
    "qualifier": {
      "perspective": "sample-perspective"
    },
    "private": false,
    "properties": {
      "layout": [
        {
          "id": "main-area"
        },
        {
          "id": "navigator",
          "align": "left",
          "relativeTo": "main-area",
          "ratio": 0.25,
          "views": [
            {
              "qualifier": {
                "view": "navigator"
              }
            }
          ]
        }
      ]
    }
  }
  ```

  **After migration:**
  ```json
  {
    "type": "perspective",
    "qualifier": {
      "perspective": "sample-perspective"
    },
    "private": false,
    "properties": {
      "parts": [
        {
          "id": "main-area",
          "qualifier": {
            "part": "main-area"
          }
        },
        {
          "id": "navigator",
          "qualifier": {
            "part": "navigator"
          },
          "position": {
            "align": "left",
            "relativeTo": "main-area",
            "ratio": 0.25
          }
        }
      ]
    }
  },
  {
    "type": "part",
    "qualifier": {
      "part": "main-area"
    }
  },
  {
    "type": "part",
    "qualifier": {
      "part": "navigator"
    },
    "properties": {
      "views": [
        {
          "qualifier": {
            "view": "navigator"
          }
        }
      ]
    }
  }
  ```
* **workbench-client/popup:** Signature of `context` option in popup config has changed from object literal to string literal. Migrate `{context: {viewId: 'view.x'}}` to `{context: 'view.x'}`.
* **workbench-client/dialog:** Signature of `context` option in dialog options has changed from object literal to string literal. Migrate `{context: {viewId: 'view.x'}}` to `{context: 'view.x'}`.
* **workbench-client/messagebox:** Signature of `context` option in messagebox options has changed from object literal to string literal. Migrate `{context: {viewId: 'view.x'}}` to `{context: 'view.x'}`.
* **workbench-client/dialog:** `view` modality in dialog options was renamed to `context`.
* **workbench-client/messagebox:** `view` modality in messagebox options was renamed to `context`.
* **workbench-client/popup:** Referrer property on popup handle has been marked for removal. No replacement. Instead, add a parameter to the popup capability for the popup opener to pass required referrer information.


# [1.0.0-beta.33](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.32...workbench-client-1.0.0-beta.33) (2025-09-17)


### Bug Fixes

* **workbench-client:** prevent flickering of translated texts on re-layout ([5818435](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/58184358a0c5a3d832e1db51bbdff1a7390dec3e)), closes [#255](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/255)



# [1.0.0-beta.32](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.31...workbench-client-1.0.0-beta.32) (2025-09-11)


### Features

* **workbench-client:** support placeholders in non-localized manifest texts ([1fc40a8](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/1fc40a8c58d04deeebc7621e634f05204e5dc049)), closes [#255](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/255)



# [1.0.0-beta.31](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.30...workbench-client-1.0.0-beta.31) (2025-09-04)


### Features

* **workbench-client:** enable localization of texts in the manifest ([69343b3](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/69343b3fe23e750f2a16ef61f6f215316cd83c78)), closes [#255](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/255)
* **workbench-client:** enable localization of texts in a message box ([a1fdf77](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/a1fdf77302ee52c4e7853f6359dc7e63cad1741f))
* **workbench-client:** enable localization of texts in a notification ([325388e](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/325388eae0e2cae72532ab98722d893404b6b2c6)), closes [#401](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/401)


### Performance Improvements

* **workbench/view:** enable lazy loading of inactive microfrontend views ([5a334a4](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/5a334a433a320987366ca52475a244347761b817)), closes [#681](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/681)


### BREAKING CHANGES

* **workbench/view:** Microfrontend views require titles and headings set in the manifest due to lazy loading. Previously, these may have been set in the microfrontends.

  To migrate, set the view titles and headings in the manifest. Otherwise, inactive views would not have a title and heading. Alternatively, enable compat mode as described below.
  
  Example of setting the title in the manifest:
  ```json
  {
    "type": "view",
    "qualifier": {
      "entity": "product"
    },
    "properties": {
      "path": "products/:id",
      "title": "Product"
   }
  }
  ```
  
  Texts can be localized using a translation key:
  ```json
  {
    "type": "view",
    "qualifier": {
      "entity": "product"
    },
    "properties": {
      "path": "products/:id",
      "title": "%product.title"
    }
  }
  ```
  Translation keys start with the percent symbol (`%`) and are passed to the text provider for translation, with the percent symbol omitted. Register the text provider via `WorkbenchClient.registerTextProvider` in the activator.
  
  ```ts
  import {WorkbenchClient} from '@scion/workbench-client';
  import {inject} from '@angular/core';
  
  WorkbenchClient.registerTextProvider((key, params) => {
    return translate(key, params); // `translate` is illustrative and not part of the Workbench API
  });
  ```
  Translation keys may include parameters for text interpolation. Interpolation parameters can reference capability parameters and resolvers. See documentation for details: https://workbench-client-api.scion.vercel.app/interfaces/WorkbenchViewCapability.html`.
  
  ```json
  {
    "type": "view",
    "qualifier": {
      "entity": "product"
    },
    "params": [
       {"name": "id", "required":  true}
    ],
    "properties": {
      "path": "products/:id",
      "title": "%product.title;name=:productName", // `:productName` references a resolver
      "resolve": {
        "productName": "products/:id/name" // `:id` references a capability parameter
      }
    }
  }
  ```
  Register a message listener in the activator to reply to resolve requests:
  ```ts
  import {Beans} from '@scion/toolkit/bean-manager';
  import {MessageClient} from '@scion/microfrontend-platform';
  
  Beans.get(MessageClient).onMessage('products/:id/name', request => {
    const id = request.params!.get('id');
    return `Product ${id}`;
  });
  ```
  
  #### Enable Compat Mode in Host App
  For compatibility with micro applications setting view titles and headings in microfrontends, enable the `preloadInactiveViews` flag in the workbench config. This will continue eager loading microfrontend views and log a deprecation warning, giving applications time to migrate to capability-based titles and headings. Note that this flag will be removed in version 22.
  
  Example of enabling the compatibility flag:
  ```ts
  import {provideWorkbench} from '@scion/workbench';
  
  provideWorkbench({
    microfrontendPlatform: {
      preloadInactiveViews: true,
      // ... other config skipped
    },
  });
  ```



# [1.0.0-beta.30](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.29...workbench-client-1.0.0-beta.30) (2025-07-25)


### Features

* **workbench-client/dialog:** provide focused state ([b3cbcfe](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/b3cbcfe0956e95ae0a93f5aec87afc4cc64b8863))
* **workbench-client/messagebox:** provide focused state ([bcb0d13](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/bcb0d1346740dbc0d312360e943e35fe47647067))
* **workbench-client/popup:** provide focused state ([21dca32](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/21dca32e16b90a35f1875c4c38d9e32e94e4159f))
* **workbench-client/view:** provide focused state ([d26d9f2](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/d26d9f299bcdbaabe057c4e98ce7fa6ba33fe8ab))




# [1.0.0-beta.29](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.28...workbench-client-1.0.0-beta.29) (2025-06-06)


### Code Refactoring

* **workbench-client/messagebox:** remove deprecated API to open a message box ([e385c2c](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/e385c2ca2fa300cef81ce724728167d4cd48a72f))
* **workbench-client/view:** remove deprecated API to prevent view from closing ([9f9bf91](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/9f9bf91b5abe2642fc81d00d6d434360863e512f))


### BREAKING CHANGES

* **workbench-client:** SCION Workbench Client now requires `@scion/toolkit` version `1.6.0` or higher.
For more information, refer to the changelog of `@scion/toolkit`: https://github.com/SchweizerischeBundesbahnen/scion-toolkit/blob/master/CHANGELOG_TOOLKIT.md.

* **workbench-client:** SCION Workbench Client now requires `@scion/microfrontend-platform` version `1.4.0` or higher.
  For more information, refer to the changelog of `@scion/microfrontend-platform`: https://github.com/SchweizerischeBundesbahnen/scion-microfrontend-platform/blob/master/CHANGELOG.md.

* **workbench-client/messagebox:** Removed deprecated API to open a message box.

  To migrate:
  - To display a text message, pass the message as the first argument, not via the `content` property in the options.
  - To display a custom message box, pass the qualifier as the first argument and options, if any, as the second argument.
  
  **Example migration to display a text message**
  ```ts
  // Before Migration
  inject(WorkbenchMessageBoxService).open({
    content: 'Do you want to continue?',
    actions: {yes: 'Yes', no: 'No'},
  });
  
  // After Migration
  inject(WorkbenchMessageBoxService).open('Do you want to continue?', {
    actions: {yes: 'Yes', no: 'No'},
  });
  ```
  
  **Example migration to open a custom message box capability**
  ```ts
  // Before Migration
  inject(WorkbenchMessageBoxService).open({
    title: 'Unsaved Changes',
    params: {changes: ['change 1', 'change 2']},
    actions: {yes: 'Yes', no: 'No'},
    },
    {confirmation: 'unsaved-changes'},
  );
  
  // After Migration
  inject(WorkbenchMessageBoxService).open({confirmation: 'unsaved-changes'}, {
    title: 'Unsaved Changes',
    params: {changes: ['change 1', 'change 2']},
    actions: {yes: 'Yes', no: 'No'},
  });
  ```
* **workbench-client/view:** Removed deprecated API to prevent view from closing.

  To migrate, register a callback on `WorkbenchView.canClose` instead of implementing the `CanClose` interface.
  
  **Before migration:**
  ```ts
  import {CanClose, WorkbenchView} from '@scion/workbench-client';
  import {Beans} from '@scion/toolkit/bean-manager';
  
  export class ViewComponent implements CanClose {
  
    constructor() {
      Beans.get(WorkbenchView).addCanClose(this);
    }
  
    public canClose(): boolean {
      return true;
    }
  }
  ```
  
  **After migration:**
  ```ts
  import {WorkbenchView} from '@scion/workbench-client';
  import {Beans} from '@scion/toolkit/bean-manager';
  
  export class ViewComponent {
  
    constructor() {
      Beans.get(WorkbenchView).canClose(() => {
        return true;
      });
    }
  }
  ```


# [1.0.0-beta.28](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.27...workbench-client-1.0.0-beta.28) (2024-11-25)


### Features

* **workbench-client/view:** add functional `CanClose` guard, deprecate class-based guard ([ecd52b3](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/ecd52b3afe82c0e1353cf96be550f925e76a72d5))


### Deprecations

* **workbench-client/view:** The class-based `CanClose` guard has been deprecated in favor of a functional guard that can be registered on `WorkbenchView.canClose`.

  Migrate by registering a callback on `WorkbenchView.canClose` instead of implementing the `CanClose` interface.
  
  **Before migration:**
  ```ts
  import {CanClose, WorkbenchView} from '@scion/workbench-client';
  import {Beans} from '@scion/toolkit/bean-manager';
  
  export class ViewComponent implements CanClose {
  
    constructor() {
      Beans.get(WorkbenchView).addCanClose(this);
    }
  
    public canClose(): boolean {
      return true;
    }
  }
  ```
  
  **After migration:**
  ```ts
  import {WorkbenchView} from '@scion/workbench-client';
  import {Beans} from '@scion/toolkit/bean-manager';
  
  export class ViewComponent {
  
    constructor() {
      Beans.get(WorkbenchView).canClose(() => {
        return true;
      });
    }
  }
  ```


# [1.0.0-beta.27](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.26...workbench-client-1.0.0-beta.27) (2024-10-11)


### Bug Fixes

* **workbench-client:** position document root as required by `@scion/toolkit` ([007e9c3](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/007e9c396dff4c2dde11c62d810b5997c034eca2))



# [1.0.0-beta.26](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.25...workbench-client-1.0.0-beta.26) (2024-09-11)


### Features

* **workbench-client/popup:** support returning result on focus loss ([ce5089e](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/ce5089e57ba48f53f17fede4ffe4fa72cf74a01b))


### BREAKING CHANGES

* **workbench-client/popup:** The method `closeWithError` has been removed from the `WorkbenchPopup` handle. Instead, pass an `Error` object to the `close` method.

**Before migration:**
```ts
import {Beans} from '@scion/toolkit/bean-manager';
import {WorkbenchPopup} from '@scion/workbench-client';

Beans.get(WorkbenchPopup).closeWithError('some error');
```

**After migration:**
```ts
import {Beans} from '@scion/toolkit/bean-manager';
import {WorkbenchPopup} from '@scion/workbench-client';

Beans.get(WorkbenchPopup).close(new Error('some error'));
```



# [1.0.0-beta.25](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.24...workbench-client-1.0.0-beta.25) (2024-08-28)


### Bug Fixes

* **workbench-client/dialog:** unsubscribe previous title observable when setting new title observable ([2e72b39](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/2e72b395cb11f53456bf2e929eb6dec97043f4c4))


# [1.0.0-beta.24](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.23...workbench-client-1.0.0-beta.24) (2024-06-21)


### Features

* **workbench-client/router:** control workbench part to navigate views ([af702d0](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/af702d043d0f353906888374e18a5ec5bf39e0eb))
* **workbench-client/view:** provide part via view handle ([849d7f3](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/849d7f386f6c95b4dd07463daac3512849964a11))
* **workbench-client/perspective:** enable micro app to contribute perspective ([f20f607](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/f20f607333a480ad9f89f3c13f52ef472ff256c4)), closes [#449](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/449)



# [1.0.0-beta.23](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.22...workbench-client-1.0.0-beta.23) (2024-05-21)


### Features

* **workbench-client/message-box:** enable microfrontend display in a message box ([3e9d88d](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/3e9d88d79665cbce03acfcf2bbd0e0bbda8d5c78)), closes [#488](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/488)


### BREAKING CHANGES

* **workbench-client/message-box:** The signature of the `WorkbenchMessageBoxService.open` method has changed.
  
  To migrate:
  - To display a text message, pass the message as the first argument, not via the `content` property in the options.
  - To display a custom message box, pass the qualifier as the first argument and options, if any, as the second argument.
  
  **Example migration to display a text message**
  ```ts
  // Before Migration
  inject(WorkbenchMessageBoxService).open({
    content: 'Do you want to continue?',
    actions: {yes: 'Yes', no: 'No'},
  });
  
  // After Migration
  inject(WorkbenchMessageBoxService).open('Do you want to continue?', {
    actions: {yes: 'Yes', no: 'No'},
  });
  ```
  
  **Example migration to open a custom message box capability**
  ```ts
  // Before Migration
  inject(WorkbenchMessageBoxService).open({
      title: 'Unsaved Changes',
      params: {changes: ['change 1', 'change 2']},
      actions: {yes: 'Yes', no: 'No'},
    },
    {confirmation: 'unsaved-changes'},
  );
  
  // After Migration
  inject(WorkbenchMessageBoxService).open({confirmation: 'unsaved-changes'}, {
    title: 'Unsaved Changes',
    params: {changes: ['change 1', 'change 2']},
    actions: {yes: 'Yes', no: 'No'},
  });
  ```



# [1.0.0-beta.22](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.21...workbench-client-1.0.0-beta.22) (2024-05-07)


### Bug Fixes

* **workbench-client/view:** fix issues to prevent a view from closing ([a280af9](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/a280af9011cb87bc97e4f29a78fbe3b54d05efb3)), closes [#27](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/27) [#344](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/344)


### Refactor

* **workbench-client/router:** remove `blank` prefix from navigation extras ([446fa51](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/446fa51c24f1e616a1e4ebd80f42cfc9300b6970))


### BREAKING CHANGES

* **workbench-client/view:** Interface and method for preventing closing of a view have changed.

  To migrate, implement the `CanClose` instead of the `ViewClosingListener ` interface.

  **Before migration:**
  ```ts
  class YourComponent implements ViewClosingListener {
   
    constructor() {
      Beans.get(WorkbenchView).addClosingListener(this);
    }
   
    public async onClosing(event: ViewClosingEvent): Promise<void> {
      // invoke 'event.preventDefault()' to prevent closing the view.
    }
  }
  ```
  
  **After migration:**
  
  ```ts
  class YourComponent implements CanClose {
   
    constructor() {
      Beans.get(WorkbenchView).addCanClose(this);
    }
   
    public async canClose(): Promise<boolean> {
      // return `true` to close the view, otherwise `false`.
    }
  }
  ```
  
* **workbench-client/router:** Property `blankInsertionIndex` in `WorkbenchNavigationExtras` has been renamed.
  
  Use `WorkbenchNavigationExtras.position` instead of `WorkbenchNavigationExtras.blankInsertionIndex`.

* **workbench-client/view:** Changed type of view id from `string` to `ViewId`.
  
  If storing the view id in a variable, change its type from `string` to `ViewId`.



# [1.0.0-beta.21](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.20...workbench-client-1.0.0-beta.21) (2024-03-29)


### Bug Fixes

* **workbench-client/view:** remove qualifier from microfrontend URL and params ([57cfd9e](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/57cfd9e4d4090158393086b928a11aa69c38db2f))


### Features

* **workbench-client/dialog:** enable microfrontend display in a dialog ([11d762b](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/11d762bb40539fdbdc263da8faf2177423a68d43))


### BREAKING CHANGES

* **workbench-client/view:** Removing qualifier from params has introduced a breaking change.

  The view qualifier has been removed from the view parameters as it is static.



# [1.0.0-beta.20](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.19...workbench-client-1.0.0-beta.20) (2023-10-31)


### Features

* **workbench-client:** enable microfrontend to display a splash until loaded ([7a79065](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/7a79065543da636b545672fd01cfeceb2fbab323))
* **workbench-client:** provide workbench color scheme ([ed63b22](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/ed63b225976c23b39446d4095fded734937e030a))



# [1.0.0-beta.19](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.18...workbench-client-1.0.0-beta.19) (2023-10-10)


### Features

* **workbench-client:** rework tab design and styling of the SCION Workbench ([5cbd354](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/5cbd3544019192f3f01de5faf985b78f0a5ba63b)), closes [#110](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/110)



# [1.0.0-beta.18](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.17...workbench-client-1.0.0-beta.18) (2023-05-23)


### Features

* **workbench-client:** consolidate workbench view handle ([3f6fb22](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/3f6fb22e27b597f3c4a83f9cc1cb74fde4493f73))


### BREAKING CHANGES

* **workbench-client:** consolidating workbench view handle introduced a breaking change.

  The following APIs have changed:
    - `WorkbenchView.viewId` => `WorkbenchView.id`


# [1.0.0-beta.17](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.16...workbench-client-1.0.0-beta.17) (2023-02-10)


### Bug Fixes

* **workbench-client/router:** ignore matrix params to resolve views for navigation ([ce133bf](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/ce133bf7efec1edb5bb078db28371969a3ed0208)), closes [#239](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/239)


### Features

* **workbench-client/router:** support closing views that match a pattern ([4d39107](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/4d391075d9e9e35a4ecf5497de6cfd03bc4ab67c)), closes [#240](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/240)


### BREAKING CHANGES

* **workbench-client/router:** adding support for closing views that match a pattern introduced a breaking change in the Workbench Router API.

  The communication protocol between host and client is backward compatible, so you can upgrade the host and clients independently.

  To migrate:
  - Use `close=true` instead of `closeIfPresent=true` in navigation extras to instruct the router to close matching view(s).
  - Parameters now support the asterisk wildcard value (`*`) to match views with any value for that parameter.

  ### The following snippets illustrate how a migration could look like:

  **Close views**
  ```ts
  // Capability
  this.manifestService.registerCapability({
    type: 'view',
    qualifier: {component: 'user'},
    params: [
      {name: 'id', required: true},
      {name: 'param', required: false},
    ],
    properties: {
      path: 'user/:id',
    },
  });
  
  // Before migration: optional params affect view resolution
  this.workbenchClientRouter.navigate({component: 'user'}, {target: 'blank', params: {id: 1, param: 1}}); // opens view 1
  this.workbenchClientRouter.navigate({component: 'user'}, {target: 'blank', params: {id: 1, param: 2}}); // opens view 2
  this.workbenchClientRouter.navigate({component: 'user'}, {close: true, params: {id: 1, param: 1}}); // closes view 1
  this.workbenchClientRouter.navigate({component: 'user'}, {close: true, params: {id: 1, param: 2}}); // closes view 2
  
  // After migration: optional params do not affect view resolution
  this.workbenchClientRouter.navigate({component: 'user'}, {target: 'blank', params: {id: 1, param: 1}}); // opens view 1
  this.workbenchClientRouter.navigate({component: 'user'}, {target: 'blank', params: {id: 1, param: 2}}); // opens view 2
  this.workbenchClientRouter.navigate({component: 'user'}, {close: true, params: {id: 1}}); // closes view 1 and view 2
  ```
  
  **Close views matching a pattern (NEW)**
  ```ts
  // Capability
  this.manifestService.registerCapability({
    type: 'view',
    qualifier: {component: 'team-member'},
    params: [
      {name: 'team', required: true},
      {name: 'user', required: true},
    ],
    properties: {
      path: 'team/:team/user/:user',
    },
  });
  
  // Open 4 views
  this.workbenchClientRouter.navigate({component: 'team-member'}, {params: {team: 33, user: 11}});  // opens view 1
  this.workbenchClientRouter.navigate({component: 'team-member'}, {params: {team: 33, user: 12}});  // opens view 2
  this.workbenchClientRouter.navigate({component: 'team-member'}, {params: {team: 44, user: 11}});  // opens view 3
  this.workbenchClientRouter.navigate({component: 'team-member'}, {params: {team: 44, user: 12}});  // opens view 4
  
  // Closes view 1
  this.workbenchClientRouter.navigate({component: 'team-member'}, {close: true, params: {team: 33, user: 11}});
  
  // Closes view 1 and view 2
  this.workbenchClientRouter.navigate({component: 'team-member'}, {close: true, params: {team: 33, user: '*'}});
  
  // Closes view 2 and view 4
  this.workbenchClientRouter.navigate({component: 'team-member'}, {close: true, params: {team: '*', user: 12}});
  
  // Closes all views
  this.workbenchClientRouter.navigate({component: 'team-member'}, {close: true, params: {team: '*', user: '*'}});
  ```
* **workbench-client/router:** ignoring matrix params to resolve views for navigation introduced a breaking change in the Workbench Router API.

  The communication protocol between host and client is backward compatible, so you can upgrade the host and clients independently.

  To migrate:
  - Use `target=auto` instead of `activateIfPresent=true` in navigation extras.\
    Using `auto` as the navigation target navigates existing view(s) that match the qualifier and required parameter(s), if any. If not finding a matching view, the navigation opens a new view. This is the default behavior if no target is specified.
  - Use `target=blank` instead of `activateIfPresent=false` in navigation extras.\
    Using `blank` as the navigation target always navigates in a new view.
  - Use `target=<view.id>` instead of setting `target=self` and `selfViewId=<view.id>` in navigation extras.\
    Setting a view id as the navigation target replaces the specified view, or creates a new view if not found.
  - Use the property `activate`  in navigation extras to instruct the router to activate the view after navigation. Defaults to `true` if not specified.
  - The router does not navigate the current view anymore. To navigate the current view, specify the current view as the navigation target in navigation extras.

  ### The following snippets illustrate how a migration could look like:
  
  **Navigate existing view(s)**
  ```ts
  // Before migration
  this.workbenchClientRouter.navigate({entity: 'person'}, {activateIfPresent: true});
  
  // After migration
  this.workbenchClientRouter.navigate({entity: 'person'});
  this.workbenchClientRouter.navigate({entity: 'person'}, {target: 'auto'}); // this is equivalent to the above statement
  ```
  
  **Open view in new view tab**
  ```ts
  // Before migration
  this.workbenchClientRouter.navigate({entity: 'person'}, {activateIfPresent: false});
  
  // After migration
  this.workbenchClientRouter.navigate({entity: 'person'}, {target: 'blank'});
  ```
  
  **Replace existing view**
  ```ts
  // Before migration
  this.workbenchClientRouter.navigate({entity: 'person'}, {target: 'self', selfViewId: 'view.1'});
  
  // After migration
  this.workbenchClientRouter.navigate({entity: 'person'}, {target: 'view.1'});
  ```
  
  **Prevent view activation after navigation (NEW)**
  ```ts
  this.workbenchClientRouter.navigate({entity: 'person'}, {target: 'blank', activate: false});
  ```



# [1.0.0-beta.16](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.15...workbench-client-1.0.0-beta.16) (2022-12-21)


### Features

* **workbench-client/popup:** enable popup opener to locate popup via CSS class ([73a4ee0](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/73a4ee02cc8a6010956766f1e114a7791346031e)), closes [#358](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/358)

### Dependencies

* **workbench-client:** update `@scion/microfrontend-platform` to version `1.0.0-rc.12` ([1f674fa](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/1f674fa5b727003efdd99d845a401a0326290fb6))


### BREAKING CHANGES


* **workbench-client:** Updating `@scion/microfrontend-platform` to version `1.0.0-rc.12` introduced a breaking change.

  More information on how to migrate can be found in the [changelog](https://github.com/SchweizerischeBundesbahnen/scion-microfrontend-platform/blob/master/docs/site/changelog/changelog.md) of the SCION Microfrontend Platform.

# [1.0.0-beta.15](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.14...workbench-client-1.0.0-beta.15) (2022-12-07)


### Bug Fixes

* **workbench-client:** do not focus nested microfrontend in a popup ([9293464](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/9293464762b2d1a1b123fda33af6224c7672d732))


### Dependencies

* **workbench-client:** update `@scion/microfrontend-platform` to version `1.0.0-rc.11` ([34fec1d](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/34fec1dd61499cfbed15af8dfa3a69c2a647044c))


### Features

* **workbench-client:** enable Observables of `WorkbenchView` to emit in the correct context ([ec0d808](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/ec0d8088fbb2dae9b03624835f9f238c0b4f7053))


### BREAKING CHANGES

* **workbench-client:** Updating `@scion/microfrontend-platform` to version `1.0.0-rc.11` introduced a breaking change.

  More information on how to migrate can be found in the [changelog](https://github.com/SchweizerischeBundesbahnen/scion-microfrontend-platform/blob/master/docs/site/changelog/changelog.md) of the SCION Microfrontend Platform.
  
  **For Angular applications, we strongly recommend replacing zone-specific decorators for `MessageClient` and `IntentClient` with an `ObservableDecorator`. Otherwise, you may experience performance degradation due to frequent change detection cycles.**
  
  To migrate:
  - Remove decorators for `MessageClient` and `IntentClient`, including their registration in the bean manager (e.g., `NgZoneMessageClientDecorator` and `NgZoneIntentClientDecorator`).
  - Provide a `NgZoneObservableDecorator` and register it in the bean manager before starting the platform. Note to register it as a bean, not as a decorator.
  
  ##### Example of an `ObservableDecorator` for Angular Applications
  ```ts
  export class NgZoneObservableDecorator implements ObservableDecorator {
  
    constructor(private zone: NgZone) {
    }
  
    public decorate$<T>(source$: Observable<T>): Observable<T> {
      return new Observable<T>(observer => {
        const insideAngular = NgZone.isInAngularZone();
        const subscription = source$
          .pipe(
            subscribeInside(fn => this.zone.runOutsideAngular(fn)),
            observeInside(fn => insideAngular ? this.zone.run(fn) : this.zone.runOutsideAngular(fn)),
          )
          .subscribe(observer);
        return () => subscription.unsubscribe();
      });
    }
  }
  ```
  
  ##### Example of Registering an `ObservableDecorator` in Angular Applications
  ```ts
  const zone: NgZone = ...;
  
  // Register decorator
  Beans.register(ObservableDecorator, {useValue: new NgZoneObservableDecorator(zone)});
  // Connect to the host
  zone.runOutsideAngular(() => WorkbenchClient.connect(...));
  ```



# [1.0.0-beta.14](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.13...workbench-client-1.0.0-beta.14) (2022-11-09)


### Features

* **workbench-client/router:** support named parameters in title/heading of view capability ([98f4bbd](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/98f4bbd9396480aa18d1e4fb8f339c707d48043c))



# [1.0.0-beta.13](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.12...workbench-client-1.0.0-beta.13) (2022-10-11)


### Features

* **workbench-client/popup:** add 'referrer' to popup handle to provide information about the calling context ([920d831](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/920d83192a56ef0d4e0f2dac3ceb6e4ac9d17c12))



# [1.0.0-beta.12](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.11...workbench-client-1.0.0-beta.12) (2022-10-07)


### Features

* **workbench/popup:** allow positioning of a popup relative to its contextual view or the page viewport ([484d9bd](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/484d9bd60114e7313dcce53b5641477a017da6b0)), closes [#342](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/342)
* **workbench/router:** allow setting CSS classes on a view via router and route data definition ([3d46204](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/3d4620490f2ed1e19191bf0bc2ea8d0779b03d93))



# [1.0.0-beta.11](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.10...workbench-client-1.0.0-beta.11) (2022-09-14)


### Documentation

* **workbench-client:** change example to new parameter declaration API ([e83bd74](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/e83bd744abd0c9f37dd5ec3a88aeaa6f9fa98593))
 
* **workbench-client:** fix TypeDoc links ([bd4bcd7](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/bd4bcd749969065799ae42f71e7383f2f65d73c7))



# [1.0.0-beta.10](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.9...workbench-client-1.0.0-beta.10) (2022-05-20)


### Dependencies

* **workbench-client:** migrate to the framework-agnostic package `@scion/toolkit` ([38368e9](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/38368e93fffb7ecf3bcf0338f6f43ee2a760de9a))


### BREAKING CHANGES

* **workbench-client:** Migrating to the framework-agnostic package `@scion/toolkit` introduced a breaking change.

  Previously, framework-agnostic and Angular-specific tools were published in the same NPM package `@scion/toolkit`, which often led to confusion and prevented framework-agnostic tools from having a release cycle independent of the Angular project. Therefore, Angular-specific tools have been moved to the NPM package `@scion/components`. Framework-agnostic tools continue to be released under `@scion/toolkit`, but now starting with version `1.0.0` instead of pre-release versions.

  To migrate:
  - Install the NPM package `@scion/toolkit` in version `1.0.0` using the following command: `npm install @scion/toolkit@latest --save`. Note that the toolkit was previously released as pre-releases of version `13.0.0` or older.
  - If you are using Angular components from the toolkit in your project, for example the `<sci-viewport>` component, please follow the migration instructions of the [SCION Toolkit Changelog](https://github.com/SchweizerischeBundesbahnen/scion-toolkit/blob/master/docs/site/changelog-components/changelog.md#migration-of-angular-specific-components-and-directives). Components of the toolkit have been moved to the NPM package `@scion/components`.



# [1.0.0-beta.9](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.8...workbench-client-1.0.0-beta.9) (2022-05-02)


### Bug Fixes

* **workbench/view:** discard parameter if set to `undefined` ([b3b6a14](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/b3b6a1465c277f139bb7f2676deadab5970d5dd7)), closes [#325](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/325)
* **workbench/view:** preserve position and size of inactive views ([c0f869b](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/c0f869bf25b34c9ca249f1bca91f2c974c81a75f))


### Dependencies

* **workbench-client:** migrate @scion/workbench-client to RxJS 7.5 ([e666841](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/e666841593fafbf276cd5cb1e18c8dc3317b8929)), closes [#298](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/298)


### BREAKING CHANGES

* **workbench-client:** Migrating `@scion/workbench-client` to RxJS 7.5 introduced a breaking change.

  To migrate:
  - migrate your application to RxJS 7.5; for detailed migration instructions, refer to https://rxjs.dev/6-to-7-change-summary;
  - update @scion/toolkit to version 13; for detailed migration instructions, refer to https://github.com/SchweizerischeBundesbahnen/scion-toolkit/blob/master/CHANGELOG.md;


# [1.0.0-beta.8](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.7...workbench-client-1.0.0-beta.8) (2022-02-11)


### Code Refactoring

* **workbench/popup:** open popups from within an interceptor ([a11fd9d](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/a11fd9dc96cd7265f3372ecff0723584dea7b7fd)), closes [#276](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/276)
* **workbench/view:** open views from within an interceptor ([137b8d0](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/137b8d073e5d0a9dc183cbed7451ceba852fc1e5))


### Features

* **workbench:** allow controlling which view params to persist in the URL ([dcb5ee1](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/dcb5ee163ebb05b2881725e9291d36b5e2c49f07)), closes [#278](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/278)
* **workbench:** migrate to @scion/microfrontend-platform v1.0.0-beta.20 ([24dfec2](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/24dfec2251b85a1a380ee2299b26cb4452883097)), closes [SchweizerischeBundesbahnen/scion-microfrontend-platform/#96](https://github.com/SchweizerischeBundesbahnen/scion-microfrontend-platform/issues/96)


### BREAKING CHANGES

* **workbench:** Supporting `@scion/microfrontend-platform v1.0.0-beta.20` introduced a breaking change in the configuration of the host application and the host/client communication protocol.

  SCION Microfrontend Platform consolidated the API for configuring the platform, eliminating the different ways to configure the platform. Consequently, SCION Workbench could also simplify its API for enabling microfrontend support.

  Related issue of the SCION Microfrontend Platform: [SchweizerischeBundesbahnen/scion-microfrontend-platform/#96](https://github.com/SchweizerischeBundesbahnen/scion-microfrontend-platform/issues/96)

  #### Client App Migration
  - the micro application must now pass its identity (symbolic name) directly as the first argument, rather than via the options object;
  - the options object passed to `WorkbenchClient.connect` has been renamed from ` MicroApplicationConfig` to `ConnectOptions` and messaging options are now top-level options;
  - the bean `MicroApplicationConfig` has been removed; you can now obtain the application's symbolic name as following: `Beans.get<string>(APP_IDENTITY)`;

  For further instructions on how to migrate the client, refer to https://github.com/SchweizerischeBundesbahnen/scion-microfrontend-platform/blob/master/docs/site/changelog/changelog.md#client-app-migration

* **workbench/popup:** Opening popups from within an interceptor introduced a breaking change in the host/client communication protocol.

  The communication protocol between host and client HAS CHANGED for opening a popup. You need to update host and affected clients to the new version simultaneously. The API has not changed; the breaking change applies only to the version of @scion/workbench and @scion/workbench-client. To migrate, upgrade to @scion/workbench@12.0.0-beta.2 and @scion/workbench-client@1.0.0-beta.8, respectively.

* **workbench/view:** Opening views from within an interceptor introduced a breaking change in the host/client communication protocol.

  The communication protocol between host and client HAS CHANGED for opening a view. You need to update host and affected clients to the new version simultaneously. The API has not changed; the breaking change applies only to the version of @scion/workbench and @scion/workbench-client. To migrate, upgrade to @scion/workbench@12.0.0-beta.2 and @scion/workbench-client@1.0.0-beta.8, respectively.



# [1.0.0-beta.7](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.6...workbench-client-1.0.0-beta.7) (2021-07-09)


### chore

* compile with TypeScript strict checks enabled ([2f26260](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/2f26260b0f6e93eda8a6a6c71f102c0e60960e5f)), closes [#246](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/246)



# [1.0.0-beta.6](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.5...workbench-client-1.0.0-beta.6) (2021-04-13)


### Features

* **workbench/popup:** allow the host app to provide popup capabilities ([a4e74b1](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/a4e74b1430c8cc3dc8fbc9c8de90f6f1d738dab6)), closes [#270](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/270)


### BREAKING CHANGES

* **workbench/popup:** Adding support for opening a popup of the host app from within a microfrontend introduced a breaking change in the host/client
  communication protocol.

  The communication protocol between host and client HAS CHANGED for opening a popup. You need to update host and clients to the new version simultaneously. The API has not changed; the breaking change applies only to the version of `@scion/workbench` and `@scion/workbench-client`. To migrate, upgrade to `@scion/workbench@11.0.0-beta.7` and `@scion/workbench-client@1.0.0-beta.6`, respectively.



# [1.0.0-beta.5](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.4...workbench-client-1.0.0-beta.5) (2021-02-12)


### Bug Fixes

* **workbench-client/router:** provide microfrontends with the most recent view capability ([0b8f140](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/0b8f140fcc87f5aa2b3672a0e939db9b2c91d993))


### Code Refactoring

* **workbench/popup:** configure contextual reference(s) via context object ([0591e7a](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/0591e7a1e0c7080888b4a697ee70995dcb9cbbfc))


### BREAKING CHANGES

* **workbench/popup:** Changed popup config for passing contextual reference(s)

  To migrate: Set a popup's view reference via `PopupConfig#context#viewId` instead of `PopupConfig#viewRef`.



# [1.0.0-beta.4](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.3...workbench-client-1.0.0-beta.4) (2021-02-10)


### Features

* support for merging parameters in self navigation ([a984ace](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/a984ace36cdb66e34b25f1f62fc73bb71b36308e)), closes [#259](https://github.com/SchweizerischeBundesbahnen/scion-workbench/issues/259)



# [1.0.0-beta.3](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.2...workbench-client-1.0.0-beta.3) (2021-02-03)


### Bug Fixes

* **workbench-client/message-box:** provide the messagebox capability under the type `messagebox` instead of `message-box` ([ad15ba1](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/ad15ba1497ccac391eaa4c5ea11f83506510736e))
* **workbench-client/routing:** allow view navigation without specifying navigation extras ([4ade8a9](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/4ade8a985b0dc8e9e86e72900a25b82f897a4810))


### Features

* **workbench/microfrontend:** upgrade to @scion/microfrontend-platform@1.0.0-beta.11 ([11c2f20](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/11c2f20d00d8a73f0fa32ec738bf4378971c5648))



# [1.0.0-beta.2](https://github.com/SchweizerischeBundesbahnen/scion-workbench/compare/workbench-client-1.0.0-beta.1...workbench-client-1.0.0-beta.2) (2021-01-25)


### Bug Fixes

* **workbench:** start microfrontend platform outside the Angular zone ([296f6b0](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/296f6b037a42c697c85c4b8974e4ce8884bf18ca))


### Code Refactoring

* **workbench-client/message-box:** consolidate message box API to be consistent with the popup API ([4a386c3](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/4a386c3147b6c3c663ff86f636a883fcd9e896af))
* **workbench-client/notification:** consolidate notification API to be consistent with the message box and popup API ([162a70d](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/162a70d1fc6d7c8c2badd646d88a04befb4a1417))


### Features

* **workbench-client/message-box:** allow messages to be displayed from microfrontends ([30aef07](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/30aef07bf6cf9db5f267afd4560aedae79bd1ebe))
* **workbench-client/notification:** allow notifications to be displayed from microfrontends ([4757ac3](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/4757ac3fb050692e1b4b6b56ec0691431cae98d8))
* **workbench-client/popup:** allow providing a microfrontend for display in a workbench popup ([bc23e65](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/bc23e65e835ba48bd71a762823b2cab0621a588f))
* **workbench/popup:** allow to open a popup from a screen coordinate and bind it to the lifecycle of a view ([864d75c](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/864d75c98172b49aa80ffd5b8ab4981107a60ef0))


### BREAKING CHANGES

* **workbench-client/notification:** The refactoring of the notification introduced a breaking change as properties were renamed:

    - To display a notification, pass a `NotificationConfig` instead of a `Notification` object. The `Notification` object is now used exclusively as the handle for injection into the notification component. It has the following new methods: `setTitle`, `setSeverity`, `setDuration`, `setCssClass`.
    - If passing data to the notification component, set it via `componentInput` config property instead of the `input` property.
* **workbench-client/message-box:** The refactoring of the message box introduced a breaking change as properties were renamed:

    - To display a message box, pass a `MessageBoxConfig` instead of a `MessageBox` object. The `MessageBox` object is now used exclusively as the handle for injection into the message box component. It has the following new methods: `setTitle`, `setSeverity`, `setActions`, `setCssClass`.
    - If passing data to the message box component, set it via `componentInput` config property instead of the `input` property.
* **workbench/popup:** consolidated the config for opening a popup in preparation for the microfrontend popup integration

    To migrate:
    - Rename the `position` property to `align`. This property is used for aligning the popup relative to its anchor.
    - Remove the closing strategy `onLayoutChange` as binding a popup to a Workbench view is now supported. This strategy existed only as a workaround to close popups when switching between views.
    - Pass the preferred popup overlay size as `PopupSize` object literal instead of separate top-level config properties, as follows:
        - `PopupConfig.width` -> `PopupConfig.size.width`
        - `PopupConfig.height`-> `PopupConfig.size.height`
        - `PopupConfig.minWidth` -> `PopupConfig.size.minWidth`
        - `PopupConfig.maxWidth` -> `PopupConfig.size.maxWidth`
        - `PopupConfig.minHeight` -> `PopupConfig.size.minHeight`
        - `PopupConfig.maxHeight`-> `PopupConfig.size.maxHeight`



# 1.0.0-beta.1 (2020-12-22)


### Features

* **workbench-client:** add project skeleton for @scion/workbench-client ([59895f4](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/59895f43e9371c214b9690edeec233ac6a72ee65))
* **workbench-client:** provide core workbench API to microfrontends ([55fabc3](https://github.com/SchweizerischeBundesbahnen/scion-workbench/commit/55fabc37867b4891fb58dd73647c2acb1135d49a))


### BREAKING CHANGES

* **workbench-client:** Workbench Microfrontend support introduced the following breaking changes:

    - The workbench component is no longer positioned absolutely but in the normal document flow. To migrate, add the workbench component to your CSS layout and make sure it fills the remaining space vertically and horizontally.
    - Renamed the workbench config from `WorkbenchConfig` to `WorkbenchModuleConfig`.
    - Removed the e2e-testing related CSS classes `e2e-active` and `e2e-dirty`; to migrate, replace them with `active` and `dirty`.
    - Renamed flag to set popup closing strategy from `onGridLayoutChange` to `onLayoutChange`





[menu-home]: /README.md
[menu-projects-overview]: /docs/site/projects-overview.md
[menu-changelog]: /docs/site/changelog.md
[menu-contributing]: /CONTRIBUTING.md
[menu-sponsoring]: /docs/site/sponsoring.md
