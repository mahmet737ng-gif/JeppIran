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
 const get=id=>{if(!els.has(id))els.set(id,{textContent:'',disabled:false,removeAttribute(){},setAttribute(){}});return els.get(id)};
 const ctx={window:win,UNIFIED_EFB_ORIGIN:origin,IS_UNIFIED_EFB_EMBED:true,URLSearchParams,Date,
  document:{getElementById:get},$:s=>get(s.replace(/^#/,'').trim()),activePositionSource:'unified',lastPosition:null,embeddedAirportContext:null,applyEmbeddedAirportContext(){ctx.appliedAirport=ctx.embeddedAirportContext},
  clearPositionUi(message){ctx.lastPosition=null;get('simStatus').textContent=message},setPositionStatus(){},
  updatePositionUi(p,source){ctx.lastPosition=p;ctx.activePositionSource=source},
  setTimeout(fn,ms){const id=++seq;timeouts.set(id,{fn,ms});return id},clearTimeout:id=>timeouts.delete(id)};
 vm.createContext(ctx);
 vm.runInContext(['trustedUnifiedEfbParent','readUnifiedEfbPosition','readUnifiedEfbAirport','clearUnifiedEfbPosition','startUnifiedEfbPosition'].map(productionFunction).join('\n'),ctx);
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
 const css=read('web/unified-efb-embed-r7.css');
 assert.match(css,/jp-unified-efb-embed.*\.airport-pane/);
 assert.match(css,/jp-airport-picker-open.*\.airport-pane/);
 assert.match(css,/jp-unified-efb-embed #chartsView\.chart-open #fullscreenBtn/);
 const html=read('web/index.html'),sw=read('web/service-worker.js');
 for(const name of ['app.js','chart-margin-tree.js','unified-efb-embed-r7.css']){
   const q=html.match(new RegExp('\\./'+name.replace('.','\\.')+'\\?v=[^"\\s]+'))?.[0];
   assert.ok(q&&sw.includes(q),name+' cached with exact same revision');
 }
});

test('Classic EFB ignores standalone carousel preferences and the embedded simulator controls are hidden',()=>{
 const html=read('web/index.html'),css=read('web/unified-efb-embed-r7.css');
 const body=html.slice(html.indexOf('<script id="charts-layout-preference-classic-default-r3">'),html.indexOf('</script>',html.indexOf('<script id="charts-layout-preference-classic-default-r3">'))).replace(/^<script[^>]+>/,'');
 function setting(embed){
  let stored='carousel',writes=0,assigned=0;
  const inputs=[{value:'classic',checked:false},{value:'carousel',checked:false}],handlers={};
  const ctx={document:{documentElement:{classList:{contains:()=>embed}},querySelector:()=>null,querySelectorAll:()=>inputs,
    addEventListener:(name,fn)=>handlers[name]=fn,baseURI:'https://example.invalid/'},
    localStorage:{getItem:()=>stored,setItem:(key,v)=>{writes++;stored=v}},window:{location:{assign(){assigned++}}},URL};
  vm.createContext(ctx);vm.runInContext(body,ctx);handlers.DOMContentLoaded();
  return {inputs,handlers,writes:()=>writes,stored:()=>stored,assigned:()=>assigned};
 }
 const embedded=setting(true);
 assert.equal(embedded.inputs[0].checked,true);assert.equal(embedded.inputs[1].checked,false);
 embedded.handlers.change({target:{name:'chartsLayoutMode',value:'carousel'}});
 assert.equal(embedded.writes(),0);assert.equal(embedded.stored(),'carousel');assert.ok(embedded.inputs[0].checked);
 embedded.handlers.click({target:{closest:()=>({})}});assert.equal(embedded.assigned(),0);
 const standalone=setting(false);assert.ok(standalone.inputs[1].checked);
 standalone.handlers.change({target:{name:'chartsLayoutMode',value:'classic'}});
 assert.equal(standalone.writes(),1);assert.equal(standalone.stored(),'classic');
 assert.match(css,/jp-unified-efb-embed \[data-route="simulator"\]/);
 assert.match(css,/jp-unified-efb-embed #chartLayoutSettings label:has\(input\[value="carousel"\]\)/);
 assert.match(productionFunction('renderRoute'),/IS_UNIFIED_EFB_EMBED&&name==="simulator"\)name="home"/);
 assert.match(productionFunction("selectChart"),/if\(IS_UNIFIED_EFB_EMBED\)\{\s*const info=.*?\n\s*if\(!document.body.classList.contains\("viewer-fullscreen"\)\)void enterViewerFullscreen\(\)/);
 assert.match(productionFunction("showPublishedExperimentalGeorefNotice"),/jpUnifiedGeorefDetail/);
 assert.match(productionFunction("refreshUnifiedChartStatus"),/actualCurrency=status\.state/);
 assert.match(productionFunction("refreshUnifiedChartStatus"),/status\.detailMarkup/);
});
test('only two-finger gestures outside an active chart are forwarded to trusted Unified parent',()=>{
 const handlers={},posted=[];let chart=false;
 const parent={location:{origin,pathname:'/b737-classic-simulator/panel-mosaic-lab/cockpit/'},
  postMessage:(msg,target)=>posted.push({msg,target})};
 const window={parent,location:{origin,search:'?unifiedEfb=1'},addEventListener:(name,fn)=>handlers[name]=fn};
 const ctx={window,IS_UNIFIED_EFB_EMBED:true,UNIFIED_EFB_ORIGIN:origin,URLSearchParams,
   document:{querySelector:()=>chart?{}:null,addEventListener:(name,fn,opts)=>{assert.equal(opts.passive,false);assert.equal(opts.capture,true);handlers[name]=fn}}};
 vm.createContext(ctx);vm.runInContext(productionFunction('trustedUnifiedEfbParent')+'\n'+productionFunction('startUnifiedEfbPinchBridge'),ctx);
 ctx.startUnifiedEfbPinchBridge();
 const t=(id,x,y)=>({identifier:id,clientX:x,clientY:y,screenX:x*2,screenY:y*2});
 function fire(type,touches){const event={type,touches,cancelable:true,preventDefault(){this.prevented=true},stopPropagation(){this.stopped=true}};handlers[type](event);return event;}
 assert.ok(!fire('touchstart',[t(1,10,20)]).prevented);assert.equal(posted.length,0);
 assert.ok(fire('touchstart',[t(1,10,20),t(2,30,20)]).prevented);
 assert.ok(fire('touchmove',[t(2,50,20),t(1,10,20)]).prevented);
 assert.equal(posted[0].msg.kind,'pinch-start');assert.equal(posted[0].msg.distance,20);assert.equal(posted[1].msg.screenDistance,80);
 assert.equal(posted[0].msg.type,'B737_EFB_PINCH_V1');assert.equal(posted[0].target,origin);
 fire('touchend',[t(1,10,20)]);assert.equal(posted[2].msg.kind,'pinch-end');
 chart=true;assert.ok(!fire('touchstart',[t(1,10,20),t(2,60,20)]).prevented);assert.ok(!fire('touchmove',[t(1,10,20),t(2,80,20)]).prevented);assert.equal(posted.length,3);
 chart=false;fire('touchstart',[t(1,10,20),t(2,30,20)]);chart=true;
 assert.ok(!fire('touchmove',[t(1,10,20),t(2,30,20)]).prevented);assert.equal(posted[4].msg.kind,'pinch-end');
 parent.location.pathname='/OtherProject/';chart=false;fire('touchstart',[t(1,10,20),t(2,30,20)]);assert.equal(posted.length,5);
});

test('current expected terminal cycle is schedule only: actual older source or invalid date cannot become current',()=>{
 const functions=['terminalDisplayCycle','terminalDisplayVersion','shortTerminalCycleRange','terminalRevisionWindow','parseUtcCycleDate','utcCycleDate','expectedTerminalCycleStatus','expectedTerminalCycleText','expectedTerminalCycleMarkup','expectedTerminalCycleCompactMarkup','terminalValidityIndicator'];
 class Clock extends Date{static now(){return Date.UTC(2026,11,24)}}
 const actual={version:'V2621',cycle:'2621',source:'Iran2621.pdf',source_sha256:'a'.repeat(64),display_cycle:'2623',display_effective_from:'2026-11-05',display_effective_to:'2026-11-19'};
 const ctx={Date:Clock,Intl,manifest:actual,VERSION:'V2621',profileEsc:String};
 vm.createContext(ctx);vm.runInContext(functions.map(productionFunction).join('\n'),ctx);
 let st=ctx.expectedTerminalCycleStatus(actual,Date.UTC(2026,11,18));assert.equal(st.active,true);assert.equal(st.installed,'2621');assert.equal(st.sourceMatches,false);
 assert.equal(ctx.expectedTerminalCycleStatus(actual,Date.UTC(2026,11,17,23,59)).active,false);
 assert.equal(ctx.expectedTerminalCycleStatus(actual,Date.UTC(2027,0,1)).active,false);
 assert.equal(ctx.terminalValidityIndicator().state,'expired');
 assert.match(ctx.terminalValidityIndicator().markup,/Expected 2626.*18–31 Dec 2026.*Installed PDF V2621.*display V2623.*not verified/);
 assert.match(ctx.terminalValidityIndicator().profileMarkup,/title="Expected 2626.*18–31 Dec 2026.*Installed PDF V2621.*display V2623.*not verified"[^>]*>Expected 2626 • source V2621<\/small>/);
 assert.match(ctx.terminalValidityIndicator().detailMarkup,/Expected 2626.*18–31 Dec 2026.*Installed PDF V2621.*display V2623.*not verified/);
 // Changing just the display cycle/dates is not a data publication.
 ctx.manifest={...actual,display_cycle:'2626',display_effective_from:'2026-12-18',display_effective_to:'2026-12-31'};
 assert.equal(ctx.terminalValidityIndicator().state,'expired');
 ctx.manifest={...actual,version:'V2626',cycle:'2626',display_cycle:'2626',display_effective_from:'invalid',display_effective_to:'2026-12-31'};
 assert.equal(ctx.expectedTerminalCycleStatus(ctx.manifest).sourceMatches,false);assert.equal(ctx.terminalValidityIndicator().state,'unknown');
 ctx.manifest={version:'V2626',cycle:'2626',display_effective_from:'2026-12-18',display_effective_to:'2026-12-31'};
 assert.equal(ctx.terminalValidityIndicator().state,'unknown',"Dates alone cannot establish source availability");
});
test('new embed stylesheet has unique path and exact cache fetch instead of stale query-insensitive snapshot',()=>{
 const html=read('web/index.html'),sw=read('web/service-worker.js');
 assert.match(html,/unified-efb-embed-r7\.css\?v=terminal-schedule-r7/);
 assert.match(sw,/unified-efb-embed-r7\.css\?v=terminal-schedule-r7/);
 const block=sw.slice(sw.indexOf('if(url.pathname.endsWith("/unified-efb-embed-r7.css")||'),sw.indexOf('// New NOTAM UI'));
 assert.match(block,/fetch\(event\.request,\{cache:"no-store"\}\)/);
 assert.match(block,/cache\.match\(event\.request\)/);
 assert.doesNotMatch(block,/ignoreSearch|localFallback|caches\.delete/);
 assert.ok(fs.existsSync(path.join(root,'web/unified-efb-embed.css')),"old stylesheet remains available for previous client");
});

test('embedded schedule uses official 2026 dates, independent of installed files, never claims unverified 2027',()=>{
 const fns=['parseUtcCycleDate','shortTerminalCycleRange','scheduledTerminalCycle','embeddedTerminalScheduleMarkup'];
 const ctx={Date,Intl,profileEsc:String};
 vm.createContext(ctx);vm.runInContext(fns.map(productionFunction).join('\n'),ctx);
 const at=x=>ctx.scheduledTerminalCycle(Date.parse(x));
 assert.equal(at('2026-01-02T00:00:00Z').cycle,'2601');
 assert.equal(at('2026-11-05T23:59:59Z').cycle,'2622');
 assert.equal(at('2026-11-06T00:00:00Z').cycle,'2623');
 assert.equal(at('2026-12-18T00:00:00Z').cycle,'2626');
 assert.equal(at('2026-12-31T23:59:59Z').cycle,'2626');
 assert.equal(at('2027-01-01T00:00:00Z'),null);
 const markup=ctx.embeddedTerminalScheduleMarkup(Date.parse('2026-12-24T00:00:00Z'));
 assert.match(markup,/JEPPESEN SCHEDULE.*2626 · Dec18–Dec31 2026/);
 assert.match(markup,/Source info/);assert.doesNotMatch(markup,/UPDATE OVERDUE|VALID FROM|Installed PDF/);
 assert.match(ctx.embeddedTerminalScheduleMarkup(Date.parse('2027-01-01')),/Schedule unconfirmed/);
 assert.match(productionFunction('updateTerminalValidityDisplay'),/el\.dataset\.actualState=status\.state/);
 assert.match(productionFunction('showEmbeddedTerminalSourceInfo'),/Installed\/display cycle expired/);
 assert.match(productionFunction('refreshUnifiedChartStatus'),/Source info/);
 assert.doesNotMatch(productionFunction('refreshUnifiedChartStatus'),/SIM ONLY|SIM LIVE/);
 assert.match(markup,/SCHEDULE CURRENT/);
 assert.doesNotMatch(productionFunction('refreshUnifiedChartStatus'),/EXPIRED/);
});

test('airport context authenticates exact ready parent and ignores ordinary position, stale generation and extra fields',()=>{
 const f=bridgeContext();const a={type:'JEPPIRAN_SIM_AIRPORT',version:1,icao:'OIMM',generation:0};f.ctx.startUnifiedEfbPosition();
 f.listeners.message(f.event(a));assert.equal(f.ctx.appliedAirport,undefined);
 f.listeners.message(f.event(valid));f.listeners.message(f.event(a,{source:{}}));assert.equal(f.ctx.appliedAirport,undefined);
 for(const bad of [{...a,icao:'oimm'},{...a,generation:-1},{...a,generation:1.2},{...a,extra:1}]){
  f.listeners.message(f.event(bad));assert.equal(f.ctx.appliedAirport,undefined);
 }
 f.listeners.message(f.event(a));assert.equal(f.ctx.appliedAirport.icao,'OIMM');
 f.listeners.message(f.event({...a,icao:'OIII'}));assert.equal(f.ctx.appliedAirport.icao,'OIMM');
 f.listeners.message(f.event({...a,icao:'OIII',generation:1}));assert.equal(f.ctx.appliedAirport.icao,'OIII');
 f.listeners.message(f.event(a));assert.equal(f.ctx.appliedAirport.icao,'OIII');
});
test('auto airport selection waits for authentic chart index, never creates a fake default or overwrites manual/current chart',()=>{
 const calls=[],els=new Map(),get=s=>{if(!els.has(s))els.set(s,{innerHTML:'',classList:{contains:()=>false,add(){}}});return els.get(s);};
 const ctx={IS_UNIFIED_EFB_EMBED:true,charts:[],embeddedAirportContext:{icao:'OIMM',generation:0},
  embeddedAirportAppliedGeneration:null,embeddedAirportManual:false,selectedChart:null,selectedAirport:'',
  embeddedAirportListPending:false,displayAirportCode:c=>c.airport,selectAirport:(icao,opt)=>calls.push([icao,opt.fromUnified]),
  document:{querySelector:()=>null},$:get,showEmbeddedInitialAirportList(){}};
 vm.createContext(ctx);vm.runInContext(productionFunction('applyEmbeddedAirportContext'),ctx);ctx.applyEmbeddedAirportContext();assert.equal(calls.length,0);
 ctx.charts=[{airport:'OIMM'},{airport:'OIII'}];ctx.applyEmbeddedAirportContext();assert.deepEqual(calls,[['OIMM',true]]);
 ctx.applyEmbeddedAirportContext();assert.equal(calls.length,1);ctx.embeddedAirportContext={icao:'OIII',generation:1};ctx.selectedChart={page:1};ctx.applyEmbeddedAirportContext();assert.equal(calls.length,1);
 ctx.selectedChart=null;ctx.embeddedAirportManual=true;ctx.applyEmbeddedAirportContext();assert.equal(calls.length,1);
 ctx.embeddedAirportManual=false;ctx.applyEmbeddedAirportContext();assert.equal(calls.length,2);
 ctx.embeddedAirportContext={icao:'ZZZZ',generation:2};ctx.applyEmbeddedAirportContext();assert.equal(calls.length,2);assert.match(get('#airportProfile').innerHTML,/ZZZZ.*No charts/);
});

test('both Home and new airport profiles use calendar immediately, actual stale source still available only as source detail',()=>{
 const manifest={version:'V2621',cycle:'2621',display_cycle:'2623',display_effective_from:'2026-11-05',display_effective_to:'2026-11-19'};
 class Clock extends Date{static now(){return Date.parse('2026-12-25T12:00:00Z')}}
 const functions=['terminalDisplayCycle','shortTerminalCycleRange','terminalRevisionWindow','parseUtcCycleDate','utcCycleDate','expectedTerminalCycleStatus','expectedTerminalCycleText','expectedTerminalCycleMarkup','expectedTerminalCycleCompactMarkup','terminalValidityIndicator','scheduledTerminalCycle','embeddedTerminalScheduleMarkup','showEmbeddedTerminalSourceInfo','refreshUnifiedChartStatus','updateTerminalValidityDisplay'];
 for(const embedded of [true,false]){
  const els=new Map(),get=id=>{if(!els.has(id))els.set(id,{innerHTML:'',textContent:'',dataset:{position:'SIM LIVE'}});return els.get(id)};
  let detail;
  const ctx={manifest,Date:Clock,Intl,profileEsc:String,IS_UNIFIED_EFB_EMBED:embedded,document:{getElementById:get},$:s=>get(s.replace(/^#/,'')),dialog:(title,msg)=>detail={title,msg}};
  vm.createContext(ctx);vm.runInContext(functions.map(productionFunction).join('\n'),ctx);ctx.updateTerminalValidityDisplay();
  for(const id of ['homeTerminalValidity','profileTerminalValidity']){
   const el=get(id);assert.equal(el.dataset.state,'schedule');assert.equal(el.dataset.actualState,'expired');
   assert.match(el.innerHTML,/JEPPESEN SCHEDULE.*2626 · Dec18–Dec31 2026.*SCHEDULE CURRENT/);
   assert.match(el.innerHTML,/Source info/);assert.doesNotMatch(el.innerHTML,/UPDATE OVERDUE|VALID FROM|Installed PDF|SIM ONLY|SIM LIVE/);
  }
  assert.equal(get('homeCycle').textContent,'2626');ctx.showEmbeddedTerminalSourceInfo();
  assert.match(detail.msg,/Installed PDF V2621.*display V2623/);assert.match(detail.msg,/cycle expired/);
  assert.match(detail.msg,/Scheduled chart package is not verified/);assert.match(detail.msg,/NOT FOR ACTUAL NAVIGATION/);
  if(embedded){assert.equal(get('jpUnifiedChartStatusSummary').textContent,'Source info');assert.match(get('jpUnifiedChartValidity').innerHTML,/UPDATE OVERDUE/);}
 }
 assert.match(productionFunction('renderAirportProfile'),/id="profileTerminalValidity"[^\n]*data-state="'\+\(scheduledTerminalCycle\(\)\?/);
 assert.match(productionFunction('renderAirportProfile'),/aria-live="polite">'\+embeddedTerminalScheduleMarkup\(\)/);
 assert.doesNotMatch(productionFunction('renderAirportProfile'),/terminalValidityIndicator\(\)\.profileMarkup/);
 const html=read('web/index.html');assert.match(html,/SCHEDULE CYCLE <b id="homeCycle">—/);
 assert.match(html,/id="jpUnifiedChartStatusSummary"[^>]*>Source info/);
 assert.match(read('web/unified-efb-embed-r7.css'),/#positionStatusBtn,\s*html\.jp-unified-efb-embed #viewerPositionBadge\{display:none!important\}/);
});
