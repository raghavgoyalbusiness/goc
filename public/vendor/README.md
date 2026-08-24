# Vendored

`three.module.min.js` — three.js r169, MIT licensed, copied from
`https://unpkg.com/three@0.169.0/build/three.module.min.js`.

Vendored rather than installed so the project has no `npm install` step and
no runtime CDN dependency. It is loaded by a dynamic `import()` in
`public/js/scenes.js`, which only runs at 768px and wider, with motion
allowed and WebGL available — so it is never on the critical path.
