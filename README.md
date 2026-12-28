# MapGyver Extension SDK

Use **Use this template** on GitHub or clone this repository to start a MapGyver extension. The example adds **Solid Color Starter** under **Medias → Generators**. Edit **Tint** under **Media Parameters** to see a change in the rendered output.

1. Change the package ID, settings type ID, name and version in [extension.ts](extension.ts). Use an ID you control and keep it stable once you publish.
2. Set `archive_name` in both jobs in [the extension workflow](.github/workflows/extension.yml). GitHub Actions tests and packages branch pushes and pull requests. Download the `extension-release` artifact and extract its `.golden-extension` file.
3. In MapGyver, open **Manage Extensions → Install from File** and select the archive. Create your generator from the Medias menu.
4. Push a tag that matches the version in `extension.ts`, for example `git tag v0.1.0` followed by `git push origin v0.1.0`. The workflow publishes a GitHub release with one compatible `.golden-extension` asset. Authors can rerun it from **Actions → Build and release the extension** with the existing tag.

The tag push is sufficient to publish. Pull requests and branch pushes only run the package check and upload a test artifact.

Users can install stable releases from public repositories with **Manage Extensions → Install from Git URL**. Tags with a SemVer prerelease suffix generate GitHub prereleases.

## SDK and existing extension repositories

[host-sdk](host-sdk/REFERENCE.md) contains the export from [MapGyver 2 beta 20](https://github.com/Golden-Geek/MapGyver2/releases/tag/1.0.0b20) on Windows x64, including its JSON descriptor, TypeScript declarations, examples and Rust/WASM guest files. It targets the public contracts of the installed app. Golden Core maintains the [SDK types](https://github.com/Golden-Geek/GoldenCore/tree/main/packages/golden-sdk) and [authoring tool](https://github.com/Golden-Geek/GoldenCore/tree/main/packages/golden-extension-tool).

Media source 2.23 supports authored Golden parent rows in spatial scenes. Declare `rowDepth` on the authored collection and set `geometry.spatial.nodeHierarchy` to `true` so transforms and the 3D outliner share one hierarchy. [Spatial source authoring](https://github.com/Golden-Geek/MapGyver2/blob/main/docs/reference/media-source-contract.md#editing-an-assembly)

Maintainers update the default branch with a verified host export for every MapGyver release. Review contract, export, and tooling changes alongside the corresponding MapGyver work. [SDK update procedure](https://github.com/Golden-Geek/MapGyver2/blob/main/docs/reference/extension-sdk/README.md#keep-the-standalone-sdk-current)

Existing extension repositories can call this repository's `package.yml` for packaging checks and `release.yml` for publishing. Copy the caller workflow and replace each local `uses:` with `Golden-Geek/MapGyverExtensionSDK/.github/workflows/<file>@<sdk-commit>`, using a commit SHA from this repository. That single pin selects both the workflow and the host export it validates against. Release jobs need `contents: write`. Packaging checks only need `contents: read`.

To keep the reference and declarations in an existing checkout, add this repository as a submodule and pin it to the same SDK commit.

```sh
git submodule add https://github.com/Golden-Geek/MapGyverExtensionSDK.git sdk
git -C sdk checkout --detach <sdk-commit>
```

Include `sdk/host-sdk/contracts.d.ts` in your TypeScript project. Use `sdk/host-sdk/sdk.json` with the Golden CLI. GitHub reads workflow entry points from the owning repository, so put the caller workflow in your extension's `.github/workflows/`.

## Author locally

Use Node 26.5.0, npm 11.17.0, and Rust 1.97.0 with the platform's native compiler. From the starter root, prepare Golden's public author tooling once.

```sh
git clone https://github.com/Golden-Geek/GoldenCore.git .golden-author
git -C .golden-author checkout --detach d9742439cfe3bd7d15ae4593e9407988784f3f4e
rustup toolchain install 1.97.0 --profile minimal
npm ci --prefix .golden-author
cargo +1.97.0 build --locked --release --manifest-path .golden-author/Cargo.toml -p golden_extensions -p golden_extension_test --bin golden_extension_archive --bin golden_extension_test
```

Point the CLI at those binaries. On PowerShell, use:

```powershell
$env:GOLDEN_EXTENSION_ARCHIVE = (Resolve-Path .golden-author/target/release/golden_extension_archive.exe).Path
$env:GOLDEN_EXTENSION_TEST = (Resolve-Path .golden-author/target/release/golden_extension_test.exe).Path
```

On Bash, use:

```bash
export GOLDEN_EXTENSION_ARCHIVE="$PWD/.golden-author/target/release/golden_extension_archive"
export GOLDEN_EXTENSION_TEST="$PWD/.golden-author/target/release/golden_extension_test"
```

The remaining commands are the same in both shells.

```sh
node .golden-author/packages/golden-extension-tool/cli.mjs test . --host host-sdk/sdk.json
node .golden-author/packages/golden-extension-tool/cli.mjs pack . --host host-sdk/sdk.json --out SolidColor-0.1.0.golden-extension
node .golden-author/packages/golden-extension-tool/cli.mjs validate SolidColor-0.1.0.golden-extension --host host-sdk/sdk.json
```

Edit [tests/cases.json](tests/cases.json) to exercise your render handler. For GPU rendering, editors and scene extensions, see the [MapGyver media extension guide](https://github.com/Golden-Geek/MapGyver2/blob/main/docs/reference/media-extensions.md).
