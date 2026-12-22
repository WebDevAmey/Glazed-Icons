// dist/angular.js is in Angular's partial-compilation format. This test does what the Angular CLI
// does with a library: runs the Angular linker over it (and over a small app written in the same
// format), then server-renders the app with @angular/platform-server.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { load, checkMarkup } from './helpers.mjs';

// Angular's own packages ship partially compiled as well; outside the CLI they need the JIT
// compiler. Our files are still linked ahead of time (asserted below).
const jit = await load('@angular/compiler');
const mods = jit && await load('@babel/core', '@angular/compiler-cli/linker/babel', '@angular/core', '@angular/platform-server', '@angular/platform-browser');
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'dist');

const APP = `import * as i0 from '@angular/core';
import { RocketIcon, TrashIcon, GlazeIconComponent, GlazeCustomIconComponent } from './angular.js';
import { defineIcon } from './tile.js';
export class App {
  logo = defineIcon('acme', '<svg viewBox="0 0 24 24"><path d="M2 2h20v20z"/></svg>', { hue: 'teal' });
  static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "22.3.3", ngImport: i0, type: App, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
  static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "22.3.3", type: App, isStandalone: true, selector: "app-root", ngImport: i0,
    template: '<p id="a"><glaze-rocket-icon [size]="40" hue="pink" radius="round" title="Launch" class="brand" /></p><p id="b"><glaze-trash-icon /></p><p id="c"><glaze-icon-ng name="rocket" [size]="40" hue="pink" radius="round" title="Launch" /></p><p id="d"><glaze-custom-icon-ng [icon]="logo" [size]="40" [cssVars]="true" /></p>',
    isInline: true, dependencies: [{ kind: "component", type: RocketIcon, selector: "glaze-rocket-icon", inputs: ["name", "size", "hue", "radius", "title"] }, { kind: "component", type: TrashIcon, selector: "glaze-trash-icon" }, { kind: "component", type: GlazeCustomIconComponent, selector: "glaze-custom-icon-ng", inputs: ["icon", "size", "cssVars"] }, { kind: "component", type: GlazeIconComponent, selector: "glaze-icon-ng", inputs: ["name", "size", "hue", "radius", "title"] }] }); }
}
`;

test('angular: linked RocketIcon server-renders the glaze() tile', { skip: !mods && 'angular not installed' }, async () => {
  const [babel, linker, core, { renderApplication, provideServerRendering }, { bootstrapApplication }] = mods;
  const plugin = (linker.default ?? linker).createEs2015LinkerPlugin
    ? linker.createEs2015LinkerPlugin({ linkerJitMode: false })
    : (linker.default ?? linker);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'glaze-ng-'));
  const link = (code, file) => {
    const out = babel.transformSync(code, { filename: file, plugins: [plugin], babelrc: false, configFile: false, compact: false }).code;
    assert.doesNotMatch(out, /ɵɵngDeclare/, `${path.basename(file)} fully linked`);
    return out
      .replace(/from ['"](@angular\/[^'"]+)['"]/g, (_, s) => `from '${import.meta.resolve(s)}'`)
      .replace(/from ['"]\.\/(tile|data)\.js['"]/g, (_, f) => `from '${pathToFileURL(path.join(dist, `${f}.js`))}'`);
  };
  fs.writeFileSync(path.join(dir, 'angular.js'), link(fs.readFileSync(path.join(dist, 'angular.js'), 'utf8'), path.join(dist, 'angular.js')));
  fs.writeFileSync(path.join(dir, 'app.js'), link(APP, path.join(dir, 'app.js')));
  const { App } = await import(pathToFileURL(path.join(dir, 'app.js')));
  const html = await renderApplication(
    (context) => bootstrapApplication(App, { providers: [provideServerRendering(), core.provideZonelessChangeDetection()] }, context),
    { document: '<html><body><app-root></app-root></body></html>' },
  );
  const inside = (id) => html.match(new RegExp(`<p id="${id}">([\\s\\S]*?)</p>`))[1];
  checkMarkup(inside('a'));
  assert.match(inside('a'), /class="brand"/);
  checkMarkup(inside('c'));
  assert.match(inside('d'), /glz-acme-[\s\S]*--glaze-from[\s\S]*M2 2h20v20z/);
  assert.match(inside('b'), /aria-hidden="true"/);
  assert.match(inside('b'), /width: 32px/);
});
