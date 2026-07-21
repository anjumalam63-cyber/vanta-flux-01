# Sneaker model

The site ships with a procedurally-built sneaker (see
`components/3d/sneaker-model.tsx`) so it renders with zero external assets.

To use a real, detailed model instead:

1. Export or source a rigged/segmented sneaker as `.glb`, with mesh names
   that include `upper`, `sole`, and `accent` (case-insensitive substring
   match) so colorway swaps apply to the right surfaces. This matches the
   same naming convention used in the earlier Three.js sneaker configurator
   work.
2. Save it here as `sneaker.glb` (i.e. `public/models/sneaker.glb`).
3. In the section files under `components/sections/`, swap the import:

   ```diff
   - import { SneakerModel } from '@/components/3d/sneaker-model'
   + import { GLTFSneaker as SneakerModel } from '@/components/3d/sneaker-model'
   ```

4. Wrap usages in `<Suspense fallback={null}>` if you haven't already — the
   `SneakerScene` component already provides this internally, so no change
   is needed there.
5. Uncomment `useGLTF.preload('/models/sneaker.glb')` at the bottom of
   `sneaker-model.tsx` to warm the cache on first paint.

The explode-view and 360° viewer will work unchanged, since both operate on
whatever is passed as the scene's child.
