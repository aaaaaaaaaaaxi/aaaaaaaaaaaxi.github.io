# Zhang Xu avatar renderer

`lam-renderer-0.0.8.js` is a local ES module bundle of the MIT-licensed
`gaussian-splat-renderer-for-lam@0.0.8` and its dependencies, built using
esbuild (`--bundle --minify --format=esm`). The model archive is supplied
by the project author and is fetched only after the visitor clicks Load.

The integration follows OpenAvatarChat-WebUI's LAM renderer adapter:
https://github.com/HumanAIGC-Engineering/OpenAvatarChat-WebUI

Renderer: https://www.npmjs.com/package/gaussian-splat-renderer-for-lam

See LAM-LICENSE.txt and THREE-LICENSE.txt. The renderer package includes its own bundled dependencies.

The entry point is ../../zhang-xu-viewer.js. This preview uses the archive's
idle animation and browser WebGL 2; it does not call a speech/chat backend.
