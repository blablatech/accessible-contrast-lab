'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(__dirname+'/index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const ctx=vm.createContext({});vm.runInContext(script.slice(0,script.indexOf('// UI START')),ctx);
const run=expr=>JSON.parse(JSON.stringify(vm.runInContext(expr,ctx)));

assert.equal(run('contrast([0,0,0],[255,255,255])'),21);
assert.equal(run('contrast([255,255,255],[255,255,255])'),1);
assert.deepEqual(run('parseHex("#AaBbCc")'),[170,187,204]);
assert.throws(()=>run('parseHex("#abcd")'));
assert.ok(run('contrast(parseHex("#777777"),parseHex("#FFFFFF"))')<4.5);
assert.ok(run('contrast(suggestForeground(parseHex("#777777"),parseHex("#FFFFFF"),4.5),parseHex("#FFFFFF"))')>=4.5);
assert.equal(run('suggestForeground([100,100,100],[119,119,119],7)'),null);
assert.deepEqual(run('suggestForeground([0,0,0],[255,255,255],7)'),[0,0,0]);

assert.deepEqual(run('parseHex("#aBc")'),[170,187,204]);
assert.deepEqual(run('parseHex("fff")'),[255,255,255]);
assert.equal(run('contrast(parseHex("#000"),parseHex("#fff"))'),21);
assert.throws(()=>run('parseHex("#aabbccdd")'));
assert.throws(()=>run('parseHex("#xyZ")'));
console.log('All tests passed.');
