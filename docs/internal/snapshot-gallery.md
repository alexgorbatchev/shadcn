---
created_on: 2026-10-24 07:59
last_modified: 2026-11-17 12:22
status: current
---

# Snapshot gallery

The gallery shows all PNG baselines under `src/components/stories/**/__screenshots__/` on one page. Component headers show source paths relative to the Git root; when no matching component filename exists, the header shows the story path. Each thumbnail includes its snapshot filename and opens the original PNG in a new tab.

Run `just run` to start Storybook and the `snapshots` devhost service. The gallery's bare host label is `shadcn-snapshots`, served at `https://shadcn-snapshots.localhost` by default; devhost's machine configuration supplies the domain for both services.

To start only the gallery (pass `--local` to keep local routing on a machine enrolled in remote previews):

```sh
just snapshots
```

Choose a component in the searchable Component dropdown by typing its name or repository-relative path, then selecting a suggestion with the pointer or arrow keys and Enter. Clear the selection with Show all components to restore every component. The separate snapshot text filter matches theme, density, viewport, or any other part of the snapshot filename, and combines with the selected component. Clearing either filter preserves the other. The responsive grid virtualizes rows so only nearby thumbnails are mounted. The default content preview trims outer pixels matching the image’s top-left background pixel, with an eight-pixel margin. Switch Preview to Full frame to inspect original whitespace and alignment. Both modes preserve aspect ratio and fit inside a compact frame; open the original to inspect details at native resolution.

The Bun gallery watches the source tree and refreshes its catalog when snapshots change. The gallery displays saved baselines, not fresh captures, actual/diff failure attachments, or pass/fail results. Run `just test-visual` separately to compare current rendering against those baselines.

The gallery lives under `scripts/snapshot-gallery/` and does not enter the published component package. `just build-gallery` builds it into `.tmp/snapshot-gallery/`. The production build lazy-loads the gallery component so Bun can emit smaller JavaScript chunks. The chunk-size budget test keeps each chunk within 500 kB.

The browser checks run with package verification. Run development and production checks together with `bun test scripts/__tests__/snapshotGallery.test.ts scripts/__tests__/snapshotGalleryBuild.test.ts`. Production checks build into a disposable directory, enforce the chunk-size budget against emitted JavaScript, and exercise chunk loading, virtual scrolling, keyboard filtering, preview modes, and original PNG access through a local static server. The build runs in a separate process with `NODE_ENV=production` so development-server tests retain their own environment.
