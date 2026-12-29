# mapgyver extension contracts

Host build `1.0.0-beta.21` and SDK ABI 1.

See `sdk.json` for platform, execution classes, permissions and limits.

Use `contracts.d.ts` with `@golden/sdk`. The data-only samples in `examples.json` fit their schemas.

Some schemas require live authority or larger payloads than these examples provide.

## `golden.video.compute@1`

Owner `golden.video`, minor 2 and status `available`.

    Prepare a checked persistent WGSL compute program for Golden Video. Programs can declare resolution to use the host's output extent, and bindings to project authored controls, a texture reference, and editor pointer input into GPU resources.

## `golden.video.triangles@1`

Owner `golden.video`, minor 2 and status `available`.

    Prepare a bounded WGSL geometry producer with depth-tested triangle views. A program declares capacity, stride, vertices per instance, parameters and compute texture inputs. The host supplies each output extent and declared raster image inputs. An optional fullscreen resolve samples one earlier raster target and retains the view's image inputs.

## `mapgyver.media.prepared-color@1`

Owner `mapgyver`, minor 0 and status `available`.

    Transform a generator's straight linear RGBA before compositing. Each component is between zero and one.

## `mapgyver.media.render-canvas@2`

Owner `mapgyver`, minor 0 and status `available`.

    Prepare ordered feathered marks. Input starts with width and height in pixels, followed by f64 records defined in the media source's canvasInput. Output records have nine f64 values center x, center y, horizontal radius, vertical radius, hardness, red, green, blue, alpha. Coordinates are normalized and colors are straight linear RGBA.

## `mapgyver.media.render-color@1`

Owner `mapgyver`, minor 0 and status `available`.

    Prepare one uniform straight linear RGBA color from named authored Color and Float controls.

## `mapgyver.media.source@1`

Owner `mapgyver`, minor 19 and status `available`.

    Add a media source with typed settings under Media Parameters and a prepared render binding. A canvas-marks source declares its ordered collection paths and parameter record in canvasInput. A gpu-field uses the package's host-sized Golden Video program and its declared shader inputs. A triangles source binds named channels and typed parameter paths to a Golden Video triangle program through geometry. Declare geometry.spatial to bind object and camera parameters to the 3D Editor. An optional timeline names package-owned cue, layer and clip authored types plus the tracks collection on each clip.

## `mapgyver.media.source@2`

Owner `mapgyver`, minor 23 and status `available`.

    Declare named media views, a review view, scoped transform references, numeric output columns, raster image References, typed animation tracks and scoped tools for reviewed proposals. The bind operation creates a reviewed bidirectional Golden parameter binding. Check for the generation field to use route-bound desktop generation.

## `mapgyver.scene.sprites@1`

Owner `mapgyver.scene`, minor 2 and status `available`.

    Draw a package's streamed 3D sprites with the shared camera, particle shading and scene editor.

## Rust Wasm guest kit

Copy `wasm_guest_Cargo.toml` as `Cargo.toml` and keep `wasm_guest.rs` beside it. Add `guest.rs` with `mod wasm_guest;`, implement a function from the selected module's `Input` to `Output`, and export it with `golden_wasm_guest!(crate::wasm_guest::MODULE, your_function);`. Build for `wasm32-unknown-unknown` in release mode. Declare the resulting file with `execution: 'wasm'` and `wasm: 'path/to/guest.wasm'` in the contribution.

Packed arrays use the schema's numeric element type in little-endian order, with no count header. Structured endpoints exchange canonical UTF-8 JSON.

- `mapgyver.media.render-canvas@2` uses `wasm_guest::feature_mapgyver_dmedia_drender_hcanvas_v2`.
