'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict'),test=require('node:test');
const root=path.resolve(__dirname,'..'),source=fs.readFileSync(path.join(root,'web/app.js'),'utf8');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const origin='https://mahmet737ng-gif.github.io';
function productionFunction(name){
 const i=source.indexOf('function '+name+'(');assert.ok(i>=0,name);
 const start=source.slice(i-6,i)==='async '?i-6:i;
 return source.slice(start,source.indexOf('\n}',i)+2);
}
function bridgeContext(opts={}){
 const listeners={},timeouts=new Map(),posts=[],els=new Map();let seq=0;
 const parent={location:{origin,path:'/b737-classic-simulator/panel-mosaic-lab/cockpit/',pathname:'/b737-classic-simulator/panel-mosaic-lab/cockpit/'},
  postMessage:(msg,target)=>posts.push({msg,target})};
 const win={parent,location:{origin,search:'?unifiedEfb=1'},addEventListener:(k,fn)=>listeners[k]=fn};
 Object.assign(win,opts);
 const get=id=>{if(!els.has(id))els.set(id,{textContent:'',disabled:false,removeAttribute(){}});return els.get(id)};
 const ctx={window:win,UNIFIED_EFB_ORIGIN:origin,IS_UNIFIED_EFB_EMBED:true,URLSearchParams,Date,
  document:{getElementById:get},$:s=>get(s.replace(/^#/,'').trim()),activePositionSource:'unified',lastPosition:null,
  clearPositionUi(message){ctx.lastPosition=null;get('simStatus').textContent=message},setPositionStatus(){},
  updatePositionUi(p,source){ctx.lastPosition=p;ctx.activePositionSource=source},
  setTimeout(fn,ms){const id=++seq;timeouts.set(id,{fn,ms});return id},clearTimeout:id=>timeouts.delete(id)};
 vm.createContext(ctx);
 vm.runInContext(['trustedUnifiedEfbParent','readUnifiedEfbPosition','clearUnifiedEfbPosition','startUnifiedEfbPosition'].map(productionFunction).join('\n'),ctx);
 return {ctx,win,parent,posts,els,timeouts,listeners,event:(data,extra={})=>({source:parent,origin,data,...extra})};
}
const valid={type:'JEPPIRAN_SIM_POSITION',version:1,valid:true,position:{lat:35.689,lon:51.314,headingDeg:289,trackDeg:292}};
test('linked ownship requires explicit framed Unified path, trusted source, version and bounded numeric coordinates',()=>{
 const f=bridgeContext(),parse=(data,extra)=>f.ctx.readUnifiedEfbPosition(f.event(data,extra));
 assert.ok(f.ctx.trustedUnifiedEfbParent(f.win));
 let p=parse(valid);assert.equal(p.position.lat,valid.position.lat);assert.equal(p.position.heading,289);assert.equal(p.position.track,292);
 for(const key of ['alt','groundspeed','dme','accuracy'])assert.equal(p.position[key],null,key+' not synthesized');
 const bad=[
  {[Symbol.for('private')]:true,type:'UNRELATED',version:1,valid:true,position:valid.position},
  {...valid,version:2},{...valid,valid:1},{...valid,position:{...valid.position,lat:91}},
  {...valid,position:{...valid.position,lon:-181}},{...valid,position:{...valid.position,lat:'35'}},
  {...valid,position:{...valid.position,headingDeg:360}},{...valid,position:{...valid.position,trackDeg:-1}},
  {...valid,position:{...valid.position,lat:NaN}},{...valid,position:{...valid.position,alt:12345}},
  {...valid,extra:'identity'}
 ];
 for(const packet of bad)assert.equal(parse(packet),null);
 assert.equal(parse(valid,{origin:'https://other.invalid'}),null);
 assert.equal(parse(valid,{source:{}}),null);
 assert.equal(parse({...valid,position:{lat:35,lon:51,headingDeg:null,trackDeg:292}}).position.heading,null);
 assert.equal(parse({type:valid.type,version:1,valid:false}).valid,false);
 f.parent.location.pathname='/OtherProject/';assert.equal(parse(valid),null);
 f.parent.location.pathname='/b737-classic-simulator/panel-mosaic-lab/cockpit/index.html';
 f.win.location.search='';assert.equal(parse(valid),null);
 f.win.location.search='?unifiedEfb=1';f.win.parent=f.win;assert.equal(parse(valid),null);
});
test('ready handshake, invalid and stale position clear ownship; no storage or real GPS fallback',()=>{
 const f=bridgeContext();f.ctx.startUnifiedEfbPosition();assert.equal(f.posts.length,1);
 assert.equal(f.posts[0].target,origin);assert.deepEqual(JSON.parse(JSON.stringify(f.posts[0].msg)),{type:'JEPPIRAN_SIM_POSITION_READY',version:1});
 assert.ok(f.els.get('useGpsBtn').disabled&&f.els.get('connectFsxBtn').disabled);
 f.listeners.message(f.event(valid,{origin:'https://other.invalid'}));assert.equal(f.ctx.lastPosition,null);
 f.listeners.message(f.event(valid));assert.equal(f.ctx.lastPosition.lat,35.689);assert.equal(f.ctx.lastPosition.track,292);
 const due=[...f.timeouts.values()].find(x=>x.ms===5000);assert.ok(due);due.fn();assert.equal(f.ctx.lastPosition,null);
 f.listeners.message(f.event(valid));assert.ok(f.ctx.lastPosition);
 f.listeners.message(f.event({type:valid.type,version:1,valid:false}));assert.equal(f.ctx.lastPosition,null);
 const untrusted=bridgeContext();untrusted.parent.location.pathname='/Unrelated/';untrusted.ctx.startUnifiedEfbPosition();assert.equal(untrusted.posts.length,0);assert.equal(untrusted.ctx.lastPosition,null);
 for(const name of ['startDeviceGps','connectSimulatorBridge','setBridgeTarget','ensureLocalFsxSession','connectFsxRelay','disconnectPosition'])
  assert.match(productionFunction(name),/IS_UNIFIED_EFB_EMBED.*return/,name);
});
test('embedded UI changes do not replace the chart, marker or native standalone fullscreen paths',async()=>{
 const classes=new Set(),classList={add:x=>classes.add(x),remove:x=>classes.delete(x),contains:x=>classes.has(x)};
 let native=0,refit=0;
 const ctx={IS_UNIFIED_EFB_EMBED:true,IS_PREVIEW_CLASSIC_EMBED:false,document:{body:{classList},documentElement:{requestFullscreen(){native++}},fullscreenElement:{},exitFullscreen(){native++}},
  scheduleFullscreenRefit(){refit++},setFullscreenChartDrawer(){}};
 vm.createContext(ctx);vm.runInContext(productionFunction('enterViewerFullscreen')+'\n'+productionFunction('exitViewerFullscreen'),ctx);
 await ctx.enterViewerFullscreen();assert.ok(classes.has('viewer-fullscreen'));await ctx.exitViewerFullscreen(true);assert.ok(!classes.has('viewer-fullscreen'));
 assert.equal(native,0);assert.equal(refit,2);
 assert.match(productionFunction('ensureAircraftFollowControl'),/IS_UNIFIED_EFB_EMBED.*remove\(\);return/);
 assert.match(productionFunction('updateAircraftMarker'),/marker\.innerHTML=aircraftMarkerMarkup\(\)/);
 const tree=read('web/chart-margin-tree.js');
 assert.match(tree,/open=!unifiedEmbed/);assert.match(tree,/jeppiran-chart-selected.*open=false/);
 const css=read('web/unified-efb-embed.css');
 assert.match(css,/jp-unified-efb-embed.*\.airport-pane/);
 assert.match(css,/jp-airport-picker-open.*\.airport-pane/);
 assert.match(css,/jp-unified-efb-embed #chartsView\.chart-open #fullscreenBtn/);
 const html=read('web/index.html'),sw=read('web/service-worker.js');
 for(const name of ['app.js','chart-margin-tree.js','unified-efb-embed.css']){
   const q=html.match(new RegExp('\\./'+name.replace('.','\\.')+'\\?v=[^"\\s]+'))?.[0];
   assert.ok(q&&sw.includes(q),name+' cached with exact same revision');
 }
});
