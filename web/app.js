const RAW_ROOT="./data/";
// V2621 APPROACH display titles are UI-only: never mutate c.name, chart keys,
// georef chartKey, stable bookmark IDs, simulator bridges or PDF page indices.
// Source-audited V2621 ground plates must display correctly on FIRST render,
// even when offline or other optional metadata requests are delayed or unavailable.
// Original c.name, chart IDs, bookmark keys, PDFs and georeferencing are unchanged.
const REVIEWED_V2621_GROUND_TITLES=Object.freeze({
  "382": {
    "icao": "OIIE",
    "chart_number": "20-9B",
    "category": "Airport",
    "original_name": "51-08.5 51-08.6 51-08.7 51-08.8 51-08.9 51-09 51-09.1 51-09.2 51-09.3 51-09.4 51-09.5 51-09.6",
    "name": "AIRCRAFT PARKING CHART (APRON 1 / PASSENGER APRON)"
  },
  "383": {
    "icao": "OIIE",
    "chart_number": "20-9C",
    "category": "Airport",
    "original_name": "51-09.9 51-10 51-10.1 51-10.2 51-10.3 51-10.4 51-10.5 51-10.6 51-10.7 51-10.8 51-10.9 51-11 51-11.1 51-11.2 51-11.3",
    "name": "AIRCRAFT PARKING CHART (APRON 2 CARGO / APRON 3 SALAM)"
  },
  "985": {
    "icao": "ORBI",
    "chart_number": "10-9B",
    "category": "Airport",
    "original_name": "AIRPORT CHART",
    "name": "NOSE-IN PARKING PROCEDURES (AGNIS / PAPA)"
  },
  "1003": {
    "icao": "ORER",
    "chart_number": "10-9B",
    "category": "Airport",
    "original_name": "AIRPORT CHART",
    "name": "PUSHBACK / ENGINE RUN PROCEDURES"
  },
  "1004": {
    "icao": "ORER",
    "chart_number": "10-9C",
    "category": "Airport",
    "original_name": "AIRPORT CHART",
    "name": "LOW VISIBILITY TAXI ROUTES"
  },
  "1028": {
    "icao": "ORSJ",
    "chart_number": "10-9A",
    "category": "Airport",
    "original_name": "AIRPORT CHART",
    "name": "AIRCRAFT PARKING CHART (APRON 1 / CARGO APRON)"
  },
  "1051": {
    "icao": "OOMS",
    "chart_number": "10-9B",
    "category": "Airport",
    "original_name": "AIRPORT CHART",
    "name": "AIRPORT GROUND CHART (APRONS & STANDS)"
  },
  "1131": {
    "icao": "LTAC",
    "chart_number": "10-9E",
    "category": "Airport",
    "original_name": "AIRPORT CHART",
    "name": "LOW VISIBILITY PROCEDURES"
  },
  "1132": {
    "icao": "LTAC",
    "chart_number": "10-9F",
    "category": "Airport",
    "original_name": "AIRPORT CHART",
    "name": "LOW VISIBILITY PROCEDURES (CONT.)"
  },
  "1435": {
    "icao": "OMDB",
    "chart_number": "10-9L",
    "category": "Airport",
    "original_name": "AIRPORT CHART",
    "name": "VISUAL DOCKING GUIDANCE SYSTEMS (VDGS)"
  },
  "1436": {
    "icao": "OMDB",
    "chart_number": "10-9M",
    "category": "Airport",
    "original_name": "AIRPORT CHART",
    "name": "VISUAL DOCKING GUIDANCE SYSTEMS (VDGS) (CONT.)"
  }
});
// AIRPORT V2621 owner-approved corrections. Logical airport/plate labels are
// resolved separately from immutable source PDF identities and chart geo keys.
const AUDITED_AIRPORT_DISPLAY_V2621=Object.freeze({
  "94": {
    "source_icao": "OIBK",
    "display_icao": "OIBK",
    "chart_number": "10-4",
    "original_name": "KISH INTL 21 NOV 25 10-4 .Eff.27.Nov. .NOISE.",
    "category": "Airport",
    "pdf_page": 10,
    "display_number": "10-4",
    "display_name": "NOISE ABATEMENT"
  },
  "408": {
    "source_icao": "OIII",
    "display_icao": "OIII",
    "chart_number": "10-1R",
    "original_name": "RADAR MINIMUM ALTITUDES",
    "category": "Airport",
    "pdf_page": 15,
    "display_number": "10-1R1",
    "display_name": "RADAR MINIMUM ALTITUDES"
  },
  "432": {
    "source_icao": "OIII",
    "display_icao": "OIII",
    "chart_number": "10-9A",
    "original_name": "HOT SPOTS",
    "category": "Airport",
    "pdf_page": 39,
    "display_number": "10-9B",
    "display_name": "HOT SPOTS"
  },
  "514": {
    "source_icao": "OIKK",
    "display_icao": "OIKM",
    "chart_number": "10-9",
    "original_name": "Airport Diagram Chart (ADC)",
    "category": "Airport",
    "pdf_page": 18,
    "display_number": "10-9",
    "display_name": "Airport Diagram Chart (ADC)"
  },
  "548": {
    "source_icao": "OIKK",
    "display_icao": "OIKY",
    "chart_number": "10-9",
    "original_name": "Airport Diagram Chart (ADC)",
    "category": "Airport",
    "pdf_page": 19,
    "display_number": "10-9",
    "display_name": "Airport Diagram Chart (ADC)"
  },
  "651": {
    "source_icao": "OING",
    "display_icao": "OINE",
    "chart_number": "10-9",
    "original_name": "Airport Diagram Chart (ADC)",
    "category": "Airport",
    "pdf_page": 2,
    "display_number": "10-9",
    "display_name": "Airport Diagram Chart (ADC)"
  },
  "808": {
    "source_icao": "OITT",
    "display_icao": "OITM",
    "chart_number": "10-9",
    "original_name": "Airport Diagram Chart (ADC)",
    "category": "Airport",
    "pdf_page": 2,
    "display_number": "10-9",
    "display_name": "Airport Diagram Chart (ADC)"
  },
  "896": {
    "source_icao": "OIZH",
    "display_icao": "OIZB",
    "chart_number": "10-9",
    "original_name": "Airport Diagram Chart (ADC)",
    "category": "Airport",
    "pdf_page": 1,
    "display_number": "10-9",
    "display_name": "Airport Diagram Chart (ADC)"
  },
  "1125": {
    "source_icao": "LTAC",
    "display_icao": "LTAC",
    "chart_number": "10-4",
    "original_name": "ESENBOGA INTL 26 SEP 25 10-4 .Eff.2.Oct. .NOISE.",
    "category": "Airport",
    "pdf_page": 56,
    "display_number": "10-4",
    "display_name": "NOISE ABATEMENT"
  },
  "1243": {
    "source_icao": "LTFM",
    "display_icao": "LTFM",
    "chart_number": "30-4",
    "original_name": "NOISE",
    "category": "Airport",
    "pdf_page": 82,
    "display_number": "30-4",
    "display_name": "NOISE ABATEMENT"
  }
});
function auditedAirportDisplay(c){
  if(manifest?.version!=="V2621"||!c)return null;
  const record=AUDITED_AIRPORT_DISPLAY_V2621[String(Number(c.page))];
  if(!record||c.airport!==record.source_icao ||
     c.category!==record.category || c.chart_number!==record.chart_number ||
     c.name!==record.original_name||Number(c.pdf_page)!==record.pdf_page)return null;
  const sourcePages=manifest.airports?.[record.source_icao]?.global_pages;
  if(!Array.isArray(sourcePages)||Number(sourcePages[record.pdf_page-1])!==Number(c.page)||
     !manifest.airports?.[record.display_icao])return null;
  return record;
}
function displayAirportCode(c){return auditedAirportDisplay(c)?.display_icao||c?.airport||""}
function displayChartNumber(c){return auditedAirportDisplay(c)?.display_number||c?.chart_number||""}
let chartDisplayNamesByPage=Object.create(null);
function displayChartName(c){
  const corrected=auditedAirportDisplay(c);
  if(corrected && corrected.display_name!==c.name)return corrected.display_name;
  const page=String(Number(c?.page));
  const review=REVIEWED_V2621_GROUND_TITLES[page];
  if(review && manifest?.version==="V2621" &&
     c?.airport===review.icao && c?.chart_number===review.chart_number &&
     c?.category===review.category && c?.name===review.original_name){
    return review.name;
  }
  return chartDisplayNamesByPage[page] || c?.name || ("Chart "+page);
}

/* === V2621 REVERSIBLE EXPERIMENTAL GEOREF LAYER (WEB ONLY) ===
 * Stable chart-georef.json remains unchanged; every experimental model is explicitly TEST ONLY.
 */
let experimentalGeorefPages=new Set();
// Separate from approved affine models: two OICI NOT TO SCALE route-centerline QA maps.
// Owner-deactivated NOT TO SCALE charts: never georeference OICI 207 or 209.
const OICI_DISABLED_GEOREF_PAGES=new Set([207,209]);
let oiciRouteQaPages=new Set();
let oiciRouteModule=null;
let experimentalEligibleGeoModels=new Map();
let experimentalOimmPreviousModels=new Map();
const EXPERIMENTAL_OIMM_ILS_PAGES=new Set([605,606,607]);
// Legacy site-wide "off" disabled every previously published experimental chart.
// Only an explicit per-chart choice is now allowed; old global off is ignored.
const EXP_GEO_PAGE_KEY="jeppiran-v2621-explicit-georef-chart-v1:";
function experimentalGeorefOn(page){
  if(!Number.isInteger(Number(page))||Number(page)<=0)return true;
  try{return localStorage.getItem(EXP_GEO_PAGE_KEY+Number(page))!=="off"}
  catch(_){return true}
}
// Reversible owner flight QA for OIGG KOBUB STARs. Source has a ~1 km
// independent graticule disagreement; this MUST remain visibly experimental.
// OIIE V2621 missing SID 376 / LOC 386 / ILS 388. Read-only, reversible
// source-PDF flight QA. Never overwrite existing chart-georef.json records.
async function loadOiiMissingSidIlsFlightQa(m){
  try{
    const response=await fetch("./data/oiie-missing-sid-ils-flightqa-v2621.json?v=oiie-376-386-388-r1",{cache:"no-store"});
    if(!response.ok)throw Error("OIIE new SID/ILS QA HTTP "+response.status);
    const data=await response.json();
    const expected=new Map([[376,"fc0a0285d01f39872f68bae9fddf39cb6703f8c8c1d1776125de2c188d873c9b"],
      [386,"17c4902191d2ee254d3c378ed23c75e973d1da66377d99b86c24742bfe81adeb"],
      [388,"4185dfa21c0adf26e52ac08439bf4507bf16fd7014d89ab8cea08d9b23d95e23"]]);
    if(data.version!==2||data.testOnly!==true||data.notForActualNavigation!==true||
       data.coordinateSystem!=="WGS84"||data.coordinateSpace!=="pdf_points"||
       data.origin!=="top_left"||data.source?.chartDataVersion!==m.version||
       data.source?.sha256!==m.source_sha256||data.source?.pageCount!==1654||
       !Array.isArray(data.charts)||data.charts.length!==3)
      throw Error("OIIE source AIRAC mismatch");
    const staged=[];
    for(const item of data.charts){
      const page=Number(item.page),c=charts.find(v=>v.airport==="OIIE"&&Number(v.page)===page);
      const key=c?[c.airport,c.category.toUpperCase(),c.chart_number,c.name.toUpperCase()].join("|"):"";
      const qa=item.validation;
      if(!expected.has(page)||staged.some(z=>z[0]===page)||georefByPage.has(page)||
         item.airport!=="OIIE"||item.sourceFingerprint!==expected.get(page)||
         item.chartKey!==key||qa?.qaTestOnly!==true||qa?.notApprovedForNavigation!==true||
         qa?.originalPdfSha256!==m.source_sha256||
         qa?.method!==(page===376?"two_navaid_source_grid_flight_qa":"crossplate_ika_grid_flight_qa")||
         !Array.isArray(qa?.sourceControlPoints)||qa.sourceControlPoints.length<4||
         !Number.isFinite(Math.max(...Object.values(qa?.independentCheckErrorsPdfPoints||{})))||
         Math.max(...Object.values(qa.independentCheckErrorsPdfPoints))>1.5||
         (page===376&&item.excludedBounds?.length!==0)||
         (page!==376&&item.excludedBounds?.length!==2))
        throw Error("OIIE flight QA metadata, source controls, NTS masking or protected map "+page);
      const model=makeGeoModel(item);
      if(!model)throw Error("OIIE invalid source-calibrated geometry "+page);
      staged.push([page,model]);
    }
    if(manifest!==m||staged.length!==3||staged.some(([page])=>georefByPage.has(page)))return;
    for(const [page,model] of staged){
      experimentalEligibleGeoModels.set(page,model);
      if(experimentalGeorefOn(page)){
        georefByPage.set(page,model);
        experimentalGeorefPages.add(page);
      }
    }
    showPublishedExperimentalGeorefNotice();
    if(selectedChart?.airport==="OIIE")updateAircraftMarker();
    console.info("OIIE SID 376, LOC 386, ILS 388 source-locked flight-QA overlay ready; not for actual navigation");
  }catch(e){console.warn("OIIE source-locked simulator references refused; all original models preserved:",e)}
}
async function loadOiggStarsFlightQa(m){
  try{
    const res=await fetch("./data/oigg-star-flightqa-v2621.json?v=oigg-local-r3",{cache:"no-store"});
    if(!res.ok)throw Error("OIGG KOBUB QA file HTTP "+res.status);
    const data=await res.json();
    if(data.version!==2||data.testOnly!==true||data.notForActualNavigation!==true||
       data.source?.chartDataVersion!==m.version||data.source?.sha256!==m.source_sha256||
       data.source?.pageCount!==1654||data.coordinateSpace!=="pdf_points"||
       data.origin!=="top_left"||!Array.isArray(data.charts)||data.charts.length!==2)
      throw Error("OIGG flight QA AIRAC/source mismatch");
    const approvedIdentities=new Map([[307,"a40a3de145df915dd71dcec063477726c6eb31adb0284b12e426f1c6794a81b9"],[308,"ceb66c6a644da4d000d9d23a4121c73be70542a54f0e3e0037537b716a921b81"]]);
    const staged=[];
    for(const item of data.charts){
      const page=Number(item.page),c=charts.find(x=>x.airport==="OIGG"&&Number(x.page)===page);
      const chartKey=c?[c.airport,c.category.toUpperCase(),c.chart_number,c.name.toUpperCase()].join("|"):"";
      if(!approvedIdentities.has(page)||staged.some(([n])=>n===page)||georefByPage.has(page)||
         item.airport!=="OIGG"||item.routeWarp?.type!=="oigg_source_control_local_residual"||item.sourceFingerprint!==approvedIdentities.get(page)||
         item.chartKey!==chartKey||item.validation?.method!=="three_source_controls_printed_grid_simulator_qa"||
         item.validation?.qaTestOnly!==true||item.validation?.notApprovedForNavigation!==true||
         Number(item.validation.independentPrintedGridMismatchMaxMetres)<250 ||
         Number(item.validation.independentPrintedGridMismatchMaxMetres)>650)
        throw Error("OIGG flight QA control, identity or immutable map check failed "+page);
      const model=makeGeoModel(item);
      if(!model)throw Error("OIGG D20/source-grid QA geometry failed "+page);
      staged.push([page,model]);
    }
    if(manifest!==m||staged.length!==2||staged.some(([n])=>georefByPage.has(n)))return;
    for(const [page,model] of staged){
      experimentalEligibleGeoModels.set(page,model);
      if(experimentalGeorefOn()){
        georefByPage.set(page,model);
        experimentalGeorefPages.add(page);
      }
    }
    showPublishedExperimentalGeorefNotice();
    if(selectedChart?.airport==="OIGG")updateAircraftMarker();
    console.warn("OIGG KOBUB STAR 307/308 R3 PDF-vector anchored local georeference; simulator-only; source-grid uncertainty remains");
  }catch(e){console.warn("OIGG STAR flight QA safely disabled; source maps unchanged",e)}
}
async function loadPublishedExperimentalGeorefs(m){
  experimentalGeorefPages=new Set();
  experimentalEligibleGeoModels=new Map();
  experimentalOimmPreviousModels=new Map();
  try{
    const r=await fetch("./data/georef-provisional-v2621.json?v=oimm-ils-prod-1",{cache:"no-store"});
    if(!r.ok)throw Error("Experimental dataset HTTP "+r.status);
    const d=await r.json();
    if(d.version!==2||d.coordinateSpace!=="pdf_points"||d.origin!=="top_left"||d.coordinateSystem!=="WGS84"||
       d.testOnly!==true||d.source?.sha256!==m.source_sha256||
       d.source?.chartDataVersion!==m.version||d.source?.pageCount!==1654)throw Error("Experiment source/cycle mismatch");
    const seen=new Set();
    for(const item of d.charts||[]){
      const page=Number(item.page);
      if(!Number.isInteger(page)||seen.has(page)||!item.validation?.qaTestOnly||!item.validation?.notApprovedForNavigation||
        [565,566,642].includes(page))continue;
      seen.add(page);
      const c=charts.find(x=>Number(x.page)===page);
      if(!c||c.airport!==item.airport||
         item.chartKey!==[c.airport,c.category.toUpperCase(),c.chart_number,c.name.toUpperCase()].join("|"))continue;
      // Never override an original georeference or a separate QA override.
      if(georefByPage.has(page)&&!EXPERIMENTAL_OIMM_ILS_PAGES.has(page))continue;
      const model=makeGeoModel(item);
      if(!model)continue;
      experimentalEligibleGeoModels.set(page,model);
      if(EXPERIMENTAL_OIMM_ILS_PAGES.has(page))experimentalOimmPreviousModels.set(page,georefByPage.get(page)||null);
      if(experimentalGeorefOn()){georefByPage.set(page,model);experimentalGeorefPages.add(page)}
    }
    console.info("JEPPIRAN experimental georefs:",experimentalGeorefPages.size,"enabled; web only; not approved for navigation.");
  }catch(error){console.warn("Experimental georeferences skipped; stable set preserved.",error)}
}
function togglePublishedExperimentalGeoref(){
  const page=Number(selectedChart?.page);
  const model=experimentalEligibleGeoModels.get(page);
  if(!Number.isInteger(page)||!model)return;
  // Never make one airport's chart button disable all other airport charts.
  const enabled=!experimentalGeorefOn(page);
  try{localStorage.setItem(EXP_GEO_PAGE_KEY+page,enabled?"on":"off")}catch(_){}
  if(enabled){
    if(EXPERIMENTAL_OIMM_ILS_PAGES.has(page)||!georefByPage.has(page)){
      georefByPage.set(page,model);
      experimentalGeorefPages.add(page);
    }
  }else if(georefByPage.get(page)===model){
    const prior=experimentalOimmPreviousModels.get(page);
    if(EXPERIMENTAL_OIMM_ILS_PAGES.has(page)&&prior)georefByPage.set(page,prior);
    else georefByPage.delete(page); // deliberate opt-out for this one QA layer only
    experimentalGeorefPages.delete(page);
  }
  showPublishedExperimentalGeorefNotice();
  updateAircraftMarker();
  refreshPositionStatus();
}
function showPublishedExperimentalGeorefNotice(){
  const stage=document.getElementById("pdfStage");
  if(!stage)return;
  document.getElementById("provisionalGeorefWarning")?.remove();
  const page=Number(selectedChart?.page);
  if(selectedChart?.airport==="OIII" && georefByPage.has(page))return;
  if(!experimentalEligibleGeoModels.has(page))return;
  const enabled=experimentalGeorefPages.has(page);
  const panel=document.createElement("div");
  panel.id="provisionalGeorefWarning";
  panel.style.cssText="position:absolute;top:7px;left:7px;z-index:40;background:#553210f2;color:#fff6db;border:2px solid #fcbf55;padding:7px 9px;max-width:calc(100% - 14px);border-radius:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;font:12px/1.4 Arial,sans-serif;box-shadow:0 2px 9px #0006";
  const msg=document.createElement("strong");
  msg.textContent=[376,386,388].includes(page)?
    (enabled?"⚠ OIIE SID/ILS · SOURCE GRID & NAVAID GEO QA · SIMULATOR ONLY · NOT FOR ACTUAL NAVIGATION":"OIIE SID/ILS SIMULATOR GEOREFERENCE DISABLED"):
    [307,308].includes(page)?
    (enabled?"⚠ OIGG KOBUB STAR · D20 / RST / KOBUB LOCAL GEOREF QA · SOURCE GRID STILL DISAGREES · SIMULATOR FLIGHT QA ONLY · NOT FOR NAVIGATION":"OIGG KOBUB STAR TEST GEOREFERENCE DISABLED"):
    (enabled?"⚠ GEOREFERENCE · INDEPENDENT AIP QA PENDING · NOT FOR NAVIGATION":"GEOREFERENCE LAYER DISABLED");
  panel.appendChild(msg);
  const btn=document.createElement("button");
  btn.type="button";btn.textContent=enabled?"Disable THIS chart test georef":"Enable THIS chart test georef";
  btn.style.cssText="background:#fbd28b;color:#422400;border:0;border-radius:6px;padding:5px 8px;cursor:pointer;font-weight:bold";
  btn.addEventListener("click",togglePublishedExperimentalGeoref);
  panel.appendChild(btn);
  if(IS_UNIFIED_EFB_EMBED){
    panel.style.cssText="display:flex;flex-direction:column;gap:8px";
    $("#jpUnifiedGeorefDetail")?.appendChild(panel);
    return;
  }
  stage.style.position="relative";stage.appendChild(panel);
}
// OTHH flight-QA simulator release: additive, source-fingerprinted, and never override base.
async function loadOthhFlightApprovedGeorefs(m){
  try{
    const r=await fetch("./data/othh-flight-qa-v2621.json?v=1",{cache:"no-store"});
    if(!r.ok)throw Error("OTHH flight QA dataset unavailable");
    const d=await r.json();
    if(d.version!==2||d.testOnly!==false||d.notForActualNavigation!==true||
       d.coordinateSpace!=="pdf_points"||d.origin!=="top_left"||
       d.coordinateSystem!=="WGS84"||d.source?.sha256!==m.source_sha256||
       d.source?.chartDataVersion!==m.version||d.source?.pageCount!==1654)
      throw Error("OTHH source/cycle validation failed");
    const expected=new Set([1536,1549]);
    if(!Array.isArray(d.charts)||d.charts.length!==2)throw Error("Unexpected OTHH chart count");
    const models=[];
    for(const item of d.charts){
      const page=Number(item.page);
      if(!expected.delete(page)||item.airport!=="OTHH"||
         !item.validation?.userReportedFlightTestPassed||
         !item.validation?.notApprovedForNavigation||
         !/^[a-f0-9]{64}$/.test(item.sourceFingerprint||""))
        throw Error("OTHH chart QA identity mismatch");
      const c=charts.find(x=>Number(x.page)===page);
      if(!c||item.chartKey!==[c.airport,c.category.toUpperCase(),
         c.chart_number,c.name.toUpperCase()].join("|"))
        throw Error("OTHH index identity mismatch");
      if(georefByPage.has(page))throw Error("Existing OTHH georeference preserved");
      const model=makeGeoModel(item);
      if(!model)throw Error("OTHH geo model rejected for page "+page);
      models.push([page,model]);
    }
    if(expected.size)throw Error("OTHH page missing");
    for(const [page,model] of models)georefByPage.set(page,model);
    console.info("JEPPIRAN: two OTHH flight-reviewed simulator georefs active (NOT FOR ACTUAL NAVIGATION)");
  }catch(error){
    console.warn("OTHH flight QA georeferences not loaded:",error);
  }
}

// Separate, additive OTHH owner flight-test accepted overlays; never replace existing data.
async function loadOthhFlightExtraGeorefs(m){
  try{
    const r=await fetch("./data/othh-flight-qa-extra-v2621.json?v=1",{cache:"no-store"});
    if(!r.ok)throw Error("OTHH additional flight QA file missing");
    const d=await r.json();
    if(d.version!==2||d.testOnly!==false||d.notForActualNavigation!==true||
       d.coordinateSpace!=="pdf_points"||d.origin!=="top_left"||d.coordinateSystem!=="WGS84"||
       d.source?.sha256!==m.source_sha256||d.source?.chartDataVersion!==m.version||d.source?.pageCount!==1654)
       throw Error("OTHH additional source mismatch");
    const expected=new Set([1538,1539,1540,1552,1553,1556,1557,1559,1560,1561]);
    if(!Array.isArray(d.charts)||d.charts.length!==10)throw Error("OTHH additional count mismatch");
    const models=[];
    for(const item of d.charts){
      const page=Number(item.page);
      if(!expected.delete(page)||item.airport!=="OTHH"||!item.validation?.userReportedFlightTestPassed||
         !item.validation?.notApprovedForNavigation||!/^[0-9a-f]{64}$/.test(item.sourceFingerprint||""))
         throw Error("OTHH additional identity mismatch "+page);
      const chart=charts.find(c=>Number(c.page)===page);
      if(!chart||item.chartKey!==[chart.airport,chart.category.toUpperCase(),
           chart.chart_number,chart.name.toUpperCase()].join("|"))
         throw Error("OTHH additional index mismatch "+page);
      if(georefByPage.has(page))throw Error("Existing georeference protected "+page);
      if(!Array.isArray(item.excludedBounds)||item.excludedBounds.length===0)
         throw Error("OTHH mask required "+page);
      const model=makeGeoModel(item);
      if(!model)throw Error("OTHH affine validation failed "+page);
      models.push([page,model]);
    }
    if(expected.size)throw Error("OTHH missing pages");
    for(const [page,model] of models)georefByPage.set(page,model);
    console.info("JEPPIRAN OTHH: 10 additional simulator-only flight accepted charts loaded.");
  }catch(error){console.warn("OTHH extra georef safely skipped:",error)}
}

/* === END EXPERIMENTAL LAYER === */

const ADC_QA_MODE = new URLSearchParams(location.search).get("adc_test")==="1";
const BIRJAND_ADC_QA_MODE = new URLSearchParams(location.search).get("adc_test")==="birjand";
const DOHA_ADC_QA_MODE = new URLSearchParams(location.search).get("adc_test")==="doha";
function showAdcQaMessage(message, payload=null){
  let wrap=document.getElementById("adcQaPanel");
  if(!wrap){
    wrap=document.createElement("aside"); wrap.id="adcQaPanel";
    wrap.style.cssText="position:fixed;right:10px;bottom:10px;z-index:99999;background:#442807;color:#fff9dc;border:2px solid #f6b74d;border-radius:10px;padding:10px;max-width:min(440px,92vw);box-shadow:0 6px 24px #0008;font:12px/1.4 system-ui,sans-serif;";
    document.body.appendChild(wrap);
  }
  wrap.replaceChildren();
  const heading=document.createElement("strong");heading.textContent="ADC EXPERIMENT · NOT FOR ACTUAL NAVIGATION";
  heading.style.cssText="display:block;margin-bottom:5px;font-size:12px;"; wrap.appendChild(heading);
  const msg=document.createElement("div");msg.textContent=message;wrap.appendChild(msg);
  if(!payload)return;
  const row=document.createElement("div");row.style.cssText="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px";
  for(const item of payload.charts){
    for(const point of [...item.points,...(item.testPoints||[])].filter(p=>(p.controlType==="AIP" || p.controlType==="AIP_HELD_OUT") || /^(ARP|THR08|THR26|RWY10 physical|THR28|NDB HAM|NDB LEN|VOR\/DME HAM)$/.test(p.source))){
      const btn=document.createElement("button");btn.type="button";
      btn.textContent=item.airport+" · "+point.source;
      btn.style.cssText="color:#171717;background:#ffe1a1;border:0;border-radius:5px;padding:5px;cursor:pointer";
      btn.addEventListener("click",()=>{
        const chart=charts.find(c=>Number(c.page)===Number(item.page)&&c.airport===item.airport);
        if(!chart){showAdcQaMessage("ADC chart is missing from the active index.");return;}
        stopGps();stopBridge();
        selectAirport(item.airport);
        route("charts");
        selectChart(chart);
        activePositionSource="qa";
        updatePositionUi({lat:point.lat,lon:point.lon,alt:0,heading:0,groundspeed:0,accuracy:0},"qa");
      });
      row.appendChild(btn);
    }
  }
  wrap.appendChild(row);
}
async function enableAdcQaIfRequested(m){
  if(!ADC_QA_MODE)return;
  try{
    const response=await fetch("./data/adc-georef-v2621-qa.json?v=1",{cache:"no-store"});
    if(!response.ok)throw Error("QA calibration file missing");
    const payload=await response.json();
    if(!payload.testOnly || payload.charts?.length!==2 ||
       payload.source?.sha256!==m.source_sha256 || payload.source?.chartDataVersion!==m.version)
      throw Error("QA source/cycle does not match the active chart data");
    for(const [page,icao] of [[118,"OIBL"],[342,"OIHH"]]){
      const item=payload.charts.find(c=>Number(c.page)===page && c.airport===icao);
      const sourceChart=charts.find(c=>Number(c.page)===page && c.airport===icao && c.chart_number==="10-9");
      if(!item || !sourceChart || !item.validation?.qaTestOnly)throw Error("QA chart identity mismatch");
      const model=makeGeoModel(item);
      if(!model)throw Error("QA calibration rejected for "+icao);
      georefByPage.set(page,model);
    }
    showAdcQaMessage("OIBL and OIHH experimental positioning active. Select an airport ADC, connect a simulator, or tap a sample point below.",payload);
  }catch(error){
    showAdcQaMessage("QA DISABLED: "+error.message+". Public charts were not modified.");
  }
}


async function enableBirjandAdcQaIfRequested(m){
  if(!BIRJAND_ADC_QA_MODE)return;
  try{
    const r=await fetch("./data/birjand-adc-v2621-qa.json?v=1",{cache:"no-store"});
    if(!r.ok)throw Error("Birjand test calibration file missing");
    const payload=await r.json();
    if(!payload.testOnly || payload.charts?.length!==1 ||
       payload.version!==2 || payload.source?.pageCount!==1654 ||
       payload.source?.sha256!==m.source_sha256 ||
       payload.source?.chartDataVersion!==m.version)
      throw Error("Birjand test source or AIRAC cycle mismatch");
    const item=payload.charts[0],c=charts.find(x=>Number(x.page)===561&&x.airport==="OIMB"&&x.category==="Airport"&&x.chart_number==="10-9");
    if(!c || item.page!==561 || item.airport!=="OIMB" || !item.validation?.qaTestOnly ||
       item.chartKey!==[c.airport,c.category.toUpperCase(),c.chart_number,c.name.toUpperCase()].join("|"))
      throw Error("Birjand chart index identity does not match official page 561");
    if(georefByPage.has(561))throw Error("Page 561 is already georeferenced; QA override is blocked");
    const model=makeGeoModel(item);
    if(!model)throw Error("Birjand QA calibration has not passed chart geometry checks");
    georefByPage.set(561,model);
    showAdcQaMessage("BIRJAND OIMB · ADC 10-9 · provisional 10m test active. Open Birjand or tap a surveyed AIP point. Do not use for actual navigation.",payload);
  }catch(error){
    showAdcQaMessage("BIRJAND QA DISABLED: "+error.message+". No production georeference was modified.");
  }
}


async function enableDohaAdcQaIfRequested(m){
  if(!DOHA_ADC_QA_MODE)return;
  try{
    const response=await fetch("./data/othh-adc-v2621-qa.json?v=1",{cache:"no-store"});
    if(!response.ok)throw Error("OTHH QA model missing");
    const payload=await response.json();
    if(!payload.testOnly||payload.charts?.length!==1||payload.source?.sha256!==m.source_sha256||
       payload.source?.chartDataVersion!==m.version||payload.source?.pageCount!==1654)throw Error("PDF cycle mismatch");
    const c=charts.find(x=>Number(x.page)===1536&&x.airport==="OTHH"&&x.category==="Airport"&&x.chart_number==="20-9");
    const item=payload.charts[0];
    if(!c||item.page!==1536||item.airport!=="OTHH"||!item.validation?.qaTestOnly||
       item.chartKey!==[c.airport,c.category.toUpperCase(),c.chart_number,c.name.toUpperCase()].join("|")||
       item.validation.independentAipThresholdCheckCount!==4||item.validation.maxIndependentAipThresholdErrorMeters>10)
       throw Error("OTHH model/index identity mismatch");
    if(georefByPage.has(1536))throw Error("Original georeference override blocked");
    const model=makeGeoModel(item);
    if(!model)throw Error("OTHH source graticule failed geometry checks");
    georefByPage.set(1536,model);
    showAdcQaMessage("DOHA OTHH · ADC 20-9 · four official AIP runway checks, provisional 10m. NOT FOR ACTUAL NAVIGATION.",payload);
  }catch(error){showAdcQaMessage("DOHA QA DISABLED: "+error.message+". Stable georefs unchanged.");}
}

const VERSION="V2623";
const WX_CACHE_RAW="https://raw.githubusercontent.com/mahmet737ng-gif/JeppIran/wx-cache/wx-live.json";
const WX_CACHE_API="https://api.github.com/repos/mahmet737ng-gif/JeppIran/contents/wx-live.json?ref=wx-cache";
const CATEGORY_ORDER=["Airport","STAR","SID","Approach","Other"];
const AIRPORTS={
"LTFM":["ISTANBUL AIRPORT","ISTANBUL"],"OIAA":["ABADAN AIRPORT","ABADAN"],"OIAM":["MAHSHAHR AIRPORT","MAHSHAHR"],
"OIAW":["Ahwaz International Airport","AHWAZ"],"OIBB":["BUSHEHR AIRPORT","BUSHEHR"],"OIBK":["KISH ISLAND","KISH ISLAND"],
"OIBP":["ASALOUYEH AIRPORT","ASALOUYEH"],"OICC":["KERMANSHAH AIRPORT","KERMANSHAH"],"OICI":["ILAM AIRPORT","ILAM"],"OICZ":["Saqez Airport","Saqez"],
"OIFM":["ISFAHAN AIRPORT","ISFAHAN"],"OIGG":["RASHT AIRPORT","RASHT"],"OIHH":["HAMADAN AIRPORT","HAMADAN"],
"OIIE":["IMAM KHOMEINI INTERNATIONAL","TEHRAN"],"OIII":["MEHRABAD INTERNATIONAL","TEHRAN"],"OIIP":["KARAJ AIRPORT","KARAJ"],
"OIKK":["KERMAN AIRPORT","KERMAN"],"OIMB":["BIRJAND AIRPORT","BIRJAND"],"OIMT":["TABAS AIRPORT","TABAS"],"OIMM":["MASHHAD INTERNATIONAL","MASHHAD"],
"OIMN":["BOJNURD AIRPORT","BOJNURD"],"OIMS":["SABZEVAR AIRPORT","SABZEVAR"],"OING":["GORGAN AIRPORT","GORGAN"],
"OINZ":["SARI AIRPORT","SARI"],"OISS":["SHIRAZ INTERNATIONAL","SHIRAZ"],"OITL":["ARDABIL AIRPORT","ARDABIL"],
"OITR":["URMIA AIRPORT","URMIA"],"OITT":["TABRIZ INTERNATIONAL","TABRIZ"],"OITU":["MAKU AIRPORT","MAKU"],"OIYY":["YAZD AIRPORT","YAZD"],
"OIZC":["CHABAHAR AIRPORT","CHABAHAR"],"OIZH":["ZAHEDAN INTERNATIONAL","ZAHEDAN"],"OMDB":["DUBAI INTERNATIONAL","DUBAI"],
"OOMS":["MUSCAT INTERNATIONAL","MUSCAT"],"ORBI":["BAGHDAD INTERNATIONAL","BAGHDAD"],"ORNI":["NAJAF INTERNATIONAL","NAJAF"],
"UDYZ":["ZVARTNOTS INTERNATIONAL","YEREVAN"],"UGSB":["BATUMI INTERNATIONAL","BATUMI"],"UGTB":["TBILISI INTERNATIONAL","TBILISI"]
};

let airportMetadata={}, airportRunwayMetadata={};
let charts=[], manifest=null, enrouteValidityManifest=null, selectedAirport="", selectedChart=null, expanded=new Set();
// Opt-in only for an actual iframe requested by Unified. If its parent is
// untrusted, fail closed instead of restoring a saved device/bridge source.
const IS_UNIFIED_EFB_EMBED=window.parent!==window&&
  new URLSearchParams(location.search).get("unifiedEfb")==="1";
const UNIFIED_EFB_ORIGIN="https://mahmet737ng-gif.github.io";
if(IS_UNIFIED_EFB_EMBED)document.documentElement.classList.add("jp-unified-efb-embed");
function trustedUnifiedEfbParent(win=window){
  try{
    return win.parent!==win&&new URLSearchParams(win.location.search).get("unifiedEfb")==="1"&&
      win.location.origin===UNIFIED_EFB_ORIGIN&&win.parent.location.origin===UNIFIED_EFB_ORIGIN&&
      /^\/b737-classic-simulator\/panel-mosaic-lab\/(?:cockpit|unified)\/(?:index\.html)?$/.test(win.parent.location.pathname);
  }catch(_){return false}
}
function readUnifiedEfbAirport(event,win=window){
  if(!trustedUnifiedEfbParent(win)||event.source!==win.parent||event.origin!==UNIFIED_EFB_ORIGIN)return null;
  const m=event.data;
  if(!m||typeof m!=="object"||Array.isArray(m)||m.type!=="JEPPIRAN_SIM_AIRPORT"||m.version!==1||
     !Object.keys(m).every(k=>["type","version","icao","generation"].includes(k))||
     typeof m.icao!=="string"||!/^[A-Z]{4}$/.test(m.icao)||!Number.isSafeInteger(m.generation)||m.generation<0)return null;
  return {icao:m.icao,generation:m.generation};
}
function readUnifiedEfbPosition(event,win=window){
  if(!trustedUnifiedEfbParent(win)||event.source!==win.parent||event.origin!==UNIFIED_EFB_ORIGIN)return null;
  const m=event.data;
  if(!m||typeof m!=="object"||Array.isArray(m)||m.type!=="JEPPIRAN_SIM_POSITION"||m.version!==1)return null;
  if(m.valid===false)return Object.keys(m).every(k=>["type","version","valid"].includes(k))?{valid:false}:null;
  if(m.valid!==true||!Object.keys(m).every(k=>["type","version","valid","position"].includes(k)))return null;
  const p=m.position;
  if(!p||typeof p!=="object"||Array.isArray(p)||!Object.keys(p).every(k=>["lat","lon","headingDeg","trackDeg"].includes(k)))return null;
  const angle=v=>v==null||(typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<360);
  if(!Number.isFinite(p.lat)||Math.abs(p.lat)>90||!Number.isFinite(p.lon)||Math.abs(p.lon)>180||!angle(p.headingDeg)||!angle(p.trackDeg))return null;
  return {valid:true,position:{lat:p.lat,lon:p.lon,heading:p.headingDeg??null,track:p.trackDeg??null,
    alt:null,groundspeed:null,accuracy:null,dme:null,timestamp:Date.now()}};
}
// Only non-chart embedded views may pass a two-finger gesture to the Unified
// cockpit. The original chart keeps its native PDF pinch/pan/swipe handlers.
function startUnifiedEfbPinchBridge(){
  if(!IS_UNIFIED_EFB_EMBED||!trustedUnifiedEfbParent(window))return;
  let gesture=null;
  const chartActive=()=>!!document.querySelector("#chartsView.active.chart-open");
  const sample=(a,b)=>{
    const fields=[a.clientX,a.clientY,b.clientX,b.clientY,a.screenX,a.screenY,b.screenX,b.screenY];
    if(!fields.every(Number.isFinite))return null;
    const distance=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
    const screenDistance=Math.hypot(a.screenX-b.screenX,a.screenY-b.screenY);
    if(distance<=0||screenDistance<=0)return null;
    return {x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,distance,
      screenX:(a.screenX+b.screenX)/2,screenY:(a.screenY+b.screenY)/2,screenDistance};
  };
  const emit=(kind,point)=>{
    if(!point||!trustedUnifiedEfbParent(window))return;
    window.parent.postMessage({type:"B737_EFB_PINCH_V1",version:1,kind,...point},UNIFIED_EFB_ORIGIN);
  };
  const end=()=>{
    if(!gesture)return;
    const last=gesture.last;gesture=null;
    emit("pinch-end",last);
  };
  const onTouch=event=>{
    if(!trustedUnifiedEfbParent(window)||chartActive()){end();return}
    const touches=Array.from(event.touches||[]);
    if(event.type==="touchcancel"||touches.length!==2){
      if(gesture){end();if(event.cancelable)event.preventDefault();}
      return;
    }
    if(!gesture&&event.type==="touchend")return;
    const ids=gesture?.ids||touches.map(t=>t.identifier);
    const a=touches.find(t=>t.identifier===ids[0]),b=touches.find(t=>t.identifier===ids[1]);
    if(!a||!b){end();return}
    const point=sample(a,b);
    if(!point){end();return}
    if(event.cancelable)event.preventDefault();
    event.stopPropagation();
    if(!gesture){
      gesture={ids,last:point};
      emit("pinch-start",point);
    }else{
      gesture.last=point;
      emit("pinch-move",point);
    }
  };
  for(const name of ["touchstart","touchmove","touchend","touchcancel"])
    document.addEventListener(name,onTouch,{capture:true,passive:false});
  window.addEventListener("pagehide",end);
}
// Only the isolated R5 iframe may request a published chart in the original
// Classic viewer. No other user-facing route, PDF or georeference is modified.
const IS_PREVIEW_CLASSIC_EMBED=window.parent!==window &&
  new URLSearchParams(location.search).get("jeppiranEmbedCharts")==="1";
if(IS_PREVIEW_CLASSIC_EMBED){
  document.documentElement.classList.add("jp-preview-classic-embed");
  const previewCdfaButton=document.getElementById("chartCdfaBtn");
  const reportPreviewCdfa=()=>{
    const available=!!previewCdfaButton&&!previewCdfaButton.disabled&&!previewCdfaButton.hidden;
    window.parent.postMessage({type:"JEPPIRAN_PREVIEW_CDFA_STATUS_V1",available},location.origin);
  };
  if(previewCdfaButton){new MutationObserver(reportPreviewCdfa).observe(previewCdfaButton,{attributes:true,attributeFilter:["disabled","hidden","style","class"]});reportPreviewCdfa();}
  window.addEventListener("message",event=>{
    if(event.source!==window.parent||event.origin!==location.origin)return;
    const msg=event.data;
    if(msg?.type==="JEPPIRAN_PREVIEW_EXIT_FULLSCREEN_V1"){
      void exitViewerFullscreen(false);return;
    }
    if(msg?.type==="JEPPIRAN_PREVIEW_TOGGLE_CDFA_V1"){
      const cdfa=$("#chartCdfaBtn");
      if(cdfa&&!cdfa.disabled&&!cdfa.hidden)cdfa.click();
      return;
    }
    if(!msg||msg.type!=="JEPPIRAN_PREVIEW_SELECT_CHART_V1")return;
    const code=String(msg.icao||"").toUpperCase(),page=Number(msg.page);
    if(!/^[A-Z]{4}$/.test(code)||!Number.isSafeInteger(page)||page<1||!manifest||!charts.length)return;
    const chart=charts.find(c=>c.airport===code&&Number(c.page)===page);
    const source=manifest.airports?.[code];
    if(!chart||!source||Number(source.global_pages?.[Number(chart.pdf_page)-1])!==page)return;
    if(selectedAirport!==code)selectAirport(code);
    if(!$("#chartsView").classList.contains("active"))route("charts",true);
    selectChart(chart);
    event.source.postMessage({
      type:"JEPPIRAN_PREVIEW_CHART_SELECTED_V1",icao:code,page
    },event.origin);
  });
}
function signalPreviewClassicReady(){
  if(IS_PREVIEW_CLASSIC_EMBED&&manifest&&charts.length){
    window.parent.postMessage({type:"JEPPIRAN_PREVIEW_CLASSIC_READY_V1"},location.origin);
  }
}

let airportTreeExpanded=false;
let embeddedAirportContext=null,embeddedAirportAppliedGeneration=null,embeddedAirportManual=false,embeddedAirportListPending=false;
function applyEmbeddedAirportContext(){
  if(!IS_UNIFIED_EFB_EMBED||!charts.length||!embeddedAirportContext||embeddedAirportManual||selectedChart)return;
  const {icao,generation}=embeddedAirportContext;
  if(embeddedAirportAppliedGeneration!==null&&generation<=embeddedAirportAppliedGeneration)return;
  embeddedAirportAppliedGeneration=generation;
  if(!charts.some(c=>displayAirportCode(c)===icao)){
    if(!selectedAirport)$("#airportProfile").innerHTML='<div class="profile-no-selection"><h2>'+icao+'</h2><p>No charts in the installed chart index.</p></div>';
    return;
  }
  selectAirport(icao,{fromUnified:true});
  embeddedAirportListPending=true;
  const tile=document.querySelector('#homeView [data-route="charts"] small');
  if(tile)tile.textContent=icao+" · Airport charts";
  showEmbeddedInitialAirportList();
}
function showEmbeddedInitialAirportList(){
  if(!IS_UNIFIED_EFB_EMBED||!embeddedAirportListPending||!$("#chartsView")?.classList.contains("active")||selectedChart)return;
  embeddedAirportListPending=false;
  $("#chartsView").classList.add("jp-airport-picker-open");
  $("#airportPickerBtn").setAttribute("aria-expanded","true");
  const branch=Array.from(document.querySelectorAll("#airportList .airport-branch.selected"))[0];
  branch?.scrollIntoView?.({block:"nearest"});
}

// Fit PDF pages to the available viewer width by default; manual zoom stays 50%-400%.
// No changes to georeference, PDF source, CDFA geometry or chart gestures.
const DEFAULT_CHART_ZOOM=1;
let chartZoom=DEFAULT_CHART_ZOOM, chartPanX=0, chartPanY=0;
// Dual Layer Ops marker: chart follow is a viewer-only feature; no simulator transport changes.
let aircraftFollowEnabled=false, taxiOffRouteCount=0, taxiOffRouteActive=false;
// Camera transitions never modify the live position source or simulator bridge.
let findMeAnimation=null, followTrackingFrame=0, followTrackingTime=0;
let chartMetarTimer=null, chartMetarAirport="", chartMetarValue="";
const CHART_METAR_POLL_INTERVAL=5*60*1000;
// Keep this session's displayed reports when switching charts or airports.
const chartMetarShown=new Map(), chartMetarRequests=new Map(), chartMetarCheckedAt=new Map();
let chartPointers=new Map(), pinchStartDistance=0, pinchStartZoom=1, panStart=null, swipeStart=null, lastTapAt=0, lastTapPoint=null;
let georefByPage=new Map(), githubWxCache=null, githubWxCacheAt=0;
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
function readJsonStorage(key,fallback={}){
  try{
    const raw=localStorage.getItem(key);
    if(!raw)return fallback;
    const parsed=JSON.parse(raw);
    return parsed&&typeof parsed==="object"?parsed:fallback;
  }catch(_){
    try{localStorage.removeItem(key)}catch(__){}
    return fallback;
  }
}
window.addEventListener("error",e=>{
  const s=document.getElementById("fsxInlineStatus");
  if(s&&!window.jeppiranConnectFsx){
    s.textContent="JEPPIRAN core error: "+((e&&e.message)||"script initialization failed")+". Reload the page once.";
  }
});

function renderRoute(name){
  if(IS_UNIFIED_EFB_EMBED&&name==="simulator")name="home";
  if(IS_UNIFIED_EFB_EMBED&&name==="charts")closeAirportPicker();
  $$(".view").forEach(v=>v.classList.remove("active"));
  document.body.classList.remove("viewer-fullscreen");
  const el=$("#"+name+"View")||$("#homeView"); el.classList.add("active");
  const homeButton=$("#jpHomeBtn");
  if(homeButton)homeButton.hidden=el.id==="homeView"||el.id==="chartsView";
  if(name==="charts"&&!selectedChart)showEmbeddedInitialAirportList();
  if(name==="charts"&&selectedChart){
    if(IS_UNIFIED_EFB_EMBED)void enterViewerFullscreen();
    showChartMetar(true,true);
  }
  // When the app is being served by the FSX Local Web bridge, entering the
  // simulator page must always restore FSX as the active source instead of
  // falling back to a previously saved X-Plane selection.
  if(name==="simulator" && typeof ensureLocalFsxSession==="function"){
    setTimeout(()=>ensureLocalFsxSession(false),0);
  }
}
function route(name,replace=false){
  if(IS_UNIFIED_EFB_EMBED&&name==="simulator")name="home";
  renderRoute(name);
  const hash="#"+name;
  if(location.hash!==hash){
    const fn=replace?"replaceState":"pushState";
    history[fn]({route:name},"",hash);
  }
}
// An explicit Home action must escape native fullscreen before changing
// views. Do not use history.back(): Android Local Assets and offline FSX may
// otherwise leave this origin. The selected airport/chart remains resumable.
async function returnToJeppiranHome(){
  try{
    if(document.body.classList.contains("viewer-fullscreen")){
      await exitViewerFullscreen(true);
    }else if(!IS_UNIFIED_EFB_EMBED&&(document.fullscreenElement||document.webkitFullscreenElement)){
      const exit=document.exitFullscreen||document.webkitExitFullscreen;
      if(exit)await exit.call(document);
    }
  }catch(_){
    document.body.classList.remove("viewer-fullscreen");
  }finally{
    if(typeof cancelChartSwipe==="function")cancelChartSwipe();
    if(typeof setFullscreenChartDrawer==="function"&&jpChartDrawerOpen)setFullscreenChartDrawer(false);
    route("home");
  }
}
["chartsBackBtn","chartsBackMobileBtn"].forEach(id=>{const b=$("#"+id);if(b)b.addEventListener("click",()=>{void returnToJeppiranHome()})});
$$("[data-route]").forEach(b=>b.addEventListener("click",e=>{
  e.preventDefault();
  const target=b.dataset.route;
  // Keep navigation inside the current JEPPIRAN origin. In Local FSX mode,
  // history.back() can return to the public GitHub app and drop the live bridge.
  if(target==="home"){void returnToJeppiranHome();return}
  route(target);
}));
window.addEventListener("popstate",()=>renderRoute((location.hash||"#home").slice(1)));
window.JEPPIRAN_NAV_READY=true;
/* Edge-swipe page history. Keep PDF pan/zoom and horizontal lists untouched. */
(function(){
  let touchStart=null;
  document.addEventListener("touchstart",e=>{
    if(e.touches.length!==1){touchStart=null;return}
    const t=e.touches[0],target=e.target;
    if(t.clientX>45&&t.clientX<innerWidth-45){touchStart=null;return}
    if(target.closest("#pdfStage,.pdf-stage,input,textarea,select,dialog,.airport-list,.airport-inline-tree")){touchStart=null;return}
    touchStart={x:t.clientX,y:t.clientY,when:Date.now()};
  },{passive:true});
  document.addEventListener("touchend",e=>{
    if(!touchStart||!e.changedTouches.length)return;
    const x=e.changedTouches[0].clientX-touchStart.x;
    const y=e.changedTouches[0].clientY-touchStart.y;
    // Navigation gestures outside the PDF also require a deliberate drag.
    const requiredTravel=Math.min(360,Math.max(140,innerWidth*.25));
    if(Math.abs(x)>=requiredTravel&&Math.abs(x)>Math.abs(y)*1.7&&Date.now()-touchStart.when<900){
      if(x>0)history.back();else history.forward();
    }
    touchStart=null;
  },{passive:true});
  document.addEventListener("touchcancel",()=>{touchStart=null},{passive:true});
})();


function dialog(title,text){
  $("#dialogTitle").textContent=title;
  $("#dialogText").textContent=text;
  const d=$("#messageDialog"); if(typeof d.showModal==="function") d.showModal(); else alert(title+"\n\n"+text);
}
$("#dialogClose").addEventListener("click",()=>$("#messageDialog").close());
// Presentation-only iOS/iPadOS install instructions; native installation is user-confirmed.
$("#installHelpBtn").addEventListener("click",()=>{
  const guide=$("#installDialog");
  if(guide&&typeof guide.showModal==="function"){
    if(!guide.open)guide.showModal();
  }else{
    dialog("Install JEPPIRAN","On iPhone or iPad: open this page in Safari, tap Share, select Add to Home Screen, then tap Add.");
  }
});
$("#installGuideClose").addEventListener("click",()=>$("#installDialog").close());
$("#installGuideDone").addEventListener("click",()=>$("#installDialog").close());
$("#installDialog").addEventListener("click",event=>{
  if(event.target===event.currentTarget)event.currentTarget.close();
});
// An installed web app should not continue to advertise installing itself.
const jeppiranStandalone=window.matchMedia&&window.matchMedia("(display-mode: standalone)");
function syncInstallGuideVisibility(){
  document.body.classList.toggle("jeppiran-installed",Boolean((jeppiranStandalone&&jeppiranStandalone.matches)||navigator.standalone===true));
}
if(jeppiranStandalone&&typeof jeppiranStandalone.addEventListener==="function"){
  jeppiranStandalone.addEventListener("change",syncInstallGuideVisibility);
}
syncInstallGuideVisibility();
$("#infoCard").addEventListener("click",()=>dialog("JEPPIRAN "+VERSION,"iPad web/PWA build. Chart PDFs and weather require internet on first load. The app shell remains available offline."));
// Appearance is an explicit Settings choice; switching themes never alters chart inversion
// or any of the four owner-locked ILS Home background images.
function applyAppearanceTheme(mode){
  const theme=mode==="light"?"light":"dark";
  document.documentElement.classList.toggle("light",theme==="light");
  try{localStorage.setItem("theme",theme)}catch(_){}
  document.querySelectorAll('input[name="appearanceTheme"]').forEach(input=>{input.checked=input.value===theme});
  $("#themeBtn").setAttribute("aria-label",theme==="light"?"Switch to Dark Mode":"Switch to Light Mode");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content",theme==="light"?"#edf6fc":"#07121b");
}
applyAppearanceTheme(localStorage.getItem("theme")==="light"?"light":"dark");
$("#themeBtn").addEventListener("click",()=>applyAppearanceTheme(document.documentElement.classList.contains("light")?"dark":"light"));
document.querySelectorAll('input[name="appearanceTheme"]').forEach(input=>input.addEventListener("change",()=>{
  if(input.checked)applyAppearanceTheme(input.value);
}));
$("#appearanceSettingsCloseBtn").addEventListener("click",()=>$("#appearanceSettingsDialog").close());
$("#appearanceSettingsDialog").addEventListener("click",e=>{if(e.target===e.currentTarget)e.currentTarget.close()});

async function loadLtfmGridGeorefs(m){
  try{
    const res=await fetch("./data/ltfm-grid-georef-v2621.json?v=1",{cache:"no-store"});
    if(!res.ok)throw Error("LTFM grid data HTTP "+res.status);
    const d=await res.json(),required=new Set([1291,1292,1295,1305,1306,1317,1335]);
    if(d.version!==2||d.source?.sha256!==m.source_sha256||
       d.source?.chartDataVersion!==m.version||d.source?.pageCount!==1654||
       d.notForActualNavigation!==true||!Array.isArray(d.charts)||d.charts.length!==7)
      throw Error("LTFM source mismatch");
    const newModels=[];
    for(const item of d.charts){
      const page=Number(item.page),c=charts.find(x=>x.page===page);
      if(!required.delete(page)||!c||c.airport!=="LTFM"||
         item.chartKey!==[c.airport,c.category.toUpperCase(),c.chart_number,c.name.toUpperCase()].join("|")||
         item.validation?.maxAffineFitErrorMeters>=100||
         item.validation?.maxGridIntersectionLeaveOneOutErrorMeters>=100||
         georefByPage.has(page))throw Error("LTFM page/QA mismatch "+page);
      const model=makeGeoModel(item);
      if(!model)throw Error("LTFM mapping invalid "+page);
      newModels.push([page,model]);
    }
    if(required.size)throw Error("Missing LTFM pages");
    for(const [page,model] of newModels)georefByPage.set(page,model);
    console.info("JEPPIRAN: "+newModels.length+" LTFM simulator chart models loaded");
  }catch(e){console.warn("LTFM overlays skipped; previous georefs unchanged",e)}
}
async function loadData(){
  const root=$("#airportProfile");
  if(!charts.length && root)root.innerHTML='<div class="profile-no-selection"><span>✈</span><h2>Loading airport charts…</h2><p>Loading the current airport index.</p></div>';
  try{
    // A slow/failed optional georeference, runway or weather file must NEVER
    // block the terminal chart index or the airport selector.
    const [m,c]=await Promise.all([
      fetch(RAW_ROOT+"charts-manifest.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("manifest HTTP "+r.status);return r.json()}),
      fetch(RAW_ROOT+"charts-current.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("charts HTTP "+r.status);return r.json()})
    ]);
    const records=Array.isArray(c)?c:(c.charts||[]);
    if(!records.length)throw Error("Empty chart index");
    manifest=m; charts=records;
    signalPreviewClassicReady();
    renderAirports();
    if(IS_UNIFIED_EFB_EMBED){
      applyEmbeddedAirportContext();
      if(!selectedAirport&&!embeddedAirportContext)root.innerHTML='<div class="profile-no-selection"><h2>Select an airport</h2><p>Waiting for the current Unified aircraft airport.</p></div>';
    }else if(!selectedAirport && charts.some(c=>c.airport==="OIII"))selectAirport("OIII");
    else if(!selectedAirport)selectAirport(charts[0].airport);
    else if(!selectedChart)renderAirportProfile(selectedAirport);
    updateTerminalValidityDisplay();
    refreshPositionStatus();
    $("#updateSubtitle").textContent=terminalDisplayVersion(m)+" data • "+Object.keys(m.airports||{}).length+" airports";

    // Optional data is loaded AFTER the working airport/charts UI is visible.
    // This prevents one large JSON/network request from leaving Charts empty.
    Promise.resolve().then(async()=>{
      try{
        const urls=["chart-georef.json","airport-profiles.json","airport-runways.json",
          "chart-display-names-v2621.json","chart-briefing-titles-v2621.json","enroute-manifest.json"];
        const optional=await Promise.all(urls.map(name=>
          fetch(RAW_ROOT+name,{cache:"no-store"}).then(r=>r.ok?r.json():null).catch(error=>{
            console.warn("Optional airport asset unavailable:",name,error);return null;
          })
        ));
        if(manifest!==m)return;
        const [g,profiles,runways,chartNameData,briefTitleData,enrouteInfo]=optional;
        let candidate=buildGeorefIndex(g);
        if(!validBaseGeorefCandidate(g,candidate,m)){
          console.warn("Protected georef source missing/partial. Keeping all previously loaded references and retrying.");
          // A prior flaky / stale cache must never erase any OIGG model.
          // Retry a fresh request before accepting that a chart has no georef.
          try{
            const restored=await fetch(RAW_ROOT+"chart-georef.json?restore=protected-v2621-r1",
              {cache:"no-store"});
            if(restored.ok){
              const response=await restored.json();
              const second=buildGeorefIndex(response);
              if(validBaseGeorefCandidate(response,second,m))candidate=second;
            }
          }catch(error){console.warn("Protected source retry failed; previous refs retained",error)}
        }
        if(manifest!==m)return;
        if(validBaseGeorefCandidate(g,candidate,m)||
           (m.version==="V2621"&&candidate.size>=807&&
            [...OIGG_PROTECTED_PAGES_V2621].every(page=>candidate.has(page)))){
          georefByPage=preservePreviouslyPublishedGeorefs(georefByPage,candidate);
        }else{
          console.error("Refusing to delete or overwrite existing chart georeferences due to incomplete source");
        }
        enrouteValidityManifest=enrouteInfo&&enrouteInfo.schema===1?enrouteInfo:null;
        chartDisplayNamesByPage=(chartNameData&&chartNameData.cycle==="2621"&&chartNameData.pages&&
          charts.some(c=>c.airport==="OIKR"&&Number(c.page)===541))
          ?chartNameData.pages:Object.create(null);
        // Apply reviewed V2621 airport briefing labels to the UI only.
        // Check the source chart identity before using any title override.
        if(briefTitleData?.cycle==="2621" && briefTitleData.displayOnly===true && briefTitleData.pages){
          const byPage=new Map(charts.map(c=>[String(Number(c.page)),c]));
          for(const [page,review] of Object.entries(briefTitleData.pages)){
            const c=byPage.get(page);
            if(c?.category==="Airport" && c.name.startsWith("AIRPORT BRIEFING") &&
              c.airport===review.icao && c.chart_number===review.chart_number &&
              typeof review.name==="string" && review.name.trim()){
              chartDisplayNamesByPage[page]=review.name;
            }
          }
        }
        if(selectedChart){
          const label=$("#viewerChart");
          if(label)label.textContent=(displayChartNumber(selectedChart)?displayChartNumber(selectedChart)+" • ":"")+displayChartName(selectedChart);
          if(jpChartDrawerOpen)refreshFullscreenChartDrawer();
        }
        airportMetadata=profiles&&profiles.airports&&profiles.cycle===m.version?profiles.airports:{};
        airportRunwayMetadata=runways&&runways.airports&&runways.cycle===m.version?runways.airports:{};
        renderAirports($("#airportSearch").value);
        if(selectedAirport&&!selectedChart)renderAirportProfile(selectedAirport);
        if(selectedChart)updateAircraftMarker();
        updateTerminalValidityDisplay();
        for(const [label,task] of [
          ["region",()=>loadIndependentAirportRegionGeorefs(m)],
          ["oick-v2",()=>loadPublishedOickV2Georefs(m)],
          ["adc",()=>enableAdcQaIfRequested(m)],
          ["birjand",()=>enableBirjandAdcQaIfRequested(m)],
          ["doha",()=>enableDohaAdcQaIfRequested(m)],
          ["othh-flight",()=>loadOthhFlightApprovedGeorefs(m)],
          ["othh-extra",()=>loadOthhFlightExtraGeorefs(m)],
          ["ltfm",()=>loadLtfmGridGeorefs(m)],
          ["published",()=>loadPublishedExperimentalGeorefs(m)],
          ["oigg-kobub-flightqa",()=>loadOiggStarsFlightQa(m)],
          ["oiie-missing-sid-ils-flightqa",()=>loadOiiMissingSidIlsFlightQa(m)],
          ["oici-route-flight-qa",()=>loadOiciRouteOnlyFlightQa(m)]
        ]){
          try{await task()}catch(error){console.warn("Optional georeference "+label+" failed",error)}
        }
        if(selectedChart)updateAircraftMarker();
      }catch(error){console.warn("Optional JEPPIRAN chart metadata failed without blocking Charts",error)}
    });
  }catch(error){
    console.error("JEPPIRAN chart index could not load",error);
    $("#updateSubtitle").textContent="Unable to load chart index";
    if(root){
      root.innerHTML='<div class="profile-no-selection" role="alert"><h2>Charts temporarily unavailable</h2><p>Could not load the airport index. Check the connection and retry.</p><button type="button" id="retryChartsLoad" class="profile-chip">RETRY CHARTS</button></div>';
      $("#retryChartsLoad")?.addEventListener("click",()=>loadData());
    }
  }
}
// Android is a fully local APK with its own signed native update manager.
// Never mistake the current bundled AIRAC cycle for the APK version.
let publishedChartChanges=null;
const updateBtn=$("#updateCard");
const isAndroidLocal=()=>!!document.querySelector('meta[name="jeppiran-runtime"][content="android-local-apk"]');
updateBtn.addEventListener("click",()=>{
  if(isAndroidLocal()){
    // The APK has ONE update screen. Never show the web-only page whose
    // cards mix stale Web statuses with native installed chart data.
    window.location.href="jeppiran://updates";
    return;
  }
  route("update");
  $("#updateNativeBtn").hidden=!isAndroidLocal();
  $("#updateRefreshBtn").hidden=isAndroidLocal();
  $("#updateCheckBtn").textContent=isAndroidLocal()?"CHECK ANDROID UPDATES":"CHECK LATEST DATA";
  updateText("updateAppStatus",isAndroidLocal()
    ?"This APK opens independently of the website. Use the signed Android updater to install a new app/chart package."
    :"The web version is served independently from GitHub Pages.");
  refreshWebUpdates();
});
function updateText(id,text){const node=document.getElementById(id);if(node)node.textContent=text}
async function refreshWebUpdates(){
  const installed=manifest?terminalDisplayVersion(manifest):"Unknown";
  updateText("updateCycleStatus","Installed web charts: "+installed+". Checking current published data…");
  updateText("updateCycleDates","Terminal validity comes from the published cycle.");
  updateText("updateChangesStatus","Loading published chart changes…");
  try{
    const native=isAndroidLocal();
    const [mResponse,changesResponse,enrouteResponse]=await Promise.all([
      native?Promise.resolve(null):fetch("./data/charts-manifest.json?check="+Date.now(),{cache:"no-store"}),
      fetch("./data/chart-changes.json?check="+Date.now(),{cache:native?"default":"no-store"}),
      fetch("./data/enroute-manifest.json?check="+Date.now(),{cache:native?"default":"no-store"})
    ]);
    if(!native&&!mResponse.ok)throw Error("Latest chart manifest HTTP "+mResponse.status);
    const latest=native?manifest:await mResponse.json();
    if(!latest)throw Error("Installed chart index unavailable");
    const current=terminalDisplayVersion(latest);
    const equal=current===installed;
    updateText("updateCycleStatus",native
      ?"Installed locally: "+installed+" · All airport PDF files are bundled in the APK. Check Android updates for a newer chart cycle."
      :"Installed web charts: "+installed+" · Published: "+current+
        (equal?" · UP TO DATE":" · A NEW CYCLE IS AVAILABLE"));
    updateText("updateCycleDates",
      (latest.display_effective_from||latest.effective_from)&&(latest.display_effective_to||latest.effective_to)
      ?"Validity: "+(latest.display_effective_from||latest.effective_from)+" → "+(latest.display_effective_to||latest.effective_to)
      :"Cycle date range is not provided in the source manifest. Check the validity indicator above.");
    if(enrouteResponse.ok){
      const enroute=await enrouteResponse.json();
      updateText("updateEnrouteStatus",enroute.published&&enroute.files?.length
        ?"Published Enroute cycle "+enroute.cycle+" · "+enroute.files.length+" files"
        :"Enroute data package is not yet published; no update is available.");
    }else updateText("updateEnrouteStatus","Unable to verify Enroute data.");
    if(changesResponse.ok){
      publishedChartChanges=await changesResponse.json();
      const airports=publishedChartChanges.airports||{};
      const codes=Object.keys(airports).sort();
      updateText("updateChangesStatus",codes.length+" airports in the published "+(publishedChartChanges.chartDataVersion||current)+" change record.");
      const select=$("#updateAirportSelect");
      select.innerHTML='<option value="">Select an airport</option>';
      for(const icao of codes){
        const option=document.createElement("option");
        option.value=icao;option.textContent=icao+" · "+((AIRPORTS[icao]||[])[0]||icao);
        select.appendChild(option);
      }
      select.value=codes.includes(selectedAirport)?selectedAirport:(codes[0]||"");
      renderUpdateAirportChanges();
    }else{
      updateText("updateChangesStatus","Published per-airport changes are unavailable.");
      $("#updateAirportDetails").replaceChildren();
    }
  }catch(e){
    updateText("updateCycleStatus","Unable to check for new charts. The installed cycle "+installed+" is unchanged.");
    updateText("updateCycleDates",e.message||"Network unavailable");
    updateText("updateChangesStatus","Cannot check published changes while offline. Local charts remain available.");
  }
}
function renderUpdateAirportChanges(){
  const icao=$("#updateAirportSelect").value;
  const root=$("#updateAirportDetails");root.replaceChildren();
  const rows=publishedChartChanges?.airports?.[icao]?.summary||[];
  if(!rows.length){root.textContent="No published change entries for this airport.";return}
  const head=document.createElement("div");head.className="jp-update-changes-head";
  head.textContent=icao+" · "+rows.length+" published entries";
  root.appendChild(head);
  for(const row of rows){
    const item=document.createElement("div");item.className="jp-update-change";
    const kind=document.createElement("b");kind.textContent=row.action||"CHANGE";
    const text=document.createElement("span");
    text.textContent=(row.index?row.index+" · ":"")+(row.procedure||"Unnamed chart");
    item.append(kind,text);root.appendChild(item);
  }
}
$("#updateAirportSelect").addEventListener("change",renderUpdateAirportChanges);
$("#updateNativeBtn").addEventListener("click",()=>{window.location.href="jeppiran://updates"});
$("#updateCheckBtn").addEventListener("click",()=>{if(isAndroidLocal())window.location.href="jeppiran://updates";else refreshWebUpdates()});
$("#updateRefreshBtn").addEventListener("click",async()=>{
  updateText("updateAppStatus","Checking web app files…");
  try{await navigator.serviceWorker?.getRegistration()?.then(r=>r?.update())}catch(_){}
  // Explicit user-triggered refresh only (never a forced mid-chart reload).
  const next=new URL(location.href);next.searchParams.set('app-check',String(Date.now()));next.hash='#update';
  window.location.assign(next.href);
});
// Compact airport picker for phones: one full-height scrollable profile,
// not a 24dvh picker permanently stacked on top of the chart.
const airportPickerBtn=$("#airportPickerBtn");
function closeAirportPicker(){
  $("#chartsView").classList.remove("jp-airport-picker-open");
  airportPickerBtn.setAttribute("aria-expanded","false");
  const tag=$("#airportPickerIcao");
  if(tag)tag.textContent=selectedAirport||"";
}
$("#airportPickerCloseBtn").addEventListener("click",closeAirportPicker);
airportPickerBtn.addEventListener("click",()=>{
  const open=$("#chartsView").classList.toggle("jp-airport-picker-open");
  airportPickerBtn.setAttribute("aria-expanded",String(open));
  if(open)$("#airportSearch").focus();
});



/* Approved JeppIran airport profile — display-only; live data is never faked. */
const AIRPORT_PROFILE={
  OIII:{iata:"THR",elevation:3962,lat:35.68917,lon:51.31439,runways:[],freqs:[]},
  OIIE:{iata:"IKA"},OIMM:{iata:"MHD"},OISS:{iata:"SYZ"},OIFM:{iata:"IFN"},
  OIKB:{iata:"BND"},OITT:{iata:"TBZ"},OIAW:{iata:"AWZ"},OIBK:{iata:"KIH"}
};
let airportFilterMode="all", profileTab="Overview", profileMetarRequest=0;
const AIRPORT_FAV_KEY="jeppiran-airport-favorites";
function getAirportFavorites(){return readJsonStorage(AIRPORT_FAV_KEY,[])||[]}
function setAirportFavorite(icao){const s=new Set(getAirportFavorites());s.has(icao)?s.delete(icao):s.add(icao);localStorage.setItem(AIRPORT_FAV_KEY,JSON.stringify([...s]));renderAirports($("#airportSearch").value);}
function profileEsc(v){return escapeHtml(String(v===undefined||v===null?"—":v))}
/* Display-only airport clock: ICAO/state-specific IANA zones with DST handled by Intl.
   If the ICAO is outside these verified regions, show unavailable (never device local). */
function airportLocalZone(icao){
  const code=String(icao||"").toUpperCase();
  if(code==="OOMS")return "Asia/Muscat";
  if(code.startsWith("OI"))return "Asia/Tehran";
  if(code.startsWith("LT"))return "Europe/Istanbul";
  if(code.startsWith("OM"))return "Asia/Dubai";
  if(code.startsWith("OO"))return "Asia/Muscat";
  if(code.startsWith("OP"))return "Asia/Karachi";
  if(code.startsWith("OR"))return "Asia/Baghdad";
  if(code.startsWith("OT"))return "Asia/Qatar";
  if(code.startsWith("UD"))return "Asia/Yerevan";
  if(code.startsWith("UG"))return "Asia/Tbilisi";
  return null;
}
function airportClockTime(now,icao){
  const zone=airportLocalZone(icao);
  if(!zone)return "Time zone unavailable";
  try{
    const fmt=new Intl.DateTimeFormat("en-GB",{
      timeZone:zone,hour:"2-digit",minute:"2-digit",second:"2-digit",
      hourCycle:"h23",timeZoneName:"shortOffset"
    });
    const parts=fmt.formatToParts(now);
    const time=["hour","minute","second"].map(type=>parts.find(p=>p.type===type)?.value||"--").join(":");
    const offset=(parts.find(p=>p.type==="timeZoneName")?.value||"").replace(/^GMT/,"UTC");
    return time+(offset?" "+offset:" ("+zone+")");
  }catch(_){return "Time zone unavailable";}
}
/* Terminal cycle schedule is Jeppesen Digital Terminal Charts' 2026
   bi-weekly ISSUE calendar, not an effective/expiry date for every chart.
   Cycle 2621: 09 Oct 2026; 2623 display validity: 05–19 Nov 2026. 2027+ requires new calendar. */
// The display cycle is independent of the V2621 technical PDF/georef identity.
function terminalDisplayCycle(source){return String(source?.display_cycle||source?.cycle||source?.version||VERSION).replace(/^V/i,"")}
function terminalDisplayVersion(source){return "V"+terminalDisplayCycle(source)}
function shortTerminalCycleRange(cycle){
  const last=new Date(cycle.until.getTime()-86400000);
  const month=new Intl.DateTimeFormat("en-US",{month:"short",timeZone:"UTC"});
  return month.format(cycle.from)+String(cycle.from.getUTCDate()).padStart(2,"0")+"–"+month.format(last)+String(last.getUTCDate()).padStart(2,"0");
}
function terminalRevisionWindow(source){
  const cycle=terminalDisplayCycle(source);
  // Published display dates are inclusive; keep the underlying PDF/georef cycle separate.
  const displayFrom=parseUtcCycleDate(source?.display_effective_from);
  const displayThrough=parseUtcCycleDate(source?.display_effective_to);
  if(displayFrom&&displayThrough&&displayThrough.getTime()>=displayFrom.getTime())
    return {cycle,from:displayFrom,until:new Date(displayThrough.getTime()+86400000)};
  // Current display-cycle fallback if an older manifest has no dates.
  if(cycle==="2623")return {cycle,from:new Date(Date.UTC(2026,10,5)),until:new Date(Date.UTC(2026,10,20))};
  if(!/^26(0[1-9]|1\d|2[0-6])$/.test(cycle))return null;
  const ordinal=Number(cycle.slice(2));
  const start=Date.UTC(2026,0,2)+(ordinal-1)*14*86400000;
  return {cycle,from:new Date(start),until:new Date(start+14*86400000)};
}
function parseUtcCycleDate(value){
  if(typeof value!=="string"||!(/^\d{4}-\d{2}-\d{2}$/.test(value)))return null;
  const date=new Date(value+"T00:00:00Z");
  return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value?date:null;
}
function utcCycleDate(date){
  return date.toLocaleDateString("en-GB",{timeZone:"UTC",day:"2-digit",month:"short",year:"numeric"});
}
/* Compact terminal currency indicator used by Home and each airport header.
   A chart cycle issue date is not a substitute for an individual chart's effective date. */
/* Jeppesen Digital Terminal Charts issue schedule (not AIRAC NavData):
   https://ww2.jeppesen.com/update-cycle-and-effective-dates-schedule/
   Requested reference cycle 26-2026: 18 Dec through 31 Dec 2026 inclusive.
   This compares installed metadata only; an expected cycle is not a chart update. */
function expectedTerminalCycleStatus(source,now=Date.now()){
  const expected="2626",from=Date.UTC(2026,11,18),until=Date.UTC(2027,0,1);
  const actual=String(source?.cycle||source?.version||"").replace(/^V/i,"");
  const actualVersion=String(source?.version||source?.cycle||"").replace(/^V/i,"");
  const installed=/^26(0[1-9]|1\d|2[0-6])$/.test(actual)&&actual===actualVersion?actual:null;
  const display=source?terminalDisplayCycle(source):null;
  const active=Number.isFinite(now)&&now>=from&&now<until;
  const datesMatch=parseUtcCycleDate(source?.display_effective_from)?.getTime()===from&&
    parseUtcCycleDate(source?.display_effective_to)?.getTime()===until-86400000;
  const identity=installed===expected&&typeof source?.source==="string"&&source.source.trim()&&
    /^[a-f0-9]{64}$/i.test(String(source?.source_sha256||""));
  // Never infer that a newer display label or the schedule itself updates a PDF.
  const sourceMatches=!!(identity&&datesMatch);
  let override=null;
  if(active&&!sourceMatches)override=installed&&Number(installed)<Number(expected)?"expired":"unknown";
  return {expected,installed,display,active,sourceMatches,override};
}
function expectedTerminalCycleText(source){
  const c=expectedTerminalCycleStatus(source);
  const expected="Expected 2626 · 18–31 Dec 2026";
  const installed="Installed PDF "+(c.installed?"V"+c.installed:"unverified");
  const display=c.display&&c.display!==c.installed?" · display V"+c.display:"";
  const note=c.sourceMatches?" · source metadata matches schedule; verify individual charts":" · 2626 package not verified";
  return expected+" · "+installed+display+note;
}
function expectedTerminalCycleMarkup(source){
  return '<small class="terminal-validity-note jp-expected-terminal-cycle">'+profileEsc(expectedTerminalCycleText(source))+'</small>';
}
function expectedTerminalCycleCompactMarkup(source){
  const c=expectedTerminalCycleStatus(source),full=profileEsc(expectedTerminalCycleText(source));
  // One line replaces the old note in the owner-approved fixed-size profile ribbon.
  return '<small class="terminal-validity-note jp-expected-terminal-cycle" title="'+full+'" aria-label="'+full+'">'+
    profileEsc('Expected 2626 • source '+(c.installed?'V'+c.installed:'?'))+'</small>';
}
function terminalValidityIndicator(){
  const expectedMarkup=expectedTerminalCycleMarkup(manifest),compactMarkup=expectedTerminalCycleCompactMarkup(manifest);
  const cycle=terminalRevisionWindow(manifest);
  if(!cycle){
    const heading='<b class="terminal-validity-label">TERMINAL CHARTS</b>'+
      '<strong class="terminal-validity-status">DATES UNAVAILABLE</strong>';
    const note='<small class="terminal-validity-note">Verify the installed chart cycle</small>';
    const period='<div class="terminal-validity-dates"><span class="terminal-date-start">VALID FROM <b>UNAVAILABLE</b></span><span class="terminal-date-end">VALID TO <b>UNAVAILABLE</b></span></div>';
    return {state:"unknown",markup:heading+note+expectedMarkup,
      profileMarkup:heading+period+compactMarkup,detailMarkup:heading+period+note+expectedMarkup};
  }
  const now=Date.now();
  const expired=now>=cycle.until.getTime();
  const pending=now<cycle.from.getTime();
  const comparison=expectedTerminalCycleStatus(manifest,now);
  const state=comparison.override||(expired?"expired":pending?"unknown":"current");
  const label=state==="expired"?"UPDATE OVERDUE":state==="unknown"?(pending?"NOT YET EFFECTIVE":"CYCLE UNVERIFIED"):"CYCLE CURRENT";
  const note=comparison.override?"Expected cycle 2626 source package not verified":expired?"New cycle due "+utcCycleDate(cycle.until)+" — update charts":
    pending?"Scheduled issue "+utcCycleDate(cycle.from):
    "Next issue "+utcCycleDate(cycle.until);
  // Show the inclusive calendar-day range in airport profiles only.
  // The next cycle is issued at 00:00 UTC on cycle.until (end exclusive).
  const lastDay=new Date(cycle.until.getTime()-86400000);
  const period='<div class="terminal-validity-dates">'+
    '<span class="terminal-date-start">VALID FROM <b>'+profileEsc(utcCycleDate(cycle.from))+'</b></span>'+
    '<span class="terminal-date-end">VALID TO <b>'+profileEsc(utcCycleDate(lastDay))+'</b></span>'+
    '</div>';
  const heading='<b class="terminal-validity-label">TERMINAL CHARTS</b>'+
    '<strong class="terminal-validity-status">'+label+'</strong>';
  const noteMarkup='<small class="terminal-validity-note">'+profileEsc('TerminalCharts '+cycle.cycle+' '+shortTerminalCycleRange(cycle)+' · '+note)+'</small>';
  return {
    state,
    markup:heading+noteMarkup+expectedMarkup,
    profileMarkup:heading+period+compactMarkup,
    detailMarkup:heading+period+noteMarkup+expectedMarkup
  };
}
// Official Jeppesen Digital Terminal Charts issue schedule, 2026 (not NavData).
// https://ww2.jeppesen.com/update-cycle-and-effective-dates-schedule/
// Each published issue covers the scheduled 14-day release interval. No 2027
// calendar was published at verification, so do not project one as confirmed.
function scheduledTerminalCycle(now=Date.now()){
  const issues=["2026-01-02","2026-01-16","2026-01-30","2026-02-13","2026-02-27","2026-03-13",
    "2026-03-27","2026-04-10","2026-04-24","2026-05-08","2026-05-22","2026-06-05",
    "2026-06-19","2026-07-03","2026-07-17","2026-07-31","2026-08-14","2026-08-28",
    "2026-09-11","2026-09-25","2026-10-09","2026-10-23","2026-11-06","2026-11-20",
    "2026-12-04","2026-12-18"];
  if(!Number.isFinite(now))return null;
  for(let i=issues.length-1;i>=0;i--){
    const from=parseUtcCycleDate(issues[i]),until=i+1<issues.length?
      parseUtcCycleDate(issues[i+1]):new Date(from.getTime()+14*86400000);
    if(now>=from.getTime()&&now<until.getTime())
      return {cycle:"26"+String(i+1).padStart(2,"0"),from,until};
  }
  return null;
}
/* Calendar-only presentation for Home and every newly rendered airport.
   Applying it during initial render prevents the installed-expiry ribbon from
   flashing before the once-per-minute clock update. Never conflate it with PDF validity. */
function embeddedTerminalScheduleMarkup(now=Date.now()){
  const scheduled=scheduledTerminalCycle(now);
  const caption=scheduled?scheduled.cycle+" · "+shortTerminalCycleRange(scheduled)+" "+scheduled.from.getUTCFullYear():"Schedule unconfirmed";
  return '<b class="terminal-validity-label">JEPPESEN SCHEDULE</b>'+
    '<strong class="terminal-validity-status">'+profileEsc(caption)+'</strong>'+
    (scheduled?'<small class="terminal-schedule-state">SCHEDULE CURRENT</small>':'')+
    '<button type="button" class="jp-terminal-source-info" data-terminal-source-info aria-label="Installed chart source information; not for actual navigation">Source info</button>';
}
function showEmbeddedTerminalSourceInfo(){
  const actual=terminalValidityIndicator(),cycle=terminalRevisionWindow(manifest),scheduled=scheduledTerminalCycle();
  const comparison=expectedTerminalCycleStatus(manifest);
  const installed="Installed PDF "+(comparison.installed?"V"+comparison.installed:"unverified");
  const display=comparison.display&&comparison.display!==comparison.installed?" · display V"+comparison.display:"";
  const state=actual.state==="expired"?"Installed/display cycle expired":
    actual.state==="unknown"?"Installed/display cycle unverified":"Display schedule only; source applicability must be verified";
  const dates=cycle?"\nDisplay period: "+utcCycleDate(cycle.from)+" – "+utcCycleDate(new Date(cycle.until.getTime()-86400000)):"";
  const schedule=scheduled?"Scheduled issue "+scheduled.cycle+" · "+utcCycleDate(scheduled.from)+" – "+utcCycleDate(new Date(scheduled.until.getTime()-86400000)):"Current issue schedule unconfirmed";
  const verified=scheduled?.cycle===comparison.expected&&comparison.sourceMatches;
  dialog("Chart source information",schedule+"\n"+installed+display+"\n"+state+dates+
    "\n"+(verified?"Source metadata matches the scheduled issue; verify individual charts.":"Scheduled chart package is not verified.")+
    "\nScheduled issue does not validate any installed PDF. SIMULATOR ONLY — NOT FOR ACTUAL NAVIGATION.");
}
function refreshUnifiedChartStatus(){
  if(!IS_UNIFIED_EFB_EMBED)return;
  const info=$("#jpUnifiedChartStatus"),summary=$("#jpUnifiedChartStatusSummary");
  if(!info||!summary)return;
  const status=terminalValidityIndicator();
  info.dataset.currency="schedule";info.dataset.actualCurrency=status.state;
  const validity=$("#jpUnifiedChartValidity");if(validity&&validity.innerHTML!==status.detailMarkup)validity.innerHTML=status.detailMarkup;
  // A single quiet source-details affordance remains available during chart
  // viewing; live/invalid position details are still truthful inside it.
  const next="Source info";
  if(summary.textContent!==next)summary.textContent=next;
}
function updateTerminalValidityDisplay(){
  const status=terminalValidityIndicator(),now=Date.now(),scheduled=scheduledTerminalCycle(now);
  if(IS_UNIFIED_EFB_EMBED)refreshUnifiedChartStatus();
  const pill=document.getElementById("homeCycle");
  if(pill)pill.textContent=scheduled?.cycle||"—";
  for(const id of ["homeTerminalValidity","profileTerminalValidity"]){
    const el=document.getElementById(id);
    if(!el)continue;
    el.dataset.state=scheduled?"schedule":"schedule-unconfirmed";el.dataset.actualState=status.state;
    const content=embeddedTerminalScheduleMarkup(now);if(el.innerHTML!==content)el.innerHTML=content;
  }
}
function profileValidityMarkup(){
  const now=Date.now(),term=terminalRevisionWindow(manifest);
  const tExpired=!!term&&now>=term.until.getTime();
  const termState=expectedTerminalCycleStatus(manifest,now).override||(term?(tExpired?"expired":"current"):"unknown");
  const termStatus=termState==="expired"?"UPDATE OVERDUE":termState==="current"?"CYCLE CURRENT":"DATES UNAVAILABLE";
  const termDates=term?"Issued "+utcCycleDate(term.from)+" · Next issue "+utcCycleDate(term.until):"No verified issue schedule for this cycle";
  const termWarning=(termState==="expired"&&term)?
    '<div class="profile-validity-warning" role="alert">New terminal chart cycle due since '+profileEsc(utcCycleDate(term.until))+'. Update charts and verify individual effective dates.</div>':
    '<small class="profile-validity-footnote">Cycle issue schedule; individual chart effective dates may differ.</small>';
  const e=enrouteValidityManifest;
  const eFrom=parseUtcCycleDate(e?.effective_from),eUntil=parseUtcCycleDate(e?.effective_to);
  const filesReady=!!(e?.published&&Array.isArray(e.files)&&e.files.length);
  const enrouteExpired=!!eUntil&&now>=eUntil.getTime();
  const enrouteState=enrouteExpired?"expired":filesReady&&eUntil?"current":"unknown";
  const enrouteStatus=enrouteExpired?"UPDATE OVERDUE":filesReady&&eUntil?"CYCLE CURRENT":"NOT VERIFIED";
  const enrouteDates=eFrom&&eUntil?
    utcCycleDate(eFrom)+" – "+utcCycleDate(eUntil)+" (end exclusive)":
    "No verified Enroute cycle dates";
  const enrouteWarning=enrouteExpired?
    '<div class="profile-validity-warning" role="alert">Enroute cycle window ended '+profileEsc(utcCycleDate(eUntil))+'. '+(filesReady?'Check for a newer chart revision.':'No published Enroute chart package is installed.')+'</div>':
    !filesReady?'<small class="profile-validity-footnote">Enroute charts not published/installed; currency cannot be confirmed.</small>':
    '<small class="profile-validity-footnote">Per-chart revisions must be checked against the Jeppesen Enroute currency list.</small>';
  return '<div class="profile-validity-entry" data-validity="terminal" data-state="'+termState+'">'+
      '<div class="profile-validity-heading"><strong>TERMINAL CHARTS · '+profileEsc(term?.cycle||manifest?.cycle||"—")+'</strong><span class="profile-validity-state">'+termStatus+'</span></div>'+
      '<div class="profile-validity-dates">'+profileEsc(termDates)+'</div>'+termWarning+'</div>'+
    '<div class="profile-validity-entry" data-validity="enroute" data-state="'+enrouteState+'">'+
      '<div class="profile-validity-heading"><strong>ENROUTE · '+profileEsc(e?.cycle||"—")+'</strong><span class="profile-validity-state">'+enrouteStatus+'</span></div>'+
      '<div class="profile-validity-dates">'+profileEsc(enrouteDates)+'</div>'+enrouteWarning+'</div>';
}
let lastValidityCheckMinute=-1;
function utcDisplay(){
  const now=new Date();
  const brief=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"UTC",hourCycle:"h23"}).format(now);
  const full=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit",timeZone:"UTC",hourCycle:"h23"}).format(now);
  const el=$("#homeUtc");if(el)el.textContent=brief+"Z UTC";
  document.querySelectorAll(".profile-utc").forEach(e=>e.textContent=brief+"Z");
  const headerClock=$("#profileUtcClock");if(headerClock)headerClock.textContent=full+" UTC";
  const airportClock=$("#profileLocalTime");if(airportClock)airportClock.textContent=airportClockTime(now,selectedAirport);
  const minute=Math.floor(now.getTime()/60000);
  if(minute!==lastValidityCheckMinute){
    lastValidityCheckMinute=minute;
    updateTerminalValidityDisplay();
  }
}
utcDisplay();setInterval(utcDisplay,1000);
if($("#enrouteHomeBtn"))$("#enrouteHomeBtn").addEventListener("click",()=>dialog("Enroute","The Enroute tile viewer is not included in this web build yet. Existing Android Enroute data is unchanged."));
if($("#settingsHomeBtn"))$("#settingsHomeBtn").addEventListener("click",()=>{
  const settings=$("#appearanceSettingsDialog");
  document.querySelectorAll('input[name="appearanceTheme"]').forEach(input=>{input.checked=input.value===(document.documentElement.classList.contains("light")?"light":"dark")});
  if(settings?.showModal)settings.showModal();
  else dialog("Settings","Use the theme button in the top bar to switch Light Mode / Dark Mode.");
});
$$("[data-airport-filter]").forEach(b=>b.addEventListener("click",()=>{
  airportFilterMode=b.dataset.airportFilter;
  $$("[data-airport-filter]").forEach(x=>x.classList.toggle("active",x===b));
  renderAirports($("#airportSearch").value);
}));
function renderAirports(filter=""){
  const list=$("#airportList");if(!list)return;
  const oldScroll=list.scrollTop;list.innerHTML="";
  const q=filter.trim().toUpperCase();
  const fav=new Set(getAirportFavorites());
  [...new Set(charts.map(displayAirportCode))].sort().filter(icao=>{
    const record=icao==="OICZ"?{...airportMetadata[icao],name:"Saqez Airport",city:"Saqez"}:(airportMetadata[icao]||{});const legacy=AIRPORTS[icao]||["",""];
    const meta=[record.city||legacy[1]||""];
    const iata=record.iata||AIRPORT_PROFILE[icao]?.iata||"";
    const country=record.country||(
      icao.startsWith("OI")?"Iran":icao.startsWith("LT")?"Türkiye":
      icao.startsWith("OP")?"Pakistan":icao.startsWith("OR")?"Iraq":
      icao.startsWith("OT")?"Qatar":icao.startsWith("OM")?"United Arab Emirates":
      icao.startsWith("OO")?"Oman":icao.startsWith("UD")?"Armenia":
      icao.startsWith("UG")?"Georgia":"");
    const nameMatch=[icao,iata,country,...meta].join(" ").toUpperCase().includes(q);
    const procedureMatch=!!q&&!nameMatch&&charts.some(c=>
      displayAirportCode(c)===icao&&String(displayChartName(c)).toUpperCase().includes(q));
    return (!q||nameMatch||procedureMatch)&&(airportFilterMode!=="favorites"||fav.has(icao));
  }).forEach(icao=>{
    const record=icao==="OICZ"?{...airportMetadata[icao],name:"Saqez Airport",city:"Saqez"}:(airportMetadata[icao]||{});const legacy=AIRPORTS[icao]||["",""];
    const meta=[record.name||legacy[0]||"AIRPORT",record.city||legacy[1]||""];
    const branch=document.createElement("div");
    branch.className="airport-branch"+(icao===selectedAirport?" selected":"");
    const b=document.createElement("button");b.type="button";
    b.className="airport-item"+(icao===selectedAirport?" selected":"");
    const isOpen=icao===selectedAirport&&airportTreeExpanded;
    b.setAttribute("aria-expanded",isOpen?"true":"false");
    b.innerHTML="<span class='airport-copy'><b>"+profileEsc(icao)+"</b><small>"+profileEsc(meta[0])+"</small><small>"+profileEsc(meta[1])+"</small></span><span class='airport-chevron'>"+(isOpen?"▾":"›")+"</span>";
    b.onclick=()=>{if(icao===selectedAirport){airportTreeExpanded=!airportTreeExpanded;expanded.clear();renderAirports($("#airportSearch").value);if(!selectedChart){renderAirportProfile(icao)}}else selectAirport(icao)};
    branch.appendChild(b);
    if(isOpen){const tree=document.createElement("div");tree.className="airport-inline-tree";renderTreeInto(tree);branch.appendChild(tree)}
    list.appendChild(branch);
  });
  requestAnimationFrame(()=>{list.scrollTop=oldScroll});
}
$("#airportSearch").addEventListener("input",e=>renderAirports(e.target.value));
function selectAirport(icao,{fromUnified=false}={}){
  if(IS_UNIFIED_EFB_EMBED&&!fromUnified){embeddedAirportManual=true;embeddedAirportListPending=false;}
  cancelChartDetail();chartDetail.page=null;
  selectedAirport=icao;selectedChart=null;airportTreeExpanded=true;profileTab="Overview";
  if(!IS_UNIFIED_EFB_EMBED||!$("#chartsView").classList.contains("jp-airport-picker-open"))closeAirportPicker();
  window.jeppiranSelectedRunway=icao==="OIAA"?"32L":"";
  expanded=new Set();
  $("#chartsView").classList.remove("chart-open");
  renderAirports($("#airportSearch").value);
  $("#viewerAirport").textContent=icao+" • "+((AIRPORTS[icao]||[])[0]||"AIRPORT");
  $("#viewerChart").textContent="Select a chart";
  $("#pdfStage").innerHTML='<div class="empty-state"><b>Select a procedure</b></div>';
  $("#offlinePdfBtn").disabled=true;currentPdfUrl="";hideChartMetar();
  renderAirportProfile(icao);
  refreshProfileMetar(icao);
  refreshProfileTaf(icao);
  window.JEPPIRAN_NOTAM?.refresh(icao);
}
function renderTreeInto(root){
  root.innerHTML="";if(!selectedAirport)return;
  const airportCharts=charts.filter(c=>displayAirportCode(c)===selectedAirport).sort((a,b)=>Number(a.page)-Number(b.page));
  ["STAR","SID","Airport","Approach"].forEach(cat=>{
    const items=airportCharts.filter(c=>(c.category||"Other")===cat);
    if(!items.length)return;
    const wrap=document.createElement("div");wrap.className="tree-group inline-tree-group";
    const h=document.createElement("button");h.type="button";h.className="tree-group-head";
    const catLabel=cat==="Airport"?"AIRPORT":cat==="Approach"?"APP":cat.toUpperCase();
    const groupOpen=expanded.has(cat);
    h.setAttribute("aria-expanded",groupOpen?"true":"false");h.textContent=(groupOpen?"▾ ":"▸ ")+catLabel+" ("+items.length+")";
    h.onclick=e=>{e.stopPropagation();expanded.has(cat)?expanded.delete(cat):expanded.add(cat);renderAirports($("#airportSearch").value)};
    wrap.appendChild(h);
    if(groupOpen){
      // On iPad the ADC/Layout pages must be immediately selectable, not buried
      // behind many airport information and briefing pages.
      const isLayout=c=>/^(?:10|20)-9[A-Z0-9]*$/i.test(String(c.chart_number||""))||
        /AIRPORT DIAGRAM|\bADC\b|LAYOUT|APRON|PARKING|TAXI|STANDS?/i.test(String(c.name||""));
      const layoutRows=cat==="Airport"?items.filter(isLayout):[];
      const normalRows=cat==="Airport"?items.filter(c=>!isLayout(c)):items;
      const addChart=c=>{
        const item=document.createElement("button");item.type="button";
        item.className="tree-item"+(selectedChart&&Number(selectedChart.page)===Number(c.page)?" selected":"");
        item.innerHTML=profileEsc(displayChartNumber(c)?displayChartNumber(c)+" • "+displayChartName(c):displayChartName(c));
        item.setAttribute("aria-label",displayChartNumber(c)+" "+displayChartName(c));
        item.onclick=e=>{e.stopPropagation();selectChart(c)};
        wrap.appendChild(item);
      };
      if(layoutRows.length){
        const label=document.createElement("div");
        label.className="airport-layout-heading";label.textContent="LAYOUT / ADC ("+layoutRows.length+")";
        wrap.appendChild(label);
        layoutRows.forEach(addChart);
        if(normalRows.length){
          const other=document.createElement("div");other.className="airport-layout-heading secondary";
          other.textContent="OTHER AIRPORT CHARTS";wrap.appendChild(other);
        }
      }
      normalRows.forEach(addChart);
    }
    root.appendChild(wrap)
  });
}
function metarInfo(raw){
  const tokens=(raw||"").trim().toUpperCase().split(/\s+/);
  const txt=tokens.join(" ");
  const wind=txt.match(/\b(\d{3}|VRB)(\d{2,3})(?:G\d{2,3})?KT\b/);
  const temp=txt.match(/\b(M?\d{2})\/(M?\d{2})\b/);
  const clouds=tokens.filter(x=>/^(FEW|SCT|BKN|OVC)\d{3}(CB|TCU)?$/.test(x));
  const wx=tokens.filter(x=>/^(?:[-+]|VC)?(?:TS|SH|FZ|DZ|RA|SN|SG|PL|GR|GS|BR|FG|HZ|DU|SA|FU|SQ)+$/.test(x));
  let desc="Clear",icon="☀";
  if(wx.some(x=>x.includes("TS"))){desc="Thunderstorm";icon="⛈"}
  else if(wx.some(x=>x.includes("SN"))){desc="Snow";icon="❄"}
  else if(wx.some(x=>x.includes("RA")||x.includes("DZ"))){desc="Rain";icon="🌧"}
  else if(wx.some(x=>/FG|BR|HZ|DU|SA|FU/.test(x))){desc="Reduced visibility";icon="🌫"}
  else if(clouds.some(x=>x.startsWith("BKN")||x.startsWith("OVC"))){desc="Cloudy";icon="☁"}
  else if(clouds.length){desc="Partly cloudy";icon="🌤"}
  const tempVal=temp?(temp[1][0]==="M"?"-":"")+temp[1].replace("M","")+"°C":"—";
  const vis=txt.includes(" 9999")?"> 10 km":(txt.match(/\b\d{4}\b/)?"See METAR":"—");
  return {windDirection:wind&&wind[1]!=="VRB"?Number(wind[1]):null,windSpeed:wind?Number(wind[2]):null,
    temp:tempVal,icon,desc,clouds:clouds.join(", ")||"No reported cloud layers",visibility:vis};
}
function windComponents(raw,rwy){
  if(!rwy||!Number.isFinite(rwy.headingAdc))return null;
  const info=metarInfo(raw);
  if(info.windDirection===null||info.windSpeed===null||info.windSpeed<3)return null;
  const angle=(info.windDirection-rwy.headingAdc)*Math.PI/180;
  const head=info.windSpeed*Math.cos(angle),cross=info.windSpeed*Math.sin(angle);
  return {head:Math.abs(head).toFixed(1),headRaw:head,headName:head>=0?"Headwind":"Tailwind",cross:Math.abs(cross).toFixed(1),crossName:cross>=0?"From right":"From left",
    direction:info.windDirection,speed:info.windSpeed}
}
function profileCurrentRunway(icao){
  const defaultRunways=(AIRPORT_PROFILE[icao]||{}).runways||[];
  const runways=(airportRunwayMetadata[icao]&&airportRunwayMetadata[icao].length)
    ?airportRunwayMetadata[icao]:[];
  const desired=window.jeppiranSelectedRunway||(icao==="OIAA"?"32L":"");
  return runways.find(x=>x.name===desired)||runways[0]||null;
}
// Rotate the runway by its printed ADC heading and the wind arrow by its raw METAR direction.
function runwayCompassMarkup(rw, weather){
  const heading=rw&&Number.isFinite(rw.headingAdc)?((rw.headingAdc%360)+360)%360:null;
  if(heading===null)return '<div class="runway-bearing-unavailable">ADC runway-end heading unavailable — no heading guessed</div>';
  const runwayName=profileEsc(rw.name||"RWY");
  // Draw the inward-facing wind arrow using the direction printed in the METAR, without conversion.
  const from=weather&&Number.isFinite(weather.windDirection)&&Number.isFinite(weather.windSpeed)&&weather.windSpeed>=3
    ?((weather.windDirection%360)+360)%360:null;
  const arrow=from===null?'':'<g class="wind-direction-arrow" transform="rotate('+from+' 160 108)">'+
    '<path d="M160 12V55" stroke="#ffd26a" stroke-width="5" stroke-linecap="round"/>'+
    '<path d="M150 44L160 59L170 44" fill="none" stroke="#ffd26a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'+
    '</g>';
  const windLabel=from!==null?'Wind FROM '+Math.round(from)+'° METAR · '+weather.windSpeed+' kt':
    weather&&weather.windSpeed<3?'Light/calm wind — no arrow':'Wind direction unavailable / VRB';
  return '<div class="runway-bearing-compass" role="img" aria-label="Runway '+runwayName+' ADC chart heading '+Math.round(heading)+' degrees clockwise from north; '+profileEsc(windLabel)+'">'+
    '<svg viewBox="0 0 320 214" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+
      '<circle cx="160" cy="108" r="82" fill="none" stroke="#286490" stroke-width="1.5"/>'+
      '<path d="M160 20V37M160 180V196M72 108H89M231 108H248" stroke="#3d9acf" stroke-width="2"/>'+
      '<text x="160" y="16" text-anchor="middle" fill="#8edbff" font-size="16" font-weight="700">N</text>'+
      '<g transform="rotate('+heading+' 160 108)">'+
        '<rect x="145" y="53" width="30" height="110" rx="2" fill="#102943" stroke="#c9eafa" stroke-width="2.5"/>'+
        '<path d="M160 62V154" stroke="#c9eafa" stroke-width="2" stroke-dasharray="10 8"/>'+
        '<path d="M160 33 L147 51 L173 51 Z" fill="#35c8ff"/>'+
      '</g>'+
      arrow+
      '<circle cx="160" cy="108" r="2.5" fill="#eefaff"/>'+
    '</svg>'+
    '<strong>RWY '+runwayName+' HDG · '+Math.round(heading)+'°</strong>'+


    '</div>';
}
// Historical source HTML as supplied from IRIMO on 20 Oct 2026.
// Never substitute these records for a live NOAA report or for flight rules.
const IRIMO_HTML_CAPTURE=Object.freeze({
  OIAW:Object.freeze({
    metar:Object.freeze({time:"2026-10-20 15:30 UTC",raw:"METAR OIAW 201530Z 36006KT CAVOK 31/09 Q1014"}),
    taf:Object.freeze({time:"2026-10-20 11:00 UTC",raw:"TAF OIAW 201100Z 2012/2118 32005KT 7000 NSC\nTEMPO 2012/2024 32016G22KT 4000 SA FEW035CB SCT040 BKN100\nPROB30 TS/RA SCT030CB SCT035 BKN1000\nTEMPO 2112/2118 32018G24KT 4000 SA FEW030CB SCT035 BKN1000"})
  })
});
function renderIrimoHtmlCapture(icao,kind){
  const row=IRIMO_HTML_CAPTURE[icao]&&IRIMO_HTML_CAPTURE[icao][kind];
  if(!row)return "";
  return '<aside class="jp-irimo-html-archive" aria-label="Archived IRIMO '+kind.toUpperCase()+' report">'+
    '<div class="jp-irimo-html-archive-head"><span>IRIMO HTML • '+profileEsc(row.time)+'</span>'+
    '<strong>ARCHIVED · NOT LIVE</strong></div><pre>'+profileEsc(row.raw)+'</pre></aside>';
}

function renderAirportProfile(icao){
  const root=$("#airportProfile");if(!root||icao!==selectedAirport)return;
  const community=icao==="OICZ"?{...(airportMetadata[icao]||{}),name:"Saqez Airport",city:"Saqez"}:(airportMetadata[icao]||{});
  const d={...(AIRPORT_PROFILE[icao]||{}),...community};
  if(airportRunwayMetadata[icao]&&airportRunwayMetadata[icao].length)d.runways=airportRunwayMetadata[icao];
  const legacy=AIRPORTS[icao]||["",""];
  const meta=[community.name||legacy[0]||"Airport data unavailable",community.city||legacy[1]||""];
  const raw=wxCache[icao+":metar"]||"";
  const taf=wxCache[icao+":taf"]||"";
  const irimoMetarArchive=renderIrimoHtmlCapture(icao,"metar");
  const irimoTafArchive=renderIrimoHtmlCapture(icao,"taf");
  const wx=metarInfo(raw);const rw=profileCurrentRunway(icao),comp=windComponents(raw,rw);
  // Flight-rule badge belongs to the profile METAR card. It is based solely
  // on the reported cloud ceiling and prevailing visibility, never forecast
  // conditions, guessed clouds, or runway headings.
  const flight=window.JEPPIRAN_FLIGHT_CATEGORY?.classify(raw)||
    {code:"UNKNOWN",description:"METAR ceiling/visibility unavailable"};
  const flightClass=/^(VFR|MVFR|IFR|LIFR)$/.test(flight.code)?flight.code.toLowerCase():"unknown";
  const flightLabel=flightClass==="unknown"?"WX —":flight.code;
  const flightBadge='<span class="jp-flight-category jp-flight-'+flightClass+
    '" title="'+profileEsc(flight.description)+'" aria-label="'+
    profileEsc("METAR flight category: "+(flightClass==="unknown"?"unavailable":flight.code))+
    '">'+profileEsc(flightLabel)+'</span>';
  const formattedCoord=Number.isFinite(d.lat)?d.lat.toFixed(4)+"° N &nbsp; "+d.lon.toFixed(4)+"° E":"Data not available";
  const fav=new Set(getAirportFavorites());
  const categories=[["STAR","STAR"],["SID","SID"],["Airport","AIRPORT"],["Approach","APP"]];
  const nameBase=(meta[0]||"Airport").toLowerCase().replace(/\b\w/g,m=>m.toUpperCase());
  const name=community.name||(/airport$/i.test(nameBase)?nameBase:nameBase+" Airport");
  const country=community.country|| (icao.startsWith("OI")?"Iran":icao.startsWith("LT")?"Türkiye":icao.startsWith("OM")?"United Arab Emirates":icao.startsWith("OO")?"Oman":icao.startsWith("OR")?"Iraq":icao.startsWith("UD")?"Armenia":icao.startsWith("UG")?"Georgia":"");
  const cityName=(meta[1]||"").toLowerCase().replace(/\b\w/g,m=>m.toUpperCase());
  // Procedure titles and categories belong to the selected airport tree in
  // the left airport pane (mobile: translucent AIRPORTS drawer), not here.
  const runwayRows=d.runways&&d.runways.length?d.runways.map(x=>{
    const adcHeading=Number.isFinite(x.headingAdc)?Math.round(x.headingAdc)+"°":"—";
    const magHeading=Number.isFinite(x.headingMag)?x.headingMag.toFixed(1)+"°":"—";
    const metric=Number.isFinite(x.length)&&Number.isFinite(x.width)?x.length.toLocaleString()+" × "+x.width+" m":"—";
    const imperial=Number.isFinite(x.lengthFt)&&Number.isFinite(x.widthFt)?x.lengthFt.toLocaleString()+" × "+x.widthFt+" ft":"—";
    const surface=x.surface||"Surface unknown";
    return '<button type="button" class="rwy-row'+(rw===x?' active':'')+'" data-runway="'+profileEsc(x.name)+'">'+
      '<span><b>RWY '+profileEsc(x.name)+'</b><small>'+(x.opposite?"Opposite "+profileEsc(x.opposite):"Direction selected")+'</small></span>'+
      '<span><b>'+metric+'</b><small>'+imperial+'</small></span>'+
      '<span><b>'+profileEsc(surface)+'</b><small>ADC '+adcHeading+'</small></span></button>';
    }).join(""):'<div class="profile-empty">Runway data unavailable; consult current ADC/AIP.</div>';
  root.innerHTML='<div class="profile-shell">'+
    '<div class="profile-heading"><div><div class="profile-code-row"><strong class="profile-icao">'+profileEsc(icao)+'</strong><span class="profile-chip">'+profileEsc(d.iata||"—")+'</span><button type="button" class="profile-chip" id="profileFavBtn" aria-label="Favorite airport">'+(fav.has(icao)?"★":"☆")+'</button></div><h2>'+profileEsc(name)+'</h2><p>'+profileEsc(meta[1])+(meta[1]&&country?', ':'')+profileEsc(country)+'<span class="profile-elev-inline">Elevation '+(Number.isFinite(d.elevation)?d.elevation.toLocaleString()+' ft':'—')+'</span></p></div><div class="profile-elev"><strong id="profileUtcClock" class="profile-utc-clock" aria-live="off">--:--:-- UTC</strong><small class="profile-coordinates">⌖ '+formattedCoord+'</small><small id="profileLocalTime" class="profile-local-clock" aria-live="off">--:--:--</small><div id="profileTerminalValidity" class="terminal-validity profile-terminal-validity" data-state="'+(scheduledTerminalCycle()?"schedule":"schedule-unconfirmed")+'" data-actual-state="'+terminalValidityIndicator().state+'" role="status" aria-live="polite">'+embeddedTerminalScheduleMarkup()+'</div></div></div>'+
    '<div class="profile-cols">'+
      '<section class="profile-card" id="profileWeather"><header><span class="jp-metar-heading"><span>METAR • '+profileEsc(icao)+'</span>'+flightBadge+'</span><small id="profileMetarAge">'+(raw?"Last received / cached":"Loading live METAR…")+'</small></header>'+
        '<span class="metar-raw" id="profileMetarRaw">'+profileEsc(raw||"Waiting for actual METAR…")+'</span>'+
        '<div class="weather-summary"><div class="weather-brief"><span class="weather-icon">'+wx.icon+'</span><div><strong>'+profileEsc(raw?wx.temp:"—")+'</strong><small>'+profileEsc(raw?wx.desc:"Weather unavailable")+'</small><small>'+profileEsc(raw?wx.clouds:"")+'</small></div></div>'+
        '<div class="weather-facts"><span>◉ '+profileEsc(wx.visibility)+'</span><span>➤ '+(wx.windDirection===null?"—":wx.windDirection.toString().padStart(3,"0")+"°")+' / '+(wx.windSpeed===null?"—":wx.windSpeed+" kt")+'</span><span>UTC <span class="profile-utc"></span></span></div></div>'+irimoMetarArchive+'</section>'+
      '<section class="profile-card" id="profileWind"><header><span>WIND COMPONENTS '+(rw?"("+profileEsc(rw.name)+")":"")+'</span></header>'+
      '<div class="wind-compact"><div class="wind-compass">'+runwayCompassMarkup(rw,wx)+'</div>'+
      '<div class="wind-data"><div><span>Runway HDG (ADC)</span><b>'+(rw?(Number.isFinite(rw.headingAdc)?Math.round(rw.headingAdc)+"°":"—"):"—")+'</b></div><div><span>METAR wind direction</span><b>'+(comp?comp.direction+"° / "+comp.speed+" kt":"—")+'</b></div><div><span class="'+(comp?(comp.headRaw>=0?"wind-status-head":Number(comp.head)>=3&&Number(comp.head)<=5?"wind-status-tail-warning":Number(comp.head)>5?"wind-status-tail-danger":"wind-status-neutral"):"wind-status-neutral")+'">↑ '+(comp?comp.headName:"Headwind")+'</span><b class="'+(comp?(comp.headRaw>=0?"wind-status-head":Number(comp.head)>=3&&Number(comp.head)<=5?"wind-status-tail-warning":Number(comp.head)>5?"wind-status-tail-danger":"wind-status-neutral"):"wind-status-neutral")+'">'+(comp?comp.head+" kt":"—")+'</b></div><div><span class="wind-cross">→ Crosswind</span><b class="wind-cross">'+(comp?comp.cross+" kt "+comp.crossName:"—")+'</b></div></div></div></section>'+
      '<section class="profile-card" id="profileRunways"><header><span>RUNWAYS</span><small>ADC runway-end numbers only</small></header>'+runwayRows+'</section>'+
      '<div class="profile-right-stack">'+
      '<section class="profile-card" id="profileNotam"><header><span>NOTAM • '+profileEsc(icao)+'</span></header><details class="profile-notam-details"><summary>NOTAM status & details</summary><p>No validated NOTAM feed is connected. Current NOTAM status unknown. Check an authorized AIS/NOF source before flight.</p></details></section>'+
      '<section class="profile-card" id="profileTaf"><header><span>TAF • '+profileEsc(icao)+'</span><small>Forecast / last available</small></header><div class="profile-weather-text">'+profileEsc(taf||"TAF unavailable — request pending")+'</div>'+irimoTafArchive+'</section>'+
      '</div>'+
    '</div></div>';
  updateTerminalValidityDisplay();
  window.JEPPIRAN_NOTAM?.render(icao,root.querySelector("#profileNotam"));
  root.querySelector("#profileFavBtn").onclick=()=>{setAirportFavorite(icao);renderAirportProfile(icao)};
  root.querySelectorAll("[data-runway]").forEach(b=>b.onclick=()=>{window.jeppiranSelectedRunway=b.dataset.runway;renderAirportProfile(icao)});
  utcDisplay();
}
async function refreshProfileMetar(icao){
  const token=++profileMetarRequest;
  try{
    const raw=await fetchWx("metar",icao);
    if(token!==profileMetarRequest||icao!==selectedAirport||selectedChart)return;
    wxCache[icao+":metar"]=raw;
    wxCache[icao+":time"]=Date.now();
    localStorage.setItem("wxCache",JSON.stringify(wxCache));
    renderAirportProfile(icao);
    const age=$("#profileMetarAge");if(age)age.textContent="METAR received • verify observation time";
  }catch(_){
    if(token!==profileMetarRequest||icao!==selectedAirport)return;
    const age=$("#profileMetarAge");if(age)age.textContent=wxCache[icao+":metar"]?"Cached METAR • not current":"METAR unavailable";
  }
}
async function refreshProfileTaf(icao){try{const raw=await fetchWx("taf",icao);if(icao!==selectedAirport||selectedChart)return;wxCache[icao+":taf"]=raw;localStorage.setItem("wxCache",JSON.stringify(wxCache));renderAirportProfile(icao)}catch(_){/* Keep last cached TAF. */}}
function geoNum(v){const n=Number(v);return Number.isFinite(n)?n:NaN}
function geoBoundsContains(b,x,y,t=0){
  return !!b&&Number.isFinite(x)&&Number.isFinite(y)&&
    x>=b.left-t&&x<=b.right+t&&y>=b.top-t&&y<=b.bottom+t;
}
function makeGeoModel(item){
  if(!item||!Number.isInteger(Number(item.page)))return null;
  const allowed=new Set(["paired_printed_graticule_vector_ticks","single_axis_plus_conformal_scale","aip_and_printed_grid_10m_test_only","two_vector_landmarks_simulator_qa","three_source_controls_printed_grid_simulator_qa","two_navaid_source_grid_flight_qa","crossplate_ika_grid_flight_qa"]);
  if(!allowed.has(item.validation&&item.validation.method))return null;
  const width=geoNum(item.width),height=geoNum(item.height),b=item.bounds||{};
  const bounds={left:geoNum(b.left),top:geoNum(b.top),right:geoNum(b.right),bottom:geoNum(b.bottom)};
  const points=Array.isArray(item.points)?item.points.map(p=>({x:geoNum(p.x),y:geoNum(p.y),lat:geoNum(p.lat),lon:geoNum(p.lon)})):[];
  if(points.length<4||!Number.isFinite(width)||!Number.isFinite(height)||width<=0||height<=0||
     !geoBoundsContains({left:0,top:0,right:width,bottom:height},bounds.left,bounds.top)||
     !geoBoundsContains({left:0,top:0,right:width,bottom:height},bounds.right,bounds.bottom)||
     bounds.left>=bounds.right||bounds.top>=bounds.bottom||
     points.some(p=>!Number.isFinite(p.x)||!Number.isFinite(p.y)||!Number.isFinite(p.lat)||!Number.isFinite(p.lon)||
       p.lat<-90||p.lat>90||p.lon<-180||p.lon>180||!geoBoundsContains(bounds,p.x,p.y)))return null;
  let excluded=(Array.isArray(item.excludedBounds)?item.excludedBounds:[]).map(x=>({
    left:geoNum(x.left),top:geoNum(x.top),right:geoNum(x.right),bottom:geoNum(x.bottom)
  })).filter(x=>Number.isFinite(x.left)&&Number.isFinite(x.top)&&Number.isFinite(x.right)&&Number.isFinite(x.bottom)&&
    x.left<x.right&&x.top<x.bottom&&geoBoundsContains(bounds,x.left,x.top)&&geoBoundsContains(bounds,x.right,x.bottom));
  excluded=excluded.filter(area=>!points.every(p=>geoBoundsContains(area,p.x,p.y)));
  const meanLon=points.reduce((a,p)=>a+p.lon,0)/points.length;
  const meanLat=points.reduce((a,p)=>a+p.lat,0)/points.length;
  const meanX=points.reduce((a,p)=>a+p.x,0)/points.length;
  const meanY=points.reduce((a,p)=>a+p.y,0)/points.length;
  let ll=0,bb=0,lb=0,lx=0,bx=0,ly=0,latY=0;
  points.forEach(p=>{
    const lon=p.lon-meanLon,lat=p.lat-meanLat;
    ll+=lon*lon;bb+=lat*lat;lb+=lon*lat;
    lx+=lon*(p.x-meanX);bx+=lat*(p.x-meanX);
    ly+=lon*(p.y-meanY);latY+=lat*(p.y-meanY);
  });
  const det=ll*bb-lb*lb;
  if(ll<=1e-16||bb<=1e-16||det<=1e-8*ll*bb)return null;
  const model={page:Number(item.page),width,height,bounds,excluded,meanLon,meanLat,meanX,meanY,
    xLon:(bb*lx-lb*bx)/det,xLat:(ll*bx-lb*lx)/det,
    yLon:(bb*ly-lb*latY)/det,yLat:(ll*latY-lb*ly)/det};
  const orientation=model.xLon*model.yLat-model.xLat*model.yLon;
  if(!Number.isFinite(orientation)||orientation>=0)return null;
  const maxResidual=Math.min(2,Math.max(0,geoNum(item.maxResidualPdfPoints)||0.75));
  for(const p of points){
    const q=projectGeoRaw(model,p.lat,p.lon);
    if(!q||Math.hypot(q.x-p.x,q.y-p.y)>maxResidual)return null;
  }
  if(item.routeWarp){
    const w=item.routeWarp,source=item.validation?.independentControls;
    if(![307,308].includes(model.page)||w.type!=="oigg_source_control_local_residual"||
       item.validation?.method!=="three_source_controls_printed_grid_simulator_qa"||
       w.simulatorOnly!==true||w.notApprovedForNavigation!==true||
       w.fullStrengthCrossTrackNm!==1.5||w.fadeEndCrossTrackNm!==6||
       JSON.stringify(w.controls)!==JSON.stringify(["RST","D20","KOBUB"])||!source)return null;
    const controls=["RST","D20","KOBUB"].map(key=>source[key]).map(c=>({
      x:Number(c?.pdf?.[0]),y:Number(c?.pdf?.[1]),lat:Number(c?.lat),lon:Number(c?.lon)}));
    if(controls.some(c=>!Number.isFinite(c.x)||!Number.isFinite(c.y)||
       !Number.isFinite(c.lat)||!Number.isFinite(c.lon)||
       !geoBoundsContains(bounds,c.x,c.y)))return null;
    model.routeCorrection={controls,fullNm:1.5,endNm:6};
  }
  return model;
}
// PDF-vector source-anchored local correction. Keeps FSX latitude/longitude untouched.
function projectOiggSourceWarp(model,lat,lon,original){
  const warp=model?.routeCorrection;
  if(!warp||warp.controls.length!==3)return original;
  const [rst,d20,kobub]=warp.controls,cosine=Math.cos(rst.lat*Math.PI/180);
  if(Math.abs(cosine)<0.1)return original;
  const geo=(la,lo)=>[(lo-rst.lon)*60*cosine,(la-rst.lat)*60];
  const [ve,vn]=geo(kobub.lat,kobub.lon),len2=ve*ve+vn*vn;
  if(len2<10)return original;
  const [e,n]=geo(lat,lon);
  const t=Math.max(0,Math.min(1,(e*ve+n*vn)/len2));
  const cross=Math.abs(e*vn-n*ve)/Math.sqrt(len2);
  if(cross>=warp.endNm)return original;
  const r=cross<=warp.fullNm?1:(warp.endNm-cross)/(warp.endNm-warp.fullNm);
  const strength=r*r*(3-2*r);
  const fractions=warp.controls.map(c=>{const [p,q]=geo(c.lat,c.lon);return (p*ve+q*vn)/len2;});
  if(!(fractions[0]<fractions[1]&&fractions[1]<fractions[2]))return original;
  let dx=0,dy=0;
  for(let i=0;i<3;i++){
    let w=1;
    for(let j=0;j<3;j++)if(j!==i)w*=(t-fractions[j])/(fractions[i]-fractions[j]);
    const c=warp.controls[i];
    const px=model.meanX+model.xLon*(c.lon-model.meanLon)+model.xLat*(c.lat-model.meanLat);
    const py=model.meanY+model.yLon*(c.lon-model.meanLon)+model.yLat*(c.lat-model.meanLat);
    dx+=w*(c.x-px);dy+=w*(c.y-py);
  }
  return {x:original.x+strength*dx,y:original.y+strength*dy};
}

function projectGeoRaw(model,lat,lon){
  if(!model||!Number.isFinite(lat)||!Number.isFinite(lon)||lat<-90||lat>90||lon<-180||lon>180)return null;
  const x=model.meanX+model.xLon*(lon-model.meanLon)+model.xLat*(lat-model.meanLat);
  const y=model.meanY+model.yLon*(lon-model.meanLon)+model.yLat*(lat-model.meanLat);
  return Number.isFinite(x)&&Number.isFinite(y)?projectOiggSourceWarp(model,lat,lon,{x,y}):null;
}
// A single PDF page may contain TWO independently scaled/georeferenced maps.
// Resolve in geographic space and require the projected point to fall inside
// its actual sub-chart crop; never extrapolate Cargo into Salam or vice versa.
function resolveGeoRegion(model,lat,lon){
  if(!model)return null;
  if(Array.isArray(model.regions)){
    for(const r of model.regions){
      const p=projectGeoRaw(r.model,lat,lon);
      if(p&&geoBoundsContains(r.model.bounds,p.x,p.y,0)&&
        !(r.model.excluded||[]).some(b=>geoBoundsContains(b,p.x,p.y)))
        return {model:r.model,point:p,region:r.id};
    }
    return null; // no chart region covers this position
  }
  const p=projectGeoRaw(model,lat,lon);
  return p&&geoBoundsContains(model.bounds,p.x,p.y,6)&&
    !model.excluded.some(b=>geoBoundsContains(b,p.x,p.y))?
    {model,point:p,region:null}:null;
}
function projectGeo(model,lat,lon){
  if(model?.routeOnly)return oiciRouteModule?.projectOiciRoute(model,lat,lon)||null;
  return resolveGeoRegion(model,lat,lon)?.point||null;
}
/* JEPPIRAN V2621 two independent maps printed on the same PDF page.
 * Additive overlay: never mutate/copy/rewrite the 776 protected original
 * source georeferences, in particular OIIE Cargo and OIII ADC.
 */
// OICK V2621 source-calibrated simulator georeferencing; additive, fail-closed.
async function loadPublishedOickV2Georefs(m){
  try{
    const res=await fetch("./data/oick-georef-v2621.json?v=oick-v2-20261015",{cache:"no-store"});
    if(!res.ok)throw Error("OICK V2 data HTTP "+res.status);
    const d=await res.json();
    const identities=new Map([
      [218,"905dd0af368680fd64950a907c2762c3a85593b3a99b4ed52dfca422386dbe65"],
      [219,"d7b00ce24d2af0cad929a278b99a8665952653d3d148c83b30fb7324d2de72e4"],
      [221,"62d21472672bd39956e07c4b231dddeb15979c80788cc3ff2c056a60872ecf0a"],
      [223,"b1ba40365debbabd2cc1fedc6638d5b3a669aefdaa0c4bf22a0faa003f1964f9"]
    ]);
    if(d.schemaVersion!==1||d.type!=="OICK_V2621_GEOREFERENCE_REGIONS"||
       d.cycle!=="V2621"||d.sourceSha256!==m.source_sha256||d.pdfPageCount!==1654||
       d.safeForActualNavigation!==false||!Array.isArray(d.pages)||d.pages.length!==4)
      throw Error("OICK source/cycle mismatch");
    const staged=new Map();
    for(const row of d.pages){
      const page=Number(row.page),chart=charts.find(c=>c.airport==="OICK"&&Number(c.page)===page);
      const key=chart?["OICK",String(chart.category).toUpperCase(),String(chart.chart_number).toUpperCase(),String(chart.name).toUpperCase()].join("|"):"";
      if(!identities.has(page)||staged.has(page)||georefByPage.has(page)||row.airport!=="OICK"||
         row.sourceFingerprint!==identities.get(page)||row.chartKey!==key||
         !Array.isArray(row.regions)||row.regions.length!==(page===221?2:1))
        throw Error("OICK V2 chart identity/immutability check failed "+page);
      const regional=[];
      for(const entry of row.regions){
        const item=entry?.model,validation=item?.validation;
        if(!entry.id||item?.page!==page||item?.airport!=="OICK"||
           item?.chartKey!==key||item?.sourceFingerprint!==identities.get(page)||
           validation?.v2Region!==entry.id||validation?.qaTestOnly!==true||
           validation?.notApprovedForNavigation!==true)
          throw Error("OICK V2 source region not approved for QA "+page);
        const model=makeGeoModel(item);
        if(!model)throw Error("OICK V2 bad calibration "+page+"/"+entry.id);
        regional.push({id:entry.id,model});
      }
      if(page===221&&(regional[0].id!=="parking_apron_inset"||
         !regional.some(r=>r.id==="main_adc"&&r.model.excluded.length)))
        throw Error("OICK ADC requires independently calibrated parking and masked main chart");
      staged.set(page,regional.length===1?regional[0].model:{...regional[0].model,regions:regional});
    }
    if(manifest!==m||staged.size!==4||[...staged.keys()].some(page=>georefByPage.has(page)))return;
    for(const [page,model] of staged)georefByPage.set(page,model);
    console.info("OICK V2 simulator georeferencing active (not for actual navigation)",[...staged.keys()]);
  }catch(error){console.warn("OICK V2 georefs skipped; prior maps untouched",error)}
}
async function loadIndependentAirportRegionGeorefs(m){
  // Page 383 has two independent PDF-to-WGS84 regions: Cargo and Salam.
  // OIII page 432 has a large parking plan and a separately scaled Apron 5
  // inset. These airport models MUST load independently: Cargo failing must
  // never erase OIII parking, or vice versa.
  try{
    const response=await fetch("./data/airport-region-georef-v2621.json?v=oiie-o3-multiregion-r2",{cache:"no-store"});
    if(!response.ok)throw Error("region georef HTTP "+response.status);
    const payload=await response.json();
    if(payload.schemaVersion!==1||payload.type!=="MULTI_REGION_GEOREFERENCE"||
      payload.source?.sha256!==m.source_sha256||
      String(payload.source?.cycle)!==String(m.cycle)||payload.source.pdfPageCount!==1654)
      throw Error("Region source/cycle mismatch");
    const get=(id,airport,page)=>payload.regions?.find(r=>r.id===id&&r.airport===airport&&r.page===page);
    const cargo=georefByPage.get(383);
    const salam=get("SALAM_APRON_3","OIIE",383);
    if(cargo&&cargo.excluded?.length&&cargo.page===383&&
       cargo.width===612&&cargo.height===792&&salam){
      const salModel=makeGeoModel(salam),mask=cargo.excluded[0];
      if(salModel&&geoBoundsContains(mask,salModel.bounds.left,salModel.bounds.top)&&
         geoBoundsContains(mask,salModel.bounds.right,salModel.bounds.bottom)){
        // Cargo is the existing approved model, never overwrite its source
        // transform. resolveGeoRegion chooses Cargo or Salam in geographic
        // space, then checks the region's PDF crop boundaries.
        georefByPage.set(383,{...cargo,regions:[
          {id:"CARGO_APRON_2",model:cargo},
          {id:"SALAM_APRON_3",model:salModel}
        ]});
      }else console.warn("OIIE Salam geo control points or independent crop invalid");
    }else console.warn("OIIE approved Cargo model or Salam dataset unavailable; retained existing chart georef");

    // Crucial: this is a separate gate, never dependent on OIIE being valid.
    const main=get("OIII_PARKING_MAIN","OIII",432),
      inset=get("OIII_APRON_5_INSET","OIII",432);
    if(main&&inset){
      const mainModel=makeGeoModel(main),insetModel=makeGeoModel(inset),
        existing=georefByPage.get(432);
      if(mainModel&&insetModel){
        if(existing&&!Array.isArray(existing.regions)){
          // Keep a previously approved single-page model instead of silently
          // replacing it with this additional source-grid reconstruction.
          console.info("OIII parking pre-existing georef preserved");
        }else{
          georefByPage.set(432,{...mainModel,regions:[
            {id:"OIII_APRON_5_INSET",model:insetModel},
            {id:"OIII_PARKING_MAIN",model:mainModel}
          ]});
        }
      }else console.warn("OIII parking grid points invalid; no guessed transform loaded");
    }else console.warn("OIII parking georeference region data unavailable");
  }catch(e){console.warn("Airport multi-region georefs failed; existing models preserved:",e)}
}

// Fail closed unless exact AIRAC, PDF SHA, index chart keys and schematic
// QA metadata match. NEVER overwrite any approved chart georeference.
async function loadOiciRouteOnlyFlightQa(m){
  // Disabled by owner in V2621; remove any prior in-memory models as well.
  oiciRouteQaPages.clear();
  oiciRouteModule=null;
  for(const page of OICI_DISABLED_GEOREF_PAGES)georefByPage.delete(page);
}
// Owner rule: never replace a loaded stable airport reference set with an
// empty or incomplete response. Exact V2621 published OIGG records are locked.
const OIGG_PROTECTED_PAGES_V2621=new Set([
  309,310,311,312,313,314,315,316,317,318,319,320,321,322,
  324,326,327,328,329,330,331,332,333,334,335
]);
function validBaseGeorefCandidate(root,candidate,activeManifest){
  if(!root||!(candidate instanceof Map)||root.version!==2||candidate.size===0)return false;
  // A stale offline AIRAC response must NEVER supersede the current chart set.
  if(root.source?.chartDataVersion!==activeManifest?.version||
     root.source?.sha256!==activeManifest?.source_sha256)return false;
  if(root.source?.chartDataVersion==="V2621"){
    if(activeManifest?.version!=="V2621"||
       root.source.sha256!==activeManifest.source_sha256||
       !Array.isArray(root.charts)||root.charts.length<807||
       ![...OIGG_PROTECTED_PAGES_V2621].every(page=>candidate.has(page)))return false;
  }
  return true;
}
function preservePreviouslyPublishedGeorefs(oldMap,candidate){
  // No existing reference can vanish due to a transient request,
  // partially parsed dataset or an optional loader.
  const merged=new Map(candidate);
  for(const [page,model] of oldMap){
    if(OICI_DISABLED_GEOREF_PAGES.has(page))continue; // explicit owner exception
    if(!merged.has(page))merged.set(page,model);
  }
  return merged;
}

function buildGeorefIndex(root){
  const map=new Map();
  if(!root||root.version!==2||root.coordinateSystem!=="WGS84"||root.coordinateSpace!=="pdf_points"||root.origin!=="top_left")return map;
  (Array.isArray(root.charts)?root.charts:[]).forEach(item=>{
    if(root.source?.chartDataVersion==="V2621"&&OICI_DISABLED_GEOREF_PAGES.has(Number(item.page)))return;
    const model=makeGeoModel(item);
    if(model&&!map.has(model.page))map.set(model.page,model);
  });
  return map;
}
function hideAircraftMarker(){
  const m=$("#aircraftMarker"); if(m)m.classList.remove("visible");
  if(aircraftFollowEnabled)cancelAircraftFollow();
  else updateAircraftFollowControl();
}
function renderedGeoHeading(model,lat,heading,canvas){
  if(!Number.isFinite(heading))return 0;
  if(model?.routeOnly)return oiciRouteModule?.headingOiciRoute(model,lat,Number(lastPosition?.lon),heading,canvas.clientWidth,canvas.clientHeight)||0;
  if(Array.isArray(model?.regions)){
    const active=resolveGeoRegion(model,Number(lastPosition?.lat),Number(lastPosition?.lon));
    if(!active)return 0;
    model=active.model;
  }
  if(model?.routeCorrection){
    const lon=Number(lastPosition?.lon),theta=heading*Math.PI/180;
    const cosLat=Math.cos(lat*Math.PI/180);
    if(Number.isFinite(lon)&&Math.abs(cosLat)>1e-8){
      const p=projectGeoRaw(model,lat,lon);
      const q=projectGeoRaw(model,lat+0.0001*Math.cos(theta),
                             lon+0.0001*Math.sin(theta)/cosLat);
      if(p&&q){
        const dx=(q.x-p.x)*canvas.clientWidth/model.width;
        const dy=(q.y-p.y)*canvas.clientHeight/model.height;
        if(Math.hypot(dx,dy)>1e-8)return Math.atan2(dx,-dy)*180/Math.PI;
      }
    }
  }
  const r=Math.PI/180,cosLat=Math.cos(lat*r);
  if(Math.abs(cosLat)<1e-8)return 0;
  const east=Math.sin(heading*r)/cosLat,north=Math.cos(heading*r);
  const dx=(model.xLon*east+model.xLat*north)*canvas.clientWidth/model.width;
  const dy=(model.yLon*east+model.yLat*north)*canvas.clientHeight/model.height;
  if(!Number.isFinite(dx)||!Number.isFinite(dy)||Math.hypot(dx,dy)<1e-8)return 0;
  return Math.atan2(dx,-dy)/r;
}
function setPositionStatus(state,text,detail=""){
  const btn=$("#positionStatusBtn");
  if(!btn)return;
  if(selectedChart && oiciRouteQaPages.has(Number(selectedChart.page))){
    state="warning";text=(text||"GPS")+" · ROUTE QA";
    detail="NOT TO SCALE. Route-centerline simulator flight QA only. Not for actual navigation. "+(detail||"");
  }
  if(state==="off"||state==="waiting"||state==="error")text="POS OFF";
  if(selectedChart && selectedChart.airport!=="OIII" && experimentalGeorefPages.has(Number(selectedChart.page))){
    state="warning";text=(text||"GPS")+" · GEOREF";
    detail=selectedChart.airport==="OIIE"&&[376,386,388].includes(Number(selectedChart.page))?
      "OIIE V2621 SID/ILS SOURCE GRID & IKA/RUS GEOREFERENCE QA · SIMULATOR ONLY · NOT FOR ACTUAL NAVIGATION. "+(detail||""):
      selectedChart.airport==="OIGG"&&[307,308].includes(Number(selectedChart.page))?
      "OIGG KOBUB LOCAL GEO QA r3 · PRINTED GRID CONFLICT REMAINS · SIMULATOR ONLY · NOT FOR NAVIGATION. "+(detail||""):
      "GEOREFERENCE · INDEPENDENT AIP QA PENDING · NOT FOR NAVIGATION. "+(detail||"");
  }
  if(selectedChart?.airport==="OICK"&&[218,219,221,223].includes(Number(selectedChart.page))&&
     !["off","waiting","error"].includes(state)){
    state="warning";text=(text||"GPS")+" · GEO QA";
    detail="V2621 OICK SIMULATOR GEOREFERENCE QA ONLY · NOT FOR ACTUAL NAVIGATION. "+(detail||"");
  }
  btn.dataset.state=state||"off";
  btn.title=detail?(text+" · "+detail):(text||"Position status");
  btn.setAttribute("aria-label",text||"Position status");
  const label=btn.querySelector(".position-status-label");
  if(label)label.textContent=text||"GPS";
  btn.dataset.detail=detail||"";
  if(IS_UNIFIED_EFB_EMBED){
    const info=$("#jpUnifiedChartStatus");
    if(info){
      info.dataset.state=state||"off";info.dataset.position=text||"POS OFF";
      const message=$("#jpUnifiedPositionDetail");if(message)message.textContent=detail||text||"Position unavailable";
      refreshUnifiedChartStatus();
    }
  }
}
function chartHasGeoref(){
  return !!(selectedChart&&georefByPage.get(Number(selectedChart.page)));
}
function refreshPositionStatus(){
  // Show source-agnostic states; connection source remains visible in details.
  const source=activePositionSource==="gps"?"DEVICE GPS":
    activePositionSource==="fsx"?"FSX":
    activePositionSource==="xplane"?"X-PLANE":activePositionSource==="unified"?"UNIFIED SIMULATOR":"SIMULATOR";
  const from="Source: "+source+". "+(activePositionSource==="unified"?"SIMULATOR ONLY — NOT FOR ACTUAL NAVIGATION. ":"");
  if(!activePositionSource){
    setPositionStatus("off","POS OFF","No position source selected.");
    return;
  }
  if(!lastPosition){
    setPositionStatus("waiting","POS OFF",from+"Waiting for a live position fix.");
    return;
  }
  const model=selectedChart&&georefByPage.get(Number(selectedChart.page));
  if(!selectedChart){
    if(activePositionSource==="unified")setPositionStatus("live","SIM LIVE",from+"Position is live. Open a chart to display the aircraft.");
    else setPositionStatus("live","POS LIVE",from+"Position is live. Open a chart to display the aircraft.");
    return;
  }
  if(!model){
    setPositionStatus("warning","NO GEOREF",from+"Position is live, but this chart has no valid georeference.");
    return;
  }
  const p=projectGeo(model,Number(lastPosition.lat),Number(lastPosition.lon));
  if(!p){
    setPositionStatus("outside","OUTSIDE CHART",from+"Position is live, but outside the mapped chart area.");
    return;
  }
  const acc=Number.isFinite(lastPosition.accuracy)?(" • ±"+Math.round(lastPosition.accuracy)+" m"):"";
  const region=model.regions?resolveGeoRegion(model,Number(lastPosition.lat),Number(lastPosition.lon)):null;
  if(region&&region.region!=="CARGO_APRON_2"&&selectedChart?.airport!=="OIII"){
    setPositionStatus("warning","GEOREF QA"+acc,
      from+"PDF printed-grid regional model for simulator QA only; independent positioning validation pending.");
    return;
  }
  if(activePositionSource==="unified")setPositionStatus("live","SIM LIVE"+acc,from+"Position is live and inside this chart.");
  else setPositionStatus("live","POS LIVE"+acc,from+"Position is live and inside this chart.");
}
// Center aircraft at 150% and follow it as live simulator/GPS positions change.
// Transform origin is 50% 0, while the PDF canvas sits centered horizontally in the stage.
// Find Me uses the current real chart projection. Never guess a position on
// charts without usable georeferencing or when the aircraft is outside the chart.
const FIND_ME_ZOOM=1.5;
function currentFindMeTarget(){
  const stage=$("#pdfStage"),layer=$("#chartTransformLayer"),canvas=$("#pdfCanvas");
  const model=selectedChart&&georefByPage.get(Number(selectedChart.page));
  if(!stage||!layer||!canvas||!model||!lastPosition||!canvas.clientWidth||!canvas.clientHeight
     ||!stage.clientWidth||!stage.clientHeight)return null;
  const p=projectGeo(model,Number(lastPosition.lat),Number(lastPosition.lon));
  if(!p)return null;
  const x=p.x/model.width*canvas.clientWidth;
  const y=p.y/model.height*canvas.clientHeight;
  return {
    panX:FIND_ME_ZOOM*(layer.offsetWidth/2-x),
    panY:stage.clientHeight/2-FIND_ME_ZOOM*y
  };
}
function updateAircraftFollowControl(){
  const btn=$("#aircraftFollowBtn");
  if(!btn)return;
  const ready=!!currentFindMeTarget();
  btn.disabled=!ready;
  btn.classList.toggle("following",aircraftFollowEnabled&&ready);
  btn.setAttribute("aria-pressed",String(aircraftFollowEnabled&&ready));
  btn.setAttribute("aria-label",aircraftFollowEnabled&&ready?
    "Find Me: following aircraft. Tap to stop":"Find Me: smoothly center aircraft at 150% and follow");
  btn.title=ready?
    (aircraftFollowEnabled?"Following aircraft · Tap to stop":"Find Me · Smooth centering at 150%"):
    "A live position inside this georeferenced chart is required";
  // The visible button name must stay Find Me in both states.
  const label=btn.querySelector(".aircraft-follow-label");
  if(label)label.textContent="Find Me";
}
function cancelFollowFrames(){
  if(findMeAnimation){
    cancelAnimationFrame(findMeAnimation.raf);
    findMeAnimation=null;
  }
  if(followTrackingFrame){
    cancelAnimationFrame(followTrackingFrame);
    followTrackingFrame=0;
  }
  followTrackingTime=0;
}
function cancelAircraftFollow(){
  cancelFollowFrames();
  if(!aircraftFollowEnabled)return;
  aircraftFollowEnabled=false;
  updateAircraftFollowControl();
}
function beginFindMeTransition(){
  if(!aircraftFollowEnabled)return;
  cancelFollowFrames();
  const target=currentFindMeTarget();
  if(!target){cancelAircraftFollow();return}
  const reduceMotion=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  if(reduceMotion){
    chartZoom=FIND_ME_ZOOM;chartPanX=target.panX;chartPanY=target.panY;
    paintChartTransform();
    scheduleChartDetail();
    return;
  }
  const startZoom=chartZoom,startX=chartPanX,startY=chartPanY;
  const travel=Math.hypot(target.panX-startX,target.panY-startY);
  const duration=Math.max(680,Math.min(1380,
    720+travel*.17+Math.abs(FIND_ME_ZOOM-startZoom)*200));
  const anim={start:performance.now(),duration,raf:0};
  findMeAnimation=anim;
  const tick=(now)=>{
    if(findMeAnimation!==anim||!aircraftFollowEnabled)return;
    const destination=currentFindMeTarget();
    if(!destination){cancelAircraftFollow();return}
    const t=Math.max(0,Math.min(1,(now-anim.start)/duration));
    // Smoothstep: zero initial/final velocity. Pan and zoom share one timeline.
    const eased=t*t*(3-2*t);
    chartZoom=startZoom+(FIND_ME_ZOOM-startZoom)*eased;
    chartPanX=startX+(destination.panX-startX)*eased;
    chartPanY=startY+(destination.panY-startY)*eased;
    paintChartTransform();
    if(t<1){
      anim.raf=requestAnimationFrame(tick);
    }else{
      findMeAnimation=null;
      scheduleChartDetail();
      // Any new live GPS/simulator fix is picked up by smooth FOLLOW tracking.
      updateAircraftMarker();
    }
  };
  anim.raf=requestAnimationFrame(tick);
}
function trackAircraftFrame(now){
  followTrackingFrame=0;
  if(!aircraftFollowEnabled||findMeAnimation)return;
  const target=currentFindMeTarget();
  if(!target){cancelAircraftFollow();return}
  const dt=followTrackingTime?Math.min(80,Math.max(1,now-followTrackingTime)):16;
  followTrackingTime=now;
  // Fast-damped camera movement keeps the arrow essentially centered while
  // avoiding one-frame jumps whenever the simulator reports a new position.
  const blend=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches?
    1:(1-Math.exp(-dt/80));
  const dx=target.panX-chartPanX,dy=target.panY-chartPanY;
  chartZoom=FIND_ME_ZOOM;
  chartPanX=Math.abs(dx)<.18?target.panX:chartPanX+dx*blend;
  chartPanY=Math.abs(dy)<.18?target.panY:chartPanY+dy*blend;
  paintChartTransform();
  if(chartDetail.quality<1.6*chartZoom)scheduleChartDetail(280);
  if(Math.abs(target.panX-chartPanX)>.18||Math.abs(target.panY-chartPanY)>.18){
    followTrackingFrame=requestAnimationFrame(trackAircraftFrame);
  }else followTrackingTime=0;
}
function followAircraftAt(model,p,canvas){
  if(!aircraftFollowEnabled||findMeAnimation)return;
  if(!followTrackingFrame){
    followTrackingTime=0;
    followTrackingFrame=requestAnimationFrame(trackAircraftFrame);
  }
}
function ensureAircraftFollowControl(){
  if(IS_UNIFIED_EFB_EMBED){$("#aircraftFollowBtn")?.remove();return}
  const stage=$("#pdfStage");
  if(!stage)return;
  let btn=$("#aircraftFollowBtn");
  if(!btn){
    btn=document.createElement("button");
    btn.id="aircraftFollowBtn";
    btn.type="button";
    btn.className="aircraft-follow-btn";
    btn.innerHTML='<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 1.8v5 M12 17.2v5 M1.8 12h5 M17.2 12h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/></svg><span class="aircraft-follow-label">Find Me</span>';
    for(const type of ["pointerdown","pointermove","pointerup","pointercancel"])
      btn.addEventListener(type,e=>e.stopPropagation());
    btn.addEventListener("click",e=>{
      e.preventDefault();e.stopPropagation();
      if(btn.disabled)return;
      if(aircraftFollowEnabled)cancelAircraftFollow();
      else{
        aircraftFollowEnabled=true;
        updateAircraftFollowControl();
        beginFindMeTransition();
      }
    });
    stage.appendChild(btn);
  }
  updateAircraftFollowControl();
}
function updateTaxiDeviationClass(marker,pos){
  const deviation=window.JEPPIRAN_TAXI?.routeDeviationMeters?.(pos);
  if(!Number.isFinite(deviation)){
    taxiOffRouteCount=0;taxiOffRouteActive=false;
  }else if(deviation>45){
    taxiOffRouteCount=Math.min(3,taxiOffRouteCount+1);
    if(taxiOffRouteCount>=2)taxiOffRouteActive=true;
  }else if(deviation<30){
    taxiOffRouteCount=0;taxiOffRouteActive=false;
  }
  marker.classList.toggle("off-route",taxiOffRouteActive);
  marker.title=taxiOffRouteActive?"OFF ROUTE · SIMULATOR QA ONLY":"Aircraft position";
}
// OWNER LOCK 2026-10-12: approved thin-outline magenta arrow + soft double pulse.
// Shape/appearance and screen size: docs/design/AIRCRAFT_MARKER_LOCK_V1.md.
function aircraftMarkerMarkup(){
  return '<span class="aircraft-halo"></span><span class="aircraft-pulse"></span><span class="aircraft-pulse aircraft-pulse-second"></span><svg class="aircraft-heading-arrow" viewBox="-24 -24 48 48" aria-hidden="true"><path class="aircraft-arrow-white" d="M0-21 L11 15 L0 8 L-11 15 Z"/><path class="aircraft-arrow-black" d="M0-21 L11 15 L0 8 L-11 15 Z"/></svg>';
}
function updateAircraftMarker(){
  const canvas=$("#pdfCanvas"),chart=selectedChart,pos=lastPosition;
  if(!canvas||!chart||!pos){hideAircraftMarker();refreshPositionStatus();return}
  const model=georefByPage.get(Number(chart.page));
  if(!model){hideAircraftMarker();refreshPositionStatus();return}
  const p=projectGeo(model,Number(pos.lat),Number(pos.lon));
  if(!p){hideAircraftMarker();refreshPositionStatus();return}
  const wrap=$("#chartTransformLayer")||canvas.parentElement;
  let marker=$("#aircraftMarker");
  if(!marker){
    marker=document.createElement("div");
    marker.id="aircraftMarker";
    marker.className="aircraft-marker";
    marker.innerHTML=aircraftMarkerMarkup();
    wrap.appendChild(marker);
  }else if(marker.parentElement!==wrap){
    wrap.appendChild(marker);
  }
  const x=p.x/model.width*canvas.clientWidth;
  const y=p.y/model.height*canvas.clientHeight;
  marker.style.left=x+"px";marker.style.top=y+"px";
  const direction=IS_UNIFIED_EFB_EMBED?(Number.isFinite(pos.heading)?pos.heading:pos.track):Number(pos.heading);
  marker.style.setProperty("--aircraft-heading",renderedGeoHeading(model,Number(pos.lat),direction,canvas)+"deg");
  // Position still paints the approved halo when both true directions are
  // unavailable; never present a made-up north-pointing aircraft arrow.
  if(IS_UNIFIED_EFB_EMBED){const arrow=marker.querySelector(".aircraft-heading-arrow");if(arrow)arrow.style.visibility=Number.isFinite(direction)?"":"hidden";}
  marker.classList.add("visible");
  updateTaxiDeviationClass(marker,pos);
  if(aircraftFollowEnabled)followAircraftAt(model,p,canvas);
  updateAircraftFollowControl();
  refreshPositionStatus();
}

let pdfRenderToken=0,currentPdfUrl="";
let chartSlideDocument=null,chartSlideDocumentUrl="",chartSlideDocumentEpoch=0;
const chartSlidePreviews=new Map();
let activeChartSlide=null;
// PDF detail is re-rendered from the original vector PDF at the settled zoom.
// Pixel dimensions may change; the canvas CSS size and georeferenced chart
// coordinates must NEVER change when the new bitmap is installed.
const chartDetail={page:null,quality:0,request:0,timer:0,task:null};
function cancelChartDetail(){
  chartDetail.request++;
  if(chartDetail.timer){clearTimeout(chartDetail.timer);chartDetail.timer=0;}
  if(chartDetail.task){try{chartDetail.task.cancel()}catch(_){} chartDetail.task=null;}
}
function scheduleChartDetail(delay=200){
  if(!chartDetail.page||!selectedChart||!$("#pdfCanvas"))return;
  const request=++chartDetail.request;
  if(chartDetail.timer)clearTimeout(chartDetail.timer);
  if(chartDetail.task){try{chartDetail.task.cancel()}catch(_){} chartDetail.task=null;}
  chartDetail.timer=setTimeout(()=>{chartDetail.timer=0;void renderChartDetail(request)},delay);
}
async function renderChartDetail(request){
  const page=chartDetail.page,canvas=$("#pdfCanvas");
  if(!page||!canvas||request!==chartDetail.request)return;
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(w<50||h<50)return;
  const memoryConstrained=matchMedia("(pointer:coarse)").matches||innerWidth<750;
  const maxPixels=memoryConstrained?16000000:30000000;
  const nativeDensity=Math.max(1.65,Math.min(devicePixelRatio||1,2));
  const targetDensity=Math.min(4.8,Math.max(nativeDensity,chartZoom*nativeDensity),
    Math.sqrt(maxPixels/(w*h)),8192/Math.max(w,h));
  if(targetDensity<=chartDetail.quality+0.13)return;
  const basis=page.getViewport({scale:1});
  const viewport=page.getViewport({scale:(w/basis.width)*targetDensity});
  const next=document.createElement("canvas");
  next.width=Math.max(1,Math.ceil(viewport.width));
  next.height=Math.max(1,Math.ceil(viewport.height));
  let task=null;
  try{
    task=page.render({canvasContext:next.getContext("2d",{alpha:false}),viewport});
    chartDetail.task=task;
    await task.promise;
    if(request!==chartDetail.request||chartDetail.page!==page||
       $("#pdfCanvas")!==canvas)return;
    // A single instantaneous bitmap replacement keeps existing DOM listeners,
    // aircraft markers, CDFA/TAXI overlays, chart tree and pan offset intact.
    canvas.width=next.width;canvas.height=next.height;
    canvas.getContext("2d",{alpha:false}).drawImage(next,0,0);
    chartDetail.quality=targetDensity;
  }catch(error){
    if(error?.name!=="RenderingCancelledException")
      console.warn("High-resolution chart detail unavailable",error);
  }finally{
    if(chartDetail.task===task)chartDetail.task=null;
    next.width=0;next.height=0;
  }
}

async function pdfJs(){
  if(window.pdfjsLib)return window.pdfjsLib;
  try{
    const mod=await import("./vendor/pdf.min.mjs");
    mod.GlobalWorkerOptions.workerSrc="./vendor/pdf.worker.min.mjs";
    return mod;
  }catch(e){throw new Error("PDF renderer could not load. Connect once to initialize the web app.");}
}
function chartCacheSupported(){
  return typeof window!=="undefined" && !!window.caches && typeof window.caches.open==="function";
}
async function getPdfBytes(url,save=true){
  let cache=null,res=null;
  if(chartCacheSupported()){
    try{
      cache=await window.caches.open("jeppiran-chart-pdfs-v2621-printclean-3");
      const info=manifest?.airports?.[selectedAirport];
      if(window.JeppIranOffline?.getPdfResponse){
        res=await window.JeppIranOffline.getPdfResponse(url,info?.sha256);
      }
      // Pre-auto-sync installs may have legacy PDFs. Check their published SHA
      // before using them so an older chart is never mistaken for the new cycle.
      if(!res){
        const oldPdf=await cache.match(url);
        if(oldPdf&&info?.sha256&&window.crypto?.subtle){
          const bytes=await oldPdf.clone().arrayBuffer();
          const digest=await crypto.subtle.digest("SHA-256",bytes);
          const hex=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
          if(hex===info.sha256.toLowerCase())res=oldPdf;
        }else if(oldPdf&&!info?.sha256){res=oldPdf;}
      }
    }catch(_){
      cache=null;
    }
  }
  if(!res){
    try{
      res=await fetch(url,{mode:"cors",cache:"no-store"});
    }catch(_){
      throw new Error("This airport PDF is not accessible offline. Reconnect to the internet, open Settings → Go Offline, wait for READY OFFLINE, then tap Verify Offline.");
    }
    if(!res.ok){
      if(res.status===503)
        throw new Error("This airport PDF has not been saved on this iPad. Connect to the internet, open Settings → Go Offline, then Verify Offline.");
      throw new Error("PDF download failed (HTTP "+res.status+"). Reconnect and retry, or use Settings → Go Offline.");
    }
    if(save&&cache){
      try{await cache.put(url,res.clone())}catch(_){}
    }
  }
  return new Uint8Array(await res.arrayBuffer());
}
async function renderSelectedPdf(c){
  const token=++pdfRenderToken;
  cancelChartDetail();chartDetail.page=null;chartDetail.quality=0;
  // A reassigned airport diagram remains at its immutable source PDF page.
  // Using the destination-airport PDF here would display an unrelated chart.
  const pdfIcao=c.airport;
  const info=manifest?.airports?.[pdfIcao];
  if(!info||Number(info.global_pages?.[Number(c.pdf_page)-1])!==Number(c.page))
    throw new Error("Source chart/PDF identity mismatch for "+selectedAirport+" / "+c.page);
  currentPdfUrl="./charts/"+encodeURIComponent(info.file||pdfIcao+".pdf");
  if(chartCacheSupported()){
    $("#offlinePdfBtn").disabled=false;
    setOfflineButtonLabel("Save Offline");
    $("#offlinePdfBtn").title="Save this airport PDF for offline use";
  }else{
    $("#offlinePdfBtn").disabled=true;
    setOfflineButtonLabel("Online");
    $("#offlinePdfBtn").title="Offline browser cache is unavailable in Local Simulator Mode";
  }
  const stage=$("#pdfStage");
  stage.innerHTML='<div class="pdf-loading">Loading chart…</div><div class="pdf-canvas-wrap"><div id="chartTransformLayer" class="chart-transform-layer"><canvas id="pdfCanvas"></canvas></div></div>';
  ensureAircraftFollowControl();
  showPublishedExperimentalGeorefNotice();
  const url=currentPdfUrl;
  let doc=chartSlideDocumentUrl===url?chartSlideDocument:null;
  if(!doc){
    const lib=await pdfJs(),bytes=await getPdfBytes(url,true);
    if(token!==pdfRenderToken)return;
    doc=await lib.getDocument({data:bytes}).promise;
    if(token!==pdfRenderToken)return;
    chartSlideDocument=doc;chartSlideDocumentUrl=url;
    chartSlideDocumentEpoch++;
    chartSlidePreviews.clear();
  }
  const pageNo=Math.max(1,Math.min(doc.numPages,Number(c.pdf_page)||1));
  const page=await doc.getPage(pageNo);
  if(token!==pdfRenderToken)return;
  const wrap=stage.querySelector(".pdf-canvas-wrap"), canvas=$("#pdfCanvas");
  const base=page.getViewport({scale:1});
  const available=Math.max(320,stage.clientWidth-4);
  // A moderately sharp first paint; further PDF-vector detail is rendered
  // only after zoom settles, without allocating enormous canvases on load.
  const dpr=Math.min(2.5,Math.max(1.6,window.devicePixelRatio||1));
  const cssScale=available/base.width;
  const viewport=page.getViewport({scale:cssScale*dpr});
  canvas.width=Math.floor(viewport.width); canvas.height=Math.floor(viewport.height);
  canvas.style.width=Math.floor(viewport.width/dpr)+"px"; canvas.style.height=Math.floor(viewport.height/dpr)+"px";
  const layer=$("#chartTransformLayer");
  layer.style.width=canvas.style.width; layer.style.height=canvas.style.height;
  chartZoom=DEFAULT_CHART_ZOOM;chartPanX=0;chartPanY=0;stage.scrollTop=0;
  await page.render({canvasContext:canvas.getContext("2d",{alpha:false}),viewport}).promise;
  if(token!==pdfRenderToken)return;
  chartDetail.page=page;chartDetail.quality=dpr;
  stage.querySelector(".pdf-loading")?.remove();
  applyChartTransform();
  updateAircraftMarker();
  window.dispatchEvent(new CustomEvent("jeppiran-chart-rendered",{detail:{page:Number(c.page)}}));
  // An adjacent page is decoded before the user swipes, eliminating the
  // blank flash of a PDF loading screen during interactive transitions.
  const epoch=chartSlideDocumentEpoch;
  setTimeout(()=>{if(epoch===chartSlideDocumentEpoch&&selectedChart===c)warmAdjacentChartSlides()},60);
}
function airportChartSequence(){
  return charts.filter(c=>displayAirportCode(c)===selectedAirport)
    .sort((a,b)=>Number(a.page)-Number(b.page));
}
// Interactive chart paging: exactly track the finger (no synthesized
// scrolling velocity). Reversing the finger returns the CURRENT chart.
function adjacentChart(delta){
  if(!selectedChart||!selectedAirport)return null;
  const seq=airportChartSequence();
  const idx=seq.findIndex(c=>Number(c.page)===Number(selectedChart.page));
  const next=idx>=0?(seq[idx+delta]||null):null;
  // Swipe previews use a single PDF document; never preview another airport's source PDF.
  return next && next.airport===selectedChart.airport?next:null;
}
function chartSlideKey(c,width){
  return (c.pdf_page||c.page)+":"+Math.round(width);
}
async function createChartSlidePreview(c,doc=chartSlideDocument,epoch=chartSlideDocumentEpoch){
  const stage=$("#pdfStage");
  if(!doc||!c||!stage||epoch!==chartSlideDocumentEpoch)return null;
  const width=Math.max(1,stage.clientWidth);
  const key=chartSlideKey(c,width);
  const cached=chartSlidePreviews.get(key);
  if(cached)return cached;
  try{
    const page=await doc.getPage(Math.max(1,Number(c.pdf_page)||1));
    if(epoch!==chartSlideDocumentEpoch)return null;
    const basis=page.getViewport({scale:1});
    // PDF tiles stay legible while moving but do not consume 3x DPR memory.
    const scale=(Math.max(1,width-4)/basis.width)*Math.min(devicePixelRatio||1,1.65);
    const viewport=page.getViewport({scale});
    const canvas=document.createElement("canvas");
    canvas.width=Math.max(1,Math.ceil(viewport.width));
    canvas.height=Math.max(1,Math.ceil(viewport.height));
    canvas.style.width=(viewport.width/Math.min(devicePixelRatio||1,1.65))+"px";
    canvas.style.height=(viewport.height/Math.min(devicePixelRatio||1,1.65))+"px";
    await page.render({canvasContext:canvas.getContext("2d",{alpha:false}),viewport}).promise;
    if(epoch!==chartSlideDocumentEpoch)return null;
    chartSlidePreviews.set(key,canvas);
    // Keep the current and adjacent pages only; no unbounded canvas cache.
    if(chartSlidePreviews.size>5)chartSlidePreviews.delete(chartSlidePreviews.keys().next().value);
    return canvas;
  }catch(error){console.warn("Adjacent chart preview unavailable",error);return null}
}
function warmAdjacentChartSlides(){
  if(!chartSlideDocument||!selectedChart)return;
  const doc=chartSlideDocument,epoch=chartSlideDocumentEpoch;
  for(const delta of [-1,1]){
    const c=adjacentChart(delta);
    if(c)createChartSlidePreview(c,doc,epoch).catch(()=>{});
  }
}
function chartSwipePanel(canvas,scrollOffset=0,{zoom=chartZoom,panX=0,panY=0}={}){
  const panel=document.createElement("div");
  panel.className="jp-chart-swipe-panel";
  const inner=document.createElement("div");
  inner.className="jp-chart-swipe-paper";
  const copy=document.createElement("canvas");
  // The live PDF may have a 30MP zoom-detail bitmap. Swipe snapshots use
  // a bounded temporary copy, never another full-resolution allocation.
  const ratio=Math.min(1,Math.sqrt(6500000/Math.max(1,canvas.width*canvas.height)));
  copy.width=Math.max(1,Math.round(canvas.width*ratio));
  copy.height=Math.max(1,Math.round(canvas.height*ratio));
  copy.style.width=canvas.style.width||canvas.clientWidth+"px";
  copy.style.height=canvas.style.height||canvas.clientHeight+"px";
  copy.style.transformOrigin="50% 0";copy.style.transform="scale("+zoom+")";
  const ctx=copy.getContext("2d",{alpha:false});
  if(ctx)ctx.drawImage(canvas,0,0,copy.width,copy.height);
  inner.style.top=(panY-scrollOffset)+"px";
  inner.style.transform="translateX(calc(-50% + "+panX+"px))";
  inner.appendChild(copy);
  panel.appendChild(inner);
  return panel;
}
// Reversible chart paging runs at the fitted default zoom (100%).
function isChartPagingZoom(){return Math.abs(chartZoom-DEFAULT_CHART_ZOOM)<.015||Math.abs(chartZoom-1)<.015;}
function beginChartSwipe(direction,{fromEdge=false}={}){
  // At normal zoom a horizontal drag pages immediately. When zoomed it must
  // first reach the horizontal PDF boundary AND continue significantly past it.
  if(activeChartSlide||(!fromEdge&&!isChartPagingZoom())||!selectedChart)return null;
  const target=adjacentChart(direction),stage=$("#pdfStage"),current=$("#pdfCanvas");
  if(!target||!current||!stage||!chartSlideDocument)return null;
  const width=stage.clientWidth;
  const shield=document.createElement("div");
  const bounds=stage.getBoundingClientRect();
  shield.style.left=bounds.left+"px";
  shield.style.top=bounds.top+"px";
  shield.style.width=bounds.width+"px";
  shield.style.height=bounds.height+"px";
  shield.className="jp-chart-swipe-shield";
  shield.setAttribute("aria-hidden","true");
  const track=document.createElement("div");
  track.className="jp-chart-swipe-track";
  const here=chartSwipePanel(current,stage.scrollTop,{
    zoom:chartZoom,panX:chartZoom>1.001?chartPanX:0,panY:chartZoom>1.001?chartPanY:0
  });
  const there=document.createElement("div");
  there.className="jp-chart-swipe-panel jp-chart-swipe-neighbor";
  there.style.left=(direction===1?"100%":"-100%");
  const label=document.createElement("span");
  label.className="jp-chart-swipe-loading";
  label.textContent=(displayChartNumber(target)?displayChartNumber(target)+" · ":"")+displayChartName(target);
  there.appendChild(label);
  track.append(here,there);shield.appendChild(track);stage.appendChild(shield);
  const state={shield,track,there,label,stage,dir:direction,target,width,dx:0,
    edgePaging:fromEdge,ready:false,done:false,lastX:0,lastT:0,
    reversing:false,maxAbsDx:0,startedAt:performance.now()};
  activeChartSlide=state;
  const cached=chartSlidePreviews.get(chartSlideKey(target,width));
  const show=canvas=>{
    if(!canvas||activeChartSlide!==state||state.done)return;
    const paper=chartSwipePanel(canvas,0,{zoom:fromEdge?1:chartZoom});
    while(paper.firstChild)there.appendChild(paper.firstChild);
    label.remove();state.ready=true;
  };
  if(cached)show(cached);
  else createChartSlidePreview(target).then(show).catch(()=>{});
  return state;
}
function updateChartSwipe(state,dx,x,time){
  if(!state||state.done)return;
  // Direction is fixed for this gesture. Crossing the start position cancels.
  const clipped=Math.max(-state.width,Math.min(state.width,dx));
  state.dx=state.dir===1?Math.min(0,clipped):Math.max(0,clipped);
  state.maxAbsDx=Math.max(state.maxAbsDx,Math.abs(state.dx));
  // Reversing intentionally before lift cancels the navigation, even if
  // the finger has not returned all the way to its initial position.
  if(state.maxAbsDx-Math.abs(state.dx)>Math.max(18,Math.min(40,state.width*.045)))state.reversing=true;
  if(state.lastT&&time-state.lastT>=4)state.vx=Math.max(-3,Math.min(3,(x-state.lastX)/(time-state.lastT)));
  state.lastX=x;state.lastT=time;
  state.track.style.transform="translate3d("+state.dx+"px,0,0)";
}
function finishChartSwipe(state,canceled){
  if(!state||state.done)return;
  state.done=true;
  const elapsed=performance.now()-state.startedAt;
  // A page changes only after the user visibly drags a substantial portion
  // of the viewport. A quick flick or an accidental short edge swipe must
  // spring back to the current page, regardless of finger velocity.
  const commitDistance=Math.min(360,Math.max(140,state.width*.25));
  const advance=!canceled&&!state.reversing&&
    Math.abs(state.dx)>=commitDistance;
  const destination=advance?-state.dir*state.width:0;
  const remaining=Math.abs(destination-state.dx);
  // Velocity-sensitive coast, still committed only on pointer release.
  const speed=advance?Math.abs(state.vx||0):0;
  const duration=Math.max(115,Math.min(320,145+remaining*.17-speed*35));
  state.track.style.transition="transform "+duration+"ms cubic-bezier(.22,.78,.17,1)";
  requestAnimationFrame(()=>{state.track.style.transform="translate3d("+destination+"px,0,0)"});
  setTimeout(()=>{
    state.shield.remove();
    if(activeChartSlide===state)activeChartSlide=null;
    if(advance&&selectedChart&&state.target.airport===selectedAirport)
      navigateChart(state.dir);
  },duration+35);
}
function cancelChartSwipe(){
  const state=activeChartSlide;
  if(!state)return;
  state.done=true;state.shield.remove();activeChartSlide=null;
}
function navigateChart(delta){
  if(activeChartSlide?.done)return;
  if(!selectedChart||!selectedAirport)return;
  const seq=airportChartSequence();
  const idx=seq.findIndex(c=>Number(c.page)===Number(selectedChart.page));
  const next=idx+delta;
  if(idx<0||next<0||next>=seq.length)return;
  selectChart(seq[next],{keepTreeClosed:true});
}
function chartHorizontalPanLimit(){
  const stage=$("#pdfStage"),layer=$("#chartTransformLayer");
  if(!stage||!layer)return {maxX:0,scrollable:false};
  const w=layer.offsetWidth*chartZoom;
  return {maxX:Math.max(0,(w-stage.clientWidth)/2+80),
    scrollable:w>stage.clientWidth+24};
}
function clampChartPan(){
  const stage=$("#pdfStage"),layer=$("#chartTransformLayer");
  if(!stage||!layer)return;
  const w=layer.offsetWidth*chartZoom,h=layer.offsetHeight*chartZoom;
  if(chartZoom<=1.001){
    // At 100% the viewport uses REAL vertical scrolling. Keeping a
    // transform panY alongside scrollTop caused the apparent locked PDF.
    chartPanX=0;chartPanY=0;
    return;
  }
  const maxX=chartHorizontalPanLimit().maxX;
  const maxY=Math.max(0,h-stage.clientHeight+80);
  chartPanX=Math.max(-maxX,Math.min(maxX,chartPanX));
  chartPanY=Math.max(-maxY,Math.min(80,chartPanY));
}
// OWNER LOCK: cancel the chart's scale exactly, on every animation/pinch frame.
// Position stays in chart coordinates; arrow, outlines and pulse stay screen-sized.
function aircraftMarkerScaleForZoom(zoom){
  const z=Number(zoom);
  return Number.isFinite(z)&&z>0?1/z:1;
}
function paintChartTransform(){
  const layer=$("#chartTransformLayer"),stage=$("#pdfStage");
  if(!layer)return;
  if(stage)stage.style.overflowY=chartZoom<=1.001?"auto":"hidden";
  layer.style.transform="translate3d("+chartPanX+"px,"+chartPanY+"px,0) scale("+chartZoom+")";
  layer.style.setProperty("--marker-inverse-scale",String(aircraftMarkerScaleForZoom(chartZoom)));
  const wrap=stage?.querySelector?.(".pdf-canvas-wrap");
  if(wrap){
    const height=layer.offsetHeight;
    layer.style.marginBottom=chartZoom<1?(-(height*(1-chartZoom)))+"px":"";
  }
  const label=$("#zoomValue");if(label)label.textContent=Math.round(chartZoom*100)+"%";
}
function applyChartTransform(){
  if(!$("#chartTransformLayer"))return;
  if(!aircraftFollowEnabled)clampChartPan();
  paintChartTransform();
  updateAircraftMarker();
}
function setChartZoom(next,{resetPan=false}={}){
  cancelAircraftFollow();
  const stage=$("#pdfStage"),old=chartZoom;
  const savedScroll=stage?.scrollTop||0;
  chartZoom=Math.max(.5,Math.min(4,Number(next)||1));
  if(old<=1.001&&chartZoom>1.001){chartPanY=-savedScroll;if(stage)stage.scrollTop=0;}
  if(resetPan||chartZoom<=1.001){chartPanX=0;chartPanY=0}
  applyChartTransform();
  if(stage&&old>1.001&&chartZoom<=1.001&&!resetPan)
    stage.scrollTop=Math.max(0,-savedScroll);
  if(stage&&resetPan)stage.scrollTop=0;
  scheduleChartDetail();
}
function resetChartView(){setChartZoom(DEFAULT_CHART_ZOOM,{resetPan:true})}
function zoomAround(next,cx,cy){
  cancelAircraftFollow();
  const stage=$("#pdfStage");
  if(!stage){setChartZoom(next);return}
  const old=chartZoom;
  const z=Math.max(.5,Math.min(4,next));
  if(Math.abs(z-old)<0.001)return;
  const savedScroll=old<=1.001?stage.scrollTop:0;
  const restoredScroll=old>1.001&&z<=1.001?Math.max(0,-chartPanY):0;
  if(old<=1.001&&z>1.001){chartPanY=-savedScroll;stage.scrollTop=0;}
  const r=stage.getBoundingClientRect();
  const px=cx-r.left-r.width/2,py=cy-r.top;
  const ratio=z/old;
  chartPanX=px-(px-chartPanX)*ratio;
  chartPanY=py-(py-chartPanY)*ratio;
  chartZoom=z;
  if(chartZoom<=1.001){chartPanX=0;chartPanY=0}
  applyChartTransform();
  if(old>1.001&&chartZoom<=1.001)stage.scrollTop=restoredScroll;
  scheduleChartDetail();
}
$("#zoomOutBtn").addEventListener("click",()=>setChartZoom(chartZoom/1.25));
$("#zoomInBtn").addEventListener("click",()=>setChartZoom(chartZoom*1.25));
$("#zoomResetBtn").addEventListener("click",resetChartView);
// Distinct BACK control returns to airport profile rather than changing the PDF
// or leaving the current app origin through browser history.
$("#chartReturnBtn").addEventListener("click",()=>{
  if(selectedChart)window.jeppiranAndroidBack();
  else if(selectedAirport)selectAirport(selectedAirport);
  else route("home");
});
$("#prevChartBtn").addEventListener("click",()=>navigateChart(-1));
$("#nextChartBtn").addEventListener("click",()=>navigateChart(1));
// Independent PDF inversion: visual filter only, never rewrite PDF pixels, GPS,
// simulator data, CDFA calculations or the locked CDFA table layout.
function setChartInverted(enabled){
  const inverted=!!enabled;
  document.body.classList.toggle("chart-inverted",inverted);
  const btn=$("#chartInvertBtn");
  btn?.setAttribute("aria-pressed",String(inverted));
  btn?.classList.toggle("chart-invert-active",inverted);
  if(btn)btn.title=inverted?"Restore normal chart colors":"Invert chart colors";
  try{localStorage.setItem("jeppiran-chart-inverted",inverted?"1":"0")}catch(_){}
}
setChartInverted(localStorage.getItem("jeppiran-chart-inverted")==="1");
$("#chartInvertBtn").addEventListener("click",()=>setChartInverted(!document.body.classList.contains("chart-inverted")));

// Reversible chart paging at fitted zoom, kinetic horizontal/vertical pan when zoomed,
// and unchanged single/double-tap behavior.
function setupChartGestures(){
  const stage=$("#pdfStage");
  if(!stage||stage.dataset.gestures==="1")return;
  stage.dataset.gestures="1";
  // Browser touch scrolling and manual PDF pan must not fight each other.
  // Chart follows actual finger displacement at 1:1 in both axes.
  stage.style.touchAction="none";
  let tailFrame=0, kineticFrame=0, singleTapTimer=0, recentMove=null, pinched=false;
  let slideGesture=null;
  function cancelKinetic(){if(kineticFrame)cancelAnimationFrame(kineticFrame);kineticFrame=0;}
  function startPanInertia(){
    const sample=recentMove;
    if(!sample||performance.now()-sample.time>85||
       window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    let vx=chartZoom>1.001?Math.max(-3,Math.min(3,sample.vx||0)):0;
    let vy=Math.max(-3,Math.min(3,sample.vy||0));
    if(Math.hypot(vx,vy)<.25)return;
    let previous=performance.now();
    const frame=now=>{
      const dt=Math.min(35,Math.max(1,now-previous));previous=now;
      let progressed=false;
      if(chartZoom>1.001){
        const oldX=chartPanX,oldY=chartPanY;
        chartPanX+=vx*dt;chartPanY+=vy*dt;applyChartTransform();
        progressed=Math.hypot(chartPanX-oldX,chartPanY-oldY)>.05;
        if(Math.abs(chartPanX-oldX)<.05)vx=0;
        if(Math.abs(chartPanY-oldY)<.05)vy=0;
      }else{
        const before=stage.scrollTop;
        stage.scrollTop-=vy*dt;
        progressed=Math.abs(stage.scrollTop-before)>.05;
      }
      const decay=Math.pow(.93,dt/16.67);
      vx*=decay;vy*=decay;
      if(Math.hypot(vx,vy)>.07&&progressed)
        kineticFrame=requestAnimationFrame(frame);
      else kineticFrame=0;
    };
    kineticFrame=requestAnimationFrame(frame);
  }
  function cancelTail(){if(tailFrame)cancelAnimationFrame(tailFrame);tailFrame=0;}
  window.addEventListener("jeppiran-chart-selected",()=>{cancelKinetic();cancelTail()});
  function chartHit(target){
    if(!(target instanceof Element))return false;
    if(target.closest("button,a,input,select,textarea,summary,[role='button'],.taxi-qa-panel,.jp-margin-chart-tree"))return false;
    return !!target.closest(".pdf-canvas-wrap,#chartTransformLayer,#pdfCanvas");
  }
  function tinyPanStop(){
    const sample=recentMove;
    if(!sample||pinched||performance.now()-sample.time>75)return;
    if(Math.hypot(sample.dx,sample.dy)<0.25)return;
    // Movement is intentionally almost imperceptible, not a kinetic scroll.
    const dx=Math.max(-2.5,Math.min(2.5,sample.dx*0.36));
    const dy=Math.max(-2.5,Math.min(2.5,sample.dy*0.36));
    const x0=chartPanX,y0=chartPanY,scroll0=stage.scrollTop,t0=performance.now();
    function frame(now){
      const p=Math.min(1,(now-t0)/90);
      const eased=1-Math.pow(1-p,3);
      if(chartZoom>1.001){
        chartPanX=x0+dx*eased;chartPanY=y0+dy*eased;applyChartTransform();
      }else{
        stage.scrollTop=scroll0-dy*eased;
      }
      if(p<1)tailFrame=requestAnimationFrame(frame);else tailFrame=0;
    }
    tailFrame=requestAnimationFrame(frame);
  }
  stage.addEventListener("wheel",e=>{
    if(!$("#pdfCanvas"))return;
    cancelTail();cancelKinetic();
    if(e.ctrlKey||e.metaKey){
      e.preventDefault();
      zoomAround(chartZoom*(e.deltaY<0?1.12:1/1.12),e.clientX,e.clientY);
    }else if(chartZoom>1.001){
      e.preventDefault();
      cancelAircraftFollow();
      chartPanY-=e.deltaY;chartPanX-=e.deltaX;applyChartTransform();
    }else cancelAircraftFollow();
  },{passive:false});
  stage.addEventListener("pointerdown",e=>{
    if(!$("#pdfCanvas")||!chartHit(e.target))return;
    cancelTail();cancelKinetic();
    cancelAircraftFollow();
    try{stage.setPointerCapture(e.pointerId)}catch(_){}
    chartPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(chartPointers.size===1){
      pinched=false;
      recentMove={x:e.clientX,y:e.clientY,dx:0,dy:0,time:performance.now()};
      panStart={x:e.clientX,y:e.clientY,panX:chartPanX,panY:chartPanY,scrollTop:stage.scrollTop};
      swipeStart={x:e.clientX,y:e.clientY,time:Date.now()};
    }else if(chartPointers.size===2){
      if(slideGesture){finishChartSwipe(slideGesture,true);slideGesture=null}
      pinched=true;
      clearTimeout(singleTapTimer);singleTapTimer=0;lastTapAt=0;
      const pts=[...chartPointers.values()];
      pinchStartDistance=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
      pinchStartZoom=chartZoom;
      panStart=null;swipeStart=null;
    }
  });
  stage.addEventListener("pointermove",e=>{
    if(!chartPointers.has(e.pointerId))return;
    chartPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(chartPointers.size===2){
      pinched=true;
      const pts=[...chartPointers.values()];
      const dist=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
      const cx=(pts[0].x+pts[1].x)/2,cy=(pts[0].y+pts[1].y)/2;
      if(pinchStartDistance>0)zoomAround(pinchStartZoom*(dist/pinchStartDistance),cx,cy);
      return;
    }
    if(chartPointers.size===1&&panStart){
      const dx=e.clientX-panStart.x,dy=e.clientY-panStart.y;
      // Exactly follow current displacement; fast swipes move fast, and
      // reversing the finger visibly reverses the two-page preview.
      if(isChartPagingZoom()&&swipeStart&&!pinched){
        if(!slideGesture&&Math.abs(dx)>7&&Math.abs(dx)>Math.abs(dy)*1.3){
          slideGesture=beginChartSwipe(dx<0?1:-1);
          if(slideGesture){clearTimeout(singleTapTimer);singleTapTimer=0;lastTapAt=0;}
        }
        if(slideGesture){
          updateChartSwipe(slideGesture,dx,e.clientX,performance.now());
          return;
        }
      }
      const stageEl=$("#pdfStage"),layerEl=$("#chartTransformLayer");
      const canVerticalPan=!!(stageEl&&layerEl&&layerEl.offsetHeight*chartZoom>stageEl.clientHeight+1);
      const moveTime=performance.now(),previousMove=recentMove;
      const moveDt=Math.max(1,moveTime-(previousMove?.time??moveTime));
      recentMove={x:e.clientX,y:e.clientY,
        dx:e.clientX-(previousMove?.x??e.clientX),
        dy:e.clientY-(previousMove?.y??e.clientY),time:moveTime,
        vx:moveDt>=4?(e.clientX-(previousMove?.x??e.clientX))/moveDt:(previousMove?.vx||0),
        vy:moveDt>=4?(e.clientY-(previousMove?.y??e.clientY))/moveDt:(previousMove?.vy||0)};
      if(chartZoom>1.001){
        const limits=chartHorizontalPanLimit();
        const candidateX=panStart.panX+dx;
        // Edge paging starts only after a deliberate overswipe beyond the
        // entire scrollable PDF width. Ordinary zoomed panning never pages.
        const extra=Math.abs(candidateX)-limits.maxX;
        const direction=candidateX<0?1:-1;
        const eligible=limits.scrollable&&Math.abs(dx)>Math.abs(dy)*1.25;
        if(!slideGesture&&eligible&&extra>52&&adjacentChart(direction)){
          chartPanX=Math.sign(candidateX)*limits.maxX;
          chartPanY=panStart.panY+dy;
          applyChartTransform();
          slideGesture=beginChartSwipe(direction,{fromEdge:true});
          if(slideGesture){
            clearTimeout(singleTapTimer);singleTapTimer=0;lastTapAt=0;
            slideGesture.edgeLimit=limits.maxX;
            slideGesture.edgeThreshold=52;
          }
        }
        if(slideGesture?.edgePaging){
          const overshoot=slideGesture.dir===1?
            -candidateX-slideGesture.edgeLimit: candidateX-slideGesture.edgeLimit;
          const continuation=Math.max(0,overshoot-slideGesture.edgeThreshold);
          updateChartSwipe(slideGesture,-slideGesture.dir*continuation,e.clientX,performance.now());
          return;
        }
        chartPanX=candidateX;chartPanY=panStart.panY+dy;applyChartTransform();
      }else if(canVerticalPan&&Math.abs(dy)>Math.abs(dx)*0.65){
        stageEl.scrollTop=panStart.scrollTop-dy;
      }
    }
  });
  const finishPointer=e=>{
    if(!chartPointers.has(e.pointerId))return;
    const start=swipeStart;
    chartPointers.delete(e.pointerId);
    const canceled=e.type==="pointercancel";
    if(chartPointers.size===0){
      const dx=start?e.clientX-start.x:0,dy=start?e.clientY-start.y:0;
      const travel=Math.hypot(dx,dy),dt=start?Date.now()-start.time:Infinity;
      if(slideGesture){
        // The NEXT chart is committed only on release. Returning the finger
        // to the origin (or moving inward) animates back to THIS chart.
        finishChartSwipe(slideGesture,canceled);
        slideGesture=null;
        panStart=null;swipeStart=null;pinchStartDistance=0;
        recentMove=null;pinched=false;
        return;
      }
      if(!canceled&&!pinched&&start&&dt<380&&travel<12){
        const now=Date.now();
        if(now-lastTapAt<315&&lastTapPoint&&Math.hypot(lastTapPoint.x-e.clientX,lastTapPoint.y-e.clientY)<36){
          clearTimeout(singleTapTimer);singleTapTimer=0;lastTapAt=0;lastTapPoint=null;
          zoomAround(chartZoom>1.2?1:2,e.clientX,e.clientY);
        }else{
          clearTimeout(singleTapTimer);
          lastTapAt=now;lastTapPoint={x:e.clientX,y:e.clientY};
          if(!document.body.classList.contains("viewer-fullscreen")){
            // Enter full screen on the actual first tap, no 315ms delay.
            enterViewerFullscreen();
            singleTapTimer=setTimeout(()=>{singleTapTimer=0;lastTapAt=0;lastTapPoint=null},315);
          }else{
            singleTapTimer=setTimeout(()=>{
              singleTapTimer=0;lastTapAt=0;lastTapPoint=null;
              if(!$("#chartsView").classList.contains("chart-open")||!selectedChart)return;
              exitViewerFullscreen();
            },315);
          }
        }
      }else if(!canceled&&start&&travel>=12&&!pinched){
        // Fitted zoom: horizontal paging and vertical glide. Zoomed PDF: glide in both axes.
        cancelTail();
        if(chartZoom>1.001||Math.abs(dy)>Math.abs(dx)*1.3)
          startPanInertia();
      }
      panStart=null;swipeStart=null;pinchStartDistance=0;
      recentMove=null;pinched=false;
    }else if(chartPointers.size===1&&chartZoom>1.001){
      // A completed pinch cannot become a one-finger tap or swipe.
      const p=[...chartPointers.values()][0];
      panStart={x:p.x,y:p.y,panX:chartPanX,panY:chartPanY};
      swipeStart=null;
    }
  };
  stage.addEventListener("pointerup",finishPointer);
  stage.addEventListener("pointercancel",finishPointer);
}
setupChartGestures();

function selectChart(c,options={}){
  if(IS_UNIFIED_EFB_EMBED)closeAirportPicker();
  cancelChartSwipe();
  cancelAircraftFollow();
  taxiOffRouteCount=0;taxiOffRouteActive=false;
  selectedChart=c;
  // In the isolated Carousel embed, Classic's own gestures/Next/Previous
  // may select a different page or even enter another chart category.
  // Announce EVERY selection to the parent so its chart wheel stays in sync.
  // The standard standalone Classic viewer is unaffected.
  if(IS_PREVIEW_CLASSIC_EMBED){
    window.parent.postMessage({
      type:"JEPPIRAN_PREVIEW_CHART_SELECTED_V1",
      icao:c.airport,page:Number(c.page)
    },location.origin);
  }
  $("#chartsView").classList.add("chart-open");
  window.dispatchEvent(new CustomEvent("jeppiran-chart-selected",{detail:{airport:c.airport,page:Number(c.page)}}));
  if(jpChartDrawerOpen)refreshFullscreenChartDrawer();
  expanded.add(c.category||"Other");
  renderAirports($("#airportSearch").value);
  refreshPositionStatus();
  $("#viewerChart").textContent=(displayChartNumber(c)?displayChartNumber(c)+" • ":"")+displayChartName(c);
  // Cache is a baseline, not a notification. Opening another chart stays quiet.
  if(!chartMetarShown.has(selectedAirport))
    chartMetarShown.set(selectedAirport,metarReportKey(wxCache[selectedAirport+":metar"]||""));
  hideChartMetar();
  void showChartMetar(true,true);
  // On phones, choosing a procedure opens the chart immediately, rather
  // than leaving a tiny chart next to a permanent procedure column.
  if(IS_UNIFIED_EFB_EMBED){
    const info=$("#jpUnifiedChartStatus");if(info)info.open=false;
    if(!document.body.classList.contains("viewer-fullscreen"))void enterViewerFullscreen();
  }else if(!IS_PREVIEW_CLASSIC_EMBED && window.matchMedia("(max-width: 749px)").matches &&
     !document.body.classList.contains("viewer-fullscreen")){
    enterViewerFullscreen();
  }
  renderSelectedPdf(c).catch(e=>{
    const stage=$("#pdfStage");
    stage.innerHTML='<div class="empty-state"><img src="./app-icon.png" alt=""><b>Chart unavailable</b><span>'+escapeHtml(e.message)+'</span><button id="openOfflineSettingsFromChart" type="button">Open Offline Settings</button></div>';
    stage.querySelector("#openOfflineSettingsFromChart")?.addEventListener("click",()=>{
      const settings=$("#appearanceSettingsDialog");
      if(settings?.showModal&&!settings.open)settings.showModal();
    });
  });
}
function hideChartMetar(){
  if(chartMetarTimer){clearTimeout(chartMetarTimer);chartMetarTimer=null}
  const banner=$("#chartMetarBanner");
  if(banner)banner.classList.remove("visible");
}
function scheduleChartMetarHide(){
  if(chartMetarTimer)clearTimeout(chartMetarTimer);
  chartMetarTimer=setTimeout(hideChartMetar,30000);
}
function metarReportKey(raw){
  return String(raw||"").trim().toUpperCase().replace(/\s+/g," ").replace(/^METAR /,"").replace(/\s*=\s*$/,"");
}
function chartMetarViewActive(icao){
  return icao===selectedAirport&&!!selectedChart&&!!$("#chartsView")?.classList.contains("active");
}
function presentChartMetar(icao,raw,autoHide=true,manual=false){
  if(!chartMetarViewActive(icao))return;
  const key=metarReportKey(raw),banner=$("#chartMetarBanner"),text=$("#chartMetarText");
  if(!key||!banner||!text)return;
  if(!manual&&chartMetarShown.get(icao)===key){
    if(chartMetarAirport===icao&&banner.classList.contains("visible"))text.textContent=raw;
    return;
  }
  chartMetarAirport=icao;
  chartMetarValue=raw;
  chartMetarShown.set(icao,key);
  text.textContent=raw;
  banner.classList.add("visible");
  if(autoHide)scheduleChartMetarHide();
}
function fetchChartMetar(icao){
  if(chartMetarRequests.has(icao))return chartMetarRequests.get(icao);
  chartMetarCheckedAt.set(icao,Date.now());
  const request=Promise.resolve().then(()=>fetchWx("metar",icao)).then(raw=>{
    if(!metarReportKey(raw))throw new Error("No METAR returned");
    wxCache[icao+":metar"]=raw;
    wxCache[icao+":time"]=Date.now();
    localStorage.setItem("wxCache",JSON.stringify(wxCache));
    return raw;
  }).finally(()=>chartMetarRequests.delete(icao));
  chartMetarRequests.set(icao,request);
  return request;
}
async function showChartMetar(autoHide=true,automatic=false,forceRefresh=false){
  // Carousel embeds display raw METAR in their airport profile. Do not
  // automatically cover a newly opened chart with an additional METAR banner.
  // The user-initiated METAR toolbar button remains available.
  if(IS_PREVIEW_CLASSIC_EMBED&&automatic){hideChartMetar();return;}
  const icao=selectedAirport;
  if(!chartMetarViewActive(icao))return;
  const banner=$("#chartMetarBanner"),text=$("#chartMetarText");
  if(!banner||!text)return;
  const cached=wxCache[icao+":metar"]||"";
  // Do not replay cached reports on chart selection; manual button still shows them.
  if(cached&&!automatic)presentChartMetar(icao,cached,autoHide,true);
  else if(!automatic){
    chartMetarAirport=icao;
    text.textContent="METAR "+icao+" • loading…";
    banner.classList.add("visible");
    if(autoHide)scheduleChartMetarHide();
  }
  if(automatic&&!forceRefresh&&cached&&chartMetarCheckedAt.has(icao)&&Date.now()-chartMetarCheckedAt.get(icao)<CHART_METAR_POLL_INTERVAL)return;
  try{
    const raw=await fetchChartMetar(icao);
    // First report without a baseline initializes silently; notify only changes.
    if(automatic&&!chartMetarShown.get(icao)){
      chartMetarShown.set(icao,metarReportKey(raw));
      return;
    }
    presentChartMetar(icao,raw,autoHide,!automatic);
  }catch(_){
    if(!automatic&&!cached&&chartMetarViewActive(icao)&&banner.classList.contains("visible"))text.textContent="METAR "+icao+" unavailable";
  }
}
if(!IS_PREVIEW_CLASSIC_EMBED)setInterval(()=>showChartMetar(true,true,true),CHART_METAR_POLL_INTERVAL);
$("#positionStatusBtn").addEventListener("click",()=>{
  if(IS_UNIFIED_EFB_EMBED){refreshPositionStatus();return}
  const picker=$("#positionSourceDialog");
  if(!picker.open)picker.showModal();
});
$("#positionSourceCancelBtn").addEventListener("click",()=>$("#positionSourceDialog").close());
$("#selectDevicePositionBtn").addEventListener("click",()=>{
  $("#positionSourceDialog").close();
  startDeviceGps();
});
$("#selectSimulatorPositionBtn").addEventListener("click",()=>{
  $("#positionSourceDialog").close();
  if(IS_UNIFIED_EFB_EMBED)return;
  const connected=(relaySocket&&relaySocket.readyState===WebSocket.OPEN)||(bridgeSocket&&bridgeSocket.readyState===WebSocket.OPEN);
  if((activePositionSource==="fsx"||activePositionSource==="xplane")&&connected){
    refreshPositionStatus();
    return;
  }
  if(activePositionSource==="gps")disconnectPosition("Select a simulator connection.");
  route("simulator");
  $("#fsxPcIp")?.focus();
});

function openTaxiDiagram(){
  if(!selectedAirport)return;
  const airport=selectedAirport;
  const airportCharts=charts.filter(c=>displayAirportCode(c)===selectedAirport&&c.category==="Airport");
  const diagram=airportCharts.find(c=>/\b(?:AIRPORT|AERODROME)\s+(?:DIAGRAM|LAYOUT)\b|\bADC\b/i.test(c.name||""))
    ||airportCharts.find(c=>/^10-0?9$/i.test((c.chart_number||"").trim()));
  if(!diagram){
    dialog("TAXI","Airport diagram not available for "+selectedAirport+".");
    return;
  }
  // The TAXI button toggles the docked second toolbar. Never change an
  // already open Parking/Docking chart just to show or hide this toolbar.
  if(!selectedChart)selectChart(diagram);
  if(window.JEPPIRAN_TAXI?.open)window.JEPPIRAN_TAXI.open();
  else document.querySelector('script[src*="taxi-mode.js"]')?.addEventListener("load",()=>{
    if(selectedAirport===airport)window.JEPPIRAN_TAXI?.open?.();
  },{once:true});
}
$("#chartTaxiBtn").addEventListener("click",openTaxiDiagram);

$("#chartMetarBtn").addEventListener("click",()=>{
  const banner=$("#chartMetarBanner");
  if(banner&&banner.classList.contains("visible"))hideChartMetar();
  else showChartMetar(true);
});
$("#chartMetarClose").addEventListener("click",e=>{e.stopPropagation();hideChartMetar()});
$("#chartMetarBanner").addEventListener("click",e=>{if(e.target.id!=="chartMetarClose")hideChartMetar()});

// Keep the raster artwork intact when the offline-save status changes.
function setOfflineButtonLabel(text){
  $("#offlinePdfBtn .toolbar-label").textContent=text;
}
$("#offlinePdfBtn").addEventListener("click",async()=>{
  if(!currentPdfUrl||!chartCacheSupported())return;
  $("#offlinePdfBtn").disabled=true; setOfflineButtonLabel("Saving…");
  try{await getPdfBytes(currentPdfUrl,true);setOfflineButtonLabel("Saved Offline")}
  catch(e){setOfflineButtonLabel("Save Offline");dialog("Offline chart","Could not save this airport PDF: "+e.message)}
  finally{setTimeout(()=>{$("#offlinePdfBtn").disabled=false;if($("#offlinePdfBtn .toolbar-label").textContent==="Saved Offline")setOfflineButtonLabel("Save Offline")},1800)}
});
async function refitSelectedChartForLayout(){
  if(!selectedChart)return;
  chartPointers.clear();
  panStart=null;swipeStart=null;pinchStartDistance=0;
  const oldZoom=chartZoom,oldPanX=chartPanX,oldPanY=chartPanY;
  const oldScroll=$("#pdfStage")?.scrollTop||0;
  try{
    await renderSelectedPdf(selectedChart);
    // Preserve double-tap/pinch and chart offset during fullscreen transition.
    chartZoom=oldZoom;
    chartPanX=oldPanX;
    chartPanY=oldPanY;
    applyChartTransform();
    if(oldZoom<=1.001)$("#pdfStage").scrollTop=oldScroll;
    scheduleChartDetail();
  }catch(e){
    $("#pdfStage").innerHTML='<div class="empty-state"><img src="./app-icon.png" alt=""><b>Chart unavailable</b><span>'+escapeHtml(e.message)+'</span></div>';
  }
}


// Full-screen airport procedure drawer. Created outside #pdfStage so its
// touches never become chart taps or interfere with the locked drawing layer.
let jpChartDrawerOpen=false;
function ensureFullscreenChartDrawer(){
  if(document.getElementById("jpChartMenuBtn"))return;
  const menu=document.createElement("button");
  menu.id="jpChartMenuBtn";
  menu.type="button";
  menu.textContent="☰";
  menu.setAttribute("aria-label","Browse charts at this airport");
  menu.setAttribute("aria-controls","jpChartDrawer");
  menu.setAttribute("aria-expanded","false");
  const backdrop=document.createElement("button");
  backdrop.id="jpChartDrawerBackdrop";
  backdrop.type="button";
  backdrop.setAttribute("aria-label","Close chart list");
  const drawer=document.createElement("aside");
  drawer.id="jpChartDrawer";
  drawer.setAttribute("aria-label","Airport charts");
  drawer.innerHTML='<div class="jp-chart-drawer-heading"><b id="jpChartDrawerAirport"></b><button type="button" id="jpChartDrawerClose" aria-label="Close chart list">×</button></div><div id="jpChartDrawerList" class="jp-chart-drawer-list"></div>';
  document.body.append(backdrop,drawer,menu);
  const close=()=>setFullscreenChartDrawer(false);
  menu.addEventListener("click",()=>setFullscreenChartDrawer(!jpChartDrawerOpen));
  backdrop.addEventListener("click",close);
  drawer.querySelector("#jpChartDrawerClose").addEventListener("click",close);
  drawer.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();close();menu.focus()}});
}
function refreshFullscreenChartDrawer(){
  const host=document.getElementById("jpChartDrawerList");
  if(!host)return;
  const heading=document.getElementById("jpChartDrawerAirport");
  if(heading)heading.textContent=(selectedAirport||"—")+" · CHARTS";
  host.replaceChildren();
  if(!selectedAirport)return;
  const seq=airportChartSequence();
  for(const [category,label] of [["STAR","STAR"],["SID","SID"],["Airport","AIRPORT"],["Approach","APP"]]){
    const items=seq.filter(c=>(c.category||"Other")===category);
    if(!items.length)continue;
    const title=document.createElement("div");
    title.className="jp-drawer-category";
    title.textContent=label+" ("+items.length+")";
    host.appendChild(title);
    for(const c of items){
      const row=document.createElement("button");
      row.type="button";
      row.className="jp-drawer-chart"+(selectedChart&&Number(c.page)===Number(selectedChart.page)?" is-current":"");
      row.textContent=(displayChartNumber(c)?displayChartNumber(c)+" · ":"")+displayChartName(c);
      row.setAttribute("aria-current",row.classList.contains("is-current")?"page":"false");
      row.onclick=()=>{
        setFullscreenChartDrawer(false);
        if(!selectedChart||Number(selectedChart.page)!==Number(c.page))selectChart(c,{keepTreeClosed:true});
      };
      host.appendChild(row);
    }
  }
}
function setFullscreenChartDrawer(open){
  ensureFullscreenChartDrawer();
  jpChartDrawerOpen=!!open&&document.body.classList.contains("viewer-fullscreen")&&!!selectedChart;
  document.body.classList.toggle("jp-chart-drawer-open",jpChartDrawerOpen);
  const menu=document.getElementById("jpChartMenuBtn");
  menu.setAttribute("aria-expanded",String(jpChartDrawerOpen));
  if(jpChartDrawerOpen){
    refreshFullscreenChartDrawer();
    document.getElementById("jpChartDrawerList").scrollTop=0;
  }
}
ensureFullscreenChartDrawer();
let jpFullscreenRefitTimer=0;
function scheduleFullscreenRefit(delay=240){
  clearTimeout(jpFullscreenRefitTimer);
  jpFullscreenRefitTimer=setTimeout(()=>{jpFullscreenRefitTimer=0;refitSelectedChartForLayout()},delay);
}

async function enterViewerFullscreen(){
  document.body.classList.add("viewer-fullscreen");
  if(IS_UNIFIED_EFB_EMBED){scheduleFullscreenRefit(240);return}
  if(IS_PREVIEW_CLASSIC_EMBED){
    const btn=$("#chartCdfaBtn");
    window.parent.postMessage({type:"JEPPIRAN_PREVIEW_FULLSCREEN_V1",open:true,
      cdfaAvailable:!!btn&&!btn.disabled&&!btn.hidden},location.origin);
    scheduleFullscreenRefit(240);
    return;
  }
  const root=document.documentElement;
  const request=root.requestFullscreen||root.webkitRequestFullscreen;
  if(request){try{await request.call(root)}catch(e){}}
  // A short deferred refit leaves the double-tap window uninterrupted.
  scheduleFullscreenRefit(400);
}
async function exitViewerFullscreen(exitNative=true){
  setFullscreenChartDrawer(false);
  document.body.classList.remove("viewer-fullscreen");
  if(IS_UNIFIED_EFB_EMBED){scheduleFullscreenRefit(240);return}
  if(IS_PREVIEW_CLASSIC_EMBED){
    window.parent.postMessage({type:"JEPPIRAN_PREVIEW_FULLSCREEN_V1",open:false},location.origin);
    scheduleFullscreenRefit(240);
    return;
  }
  if(exitNative){
    const active=document.fullscreenElement||document.webkitFullscreenElement;
    const exit=document.exitFullscreen||document.webkitExitFullscreen;
    if(active&&exit){try{await exit.call(document)}catch(e){}}
  }
  scheduleFullscreenRefit(240);
}
$("#fullscreenBtn").addEventListener("click",enterViewerFullscreen);
$("#fullscreenExitBtn").addEventListener("click",()=>exitViewerFullscreen(true));
["fullscreenchange","webkitfullscreenchange"].forEach(name=>document.addEventListener(name,()=>{
  if(IS_UNIFIED_EFB_EMBED)return;
  const active=document.fullscreenElement||document.webkitFullscreenElement;
  if(!active&&document.body.classList.contains("viewer-fullscreen"))exitViewerFullscreen(false);
}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("viewer-fullscreen"))exitViewerFullscreen(true)});

const wxCache=readJsonStorage("wxCache",{});
$("#getWxBtn").addEventListener("click",getWx);
async function getWx(){
  const icao=$("#icaoInput").value.trim().toUpperCase();
  $("#icaoInput").value=icao;
  const rawMetar=$("#metarCheck").checked, rawTaf=$("#tafCheck").checked, decoded=$("#decodedCheck").checked;
  if(!/^[A-Z]{4}$/.test(icao)){setWxStatus("Insert a valid four-letter ICAO code.");return}
  if(!rawMetar&&!rawTaf&&!decoded){setWxStatus("Select METAR, TAF, DECODED, or a combination.");return}
  const needMetar=rawMetar||decoded, needTaf=rawTaf||decoded;
  $("#getWxBtn").disabled=true; setWxStatus(icao+" • getting data…");
  let metar="",taf="",metarOk=!needMetar,tafOk=!needTaf;
  try{
    const jobs=[];
    if(needMetar) jobs.push(fetchWx("metar",icao).then(v=>{metar=v;metarOk=true}).catch(()=>{}));
    if(needTaf) jobs.push(fetchWx("taf",icao).then(v=>{taf=v;tafOk=true}).catch(()=>{}));
    await Promise.all(jobs);
    const anyRequestedOk=(needMetar&&metarOk)||(needTaf&&tafOk);
    if(!anyRequestedOk){
      showCachedWx(icao,rawMetar,rawTaf,decoded);
      setWxStatus(icao+" • unable to update • cached data shown");
      return;
    }
    if(needMetar&&metarOk) wxCache[icao+":metar"]=metar;
    if(needTaf&&tafOk) wxCache[icao+":taf"]=taf;
    wxCache[icao+":time"]=Date.now(); localStorage.setItem("wxCache",JSON.stringify(wxCache));
    const m=metarOk?metar:(wxCache[icao+":metar"]||"No cached METAR.");
    const t=tafOk?taf:(wxCache[icao+":taf"]||"No cached TAF.");
    showWx(rawMetar,rawTaf,decoded,m,t);
    const requestedOk=(!needMetar||metarOk)&&(!needTaf||tafOk);
    setWxStatus(icao+(requestedOk?" • updated":" • partial update"));
  }finally{$("#getWxBtn").disabled=false}
}
function extractWxRaw(data,type){
  if(!data)return "";
  if(typeof data==="string")return data.trim();
  if(Array.isArray(data)){
    for(const row of data){const v=extractWxRaw(row,type);if(v)return v}
    return "";
  }
  if(type==="metar"){
    const v=data.raw||data.rawText||data.rawOb||data.raw_text;
    if(typeof v==="string"&&v.trim())return v.trim();
  }else{
    const direct=data.rawTAF||data.rawTaf||data.raw_text||data.rawText;
    if(typeof direct==="string"&&direct.trim())return direct.trim();
    if(data.taf){
      if(typeof data.taf==="string"&&data.taf.trim())return data.taf.trim();
      const nested=extractWxRaw(data.taf,"taf"); if(nested)return nested;
    }
  }
  for(const k of ["data","results","reports","items"]){
    if(data[k]){const v=extractWxRaw(data[k],type);if(v)return v}
  }
  return "";
}
async function loadGithubWxCache(){
  if(githubWxCache&&Date.now()-githubWxCacheAt<60000)return githubWxCache;
  const prefetch=window.JEPPIRAN_AIRPORT_PREFETCH;
  if(prefetch){
    try{
      const loaded=prefetch.get("metar")||await prefetch.ready("metar");
      if(loaded?.stations){githubWxCache=loaded;githubWxCacheAt=Date.now();return loaded}
    }catch(_){}
  }
  const bust=Math.floor(Date.now()/300000);
  try{
    const r=await fetch(WX_CACHE_RAW+"?v="+bust,{cache:"no-store",mode:"cors"});
    if(!r.ok)throw new Error("GitHub raw "+r.status);
    githubWxCache=await r.json();githubWxCacheAt=Date.now();return githubWxCache;
  }catch(rawError){
    const r=await fetch(WX_CACHE_API+"&v="+bust,{cache:"no-store",mode:"cors",headers:{Accept:"application/vnd.github+json"}});
    if(!r.ok)throw rawError;
    const data=await r.json(),encoded=String(data.content||"").replace(/\s+/g,"");
    githubWxCache=JSON.parse(atob(encoded));githubWxCacheAt=Date.now();return githubWxCache;
  }
}
async function fetchWxGithubCache(type,icao){
  const data=await loadGithubWxCache(),row=data&&data.stations&&data.stations[icao];
  const raw=row&&row[type];
  if(typeof raw==="string"&&raw.trim())return raw.trim();
  throw new Error("No cached "+type.toUpperCase()+" for "+icao);
}
async function fetchWx(type,icao){
  try{return await fetchWxGithubCache(type,icao)}catch(_){}
  const code=encodeURIComponent(icao);
  const providers=[
    {
      url:"https://rotatepilot.com/api/v1/metar?icao="+code+"&taf=1",
      pick:data=>type==="metar"?(data&&data.raw):(data&&data.taf&&(data.taf.raw||data.taf.rawText))
    },
    {
      url:type==="metar"?"https://metars.eu/api/metars/"+code:"https://metars.eu/api/tafs/"+code,
      pick:data=>extractWxRaw(data,type)
    }
  ];
  let last=null;
  for(const p of providers){
    try{
      const r=await fetch(p.url,{mode:"cors",cache:"no-store",headers:{Accept:"application/json"}});
      if(!r.ok)throw new Error("HTTP "+r.status);
      const data=await r.json();
      const raw=(p.pick(data)||"").toString().trim();
      if(raw)return raw;
      throw new Error("No "+type.toUpperCase()+" returned");
    }catch(e){last=e}
  }
  throw last||new Error("Weather service unavailable");
}
function showCachedWx(icao,m,t,d){
  showWx(m,t,d,wxCache[icao+":metar"]||"No cached METAR.",wxCache[icao+":taf"]||"No cached TAF.");
}
function showWx(showM,showT,showD,m,t){
  toggle("#metarBlock",showM); toggle("#tafBlock",showT); toggle("#decodedBlock",showD);
  $("#metarText").textContent=m||"No METAR available.";
  $("#tafText").textContent=t||"No TAF available.";
  $("#decodedText").innerHTML="";
  if(showD){
    const pre=document.createElement("pre");
    pre.textContent="METAR\n"+decodeMetar(m)+"\n\nTAF\n"+decodeTaf(t);
    $("#decodedText").appendChild(pre);
  }
}
function decodeMetar(raw){
  if(!raw||raw.startsWith("No cached"))return raw||"No METAR available.";
  const r=raw.split(/\n/).find(Boolean)||raw, tok=r.trim().split(/\s+/), out=[];
  const st=tok.find(x=>/^[A-Z]{4}$/.test(x)); if(st)out.push("Station: "+st);
  const time=tok.find(x=>/^\d{6}Z$/.test(x)); if(time)out.push("Observation: day "+time.slice(0,2)+" at "+time.slice(2,4)+":"+time.slice(4,6)+" UTC");
  const wind=tok.find(x=>/^(VRB|\d{3})\d{2,3}(G\d{2,3})?KT$/.test(x)); if(wind)out.push("Wind: "+wind);
  const vis=tok.find(x=>x==="CAVOK"||/^\d{4}$/.test(x)); if(vis)out.push("Visibility: "+(vis==="CAVOK"?"CAVOK":vis+" m"));
  const clouds=tok.filter(x=>/^(FEW|SCT|BKN|OVC|VV)\d{3}(CB|TCU)?$/.test(x)); if(clouds.length)out.push("Clouds: "+clouds.join(" • "));
  const td=tok.find(x=>/^M?\d{2}\/M?\d{2}$/.test(x)); if(td)out.push("Temperature / Dew point: "+td.replace(/M/g,"-")+" °C");
  const q=tok.find(x=>/^Q\d{4}$/.test(x)); if(q)out.push("QNH: "+q.slice(1)+" hPa");
  return out.length?out.join("\n"):r;
}
function decodeTaf(raw){
  if(!raw||raw.startsWith("No cached"))return raw||"No TAF available.";
  const clean=raw.replace(/\s+/g," ").trim();
  return clean.replace(/\b(VRB|\d{3})(\d{2,3})(G(\d{2,3}))?KT\b/g,(m,d,s,g,gnum)=>{
    return "wind "+(d==="VRB"?"variable":d+"°")+" "+s+" kt"+(gnum?" gust "+gnum+" kt":"");
  }).replace(/\bCAVOK\b/g,"visibility CAVOK");
}
function setWxStatus(t){$("#wxStatus").textContent=t}
function toggle(sel,on){$(sel).classList.toggle("hidden",!on)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}


/* ===== Position sources: iOS GPS + simulator WebSocket bridges ===== */
let activePositionSource=IS_UNIFIED_EFB_EMBED?"unified":(localStorage.getItem("positionSource")||"");
let gpsWatchId=null, bridgeSocket=null, relaySocket=null, relayPingTimer=null, relayReconnectTimer=null, relayAwaitPositionTimer=null, relayHost="", relayTopic="", lastPosition=null, lastGpsFix=null;

function positionNumber(v,d=5){return Number.isFinite(v)?Number(v).toFixed(d):"—"}
// CDFA needs the simulator's actual, station-identified DME reading.
// Never synthesize DME from latitude/longitude or distance to the threshold.
function simulatorDmePacket(packet){
  const dme=packet?.dme&&typeof packet.dme==="object"?packet.dme:null;
  const id=String(dme?.id??packet?.dmeId??"").trim().toUpperCase();
  const nm=dme?.nm??packet?.dmeNm;
  if(!/^[A-Z0-9]{2,6}$/.test(id)||typeof nm!=="number"||
     !Number.isFinite(nm)||nm<0||nm>300)return null;
  return {id,nm};
}
function updatePositionUi(p,source){
  if(IS_UNIFIED_EFB_EMBED&&source!=="unified")return;
  lastPosition=p;
  const sourceLabel=source==="gps"?"DEVICE GPS":source==="xplane"?"X-PLANE 11.5":source==="fsx"?"FSX":source==="unified"?"UNIFIED SIMULATOR":"POSITION";
  $("#positionSource").textContent=sourceLabel;
  $("#positionDot").classList.add("live");
  $("#posLat").textContent=positionNumber(p.lat,6);
  $("#posLon").textContent=positionNumber(p.lon,6);
  // All location packets normalize altitude to metres internally. Display feet only.
  $("#posAlt").textContent=Number.isFinite(p.alt)?Math.round(p.alt*3.280839895)+" ft":"—";
  $("#posHdg").textContent=Number.isFinite(p.heading)?Math.round((p.heading+360)%360)+"°":"—";
  $("#posGs").textContent=Number.isFinite(p.groundspeed)?Math.round(p.groundspeed*1.943844)+" kt":"—";
  $("#posAcc").textContent=Number.isFinite(p.accuracy)?Math.round(p.accuracy)+" m":source==="gps"?"—":"SIM";
  $("#simStatus").textContent=sourceLabel+" • live";
  if(source==="fsx"){
    const inline=$("#fsxInlineStatus");if(inline)inline.textContent="SIMULATOR LIVE • position received.";
    const btn=$("#connectFsxBtn");if(btn){btn.disabled=false;btn.textContent="SIMULATOR CONNECTED"}
  }
  const badge=$("#viewerPositionBadge");
  if(badge){if(source==="unified")badge.textContent="SIM LIVE";else badge.textContent="POS LIVE";badge.classList.add("live")}
  document.querySelectorAll(".source-card").forEach(x=>x.classList.remove("active"));
  if(source==="gps") $("#useGpsBtn").classList.add("active");
  if(source==="xplane") $("#useXpBtn").classList.add("active");
  if(source==="fsx") $("#useFsxBtn").classList.add("active");
  updateAircraftMarker();
  window.dispatchEvent(new CustomEvent("jeppiran-position",{detail:{...p,source}}));
}
function clearPositionUi(message="Disconnected"){
  lastPosition=null;
  $("#positionSource").textContent="No source selected";
  $("#positionDot").classList.remove("live");
  ["#posLat","#posLon","#posAlt","#posHdg","#posGs","#posAcc"].forEach(s=>$(s).textContent="—");
  $("#simStatus").textContent=message;
  const badge=$("#viewerPositionBadge"); if(badge){badge.textContent="";badge.classList.remove("live")}
  document.querySelectorAll(".source-card").forEach(x=>x.classList.remove("active"));
  hideAircraftMarker();
  if(!/permission|unavailable|timed out|error/i.test(message))setPositionStatus("off","POS OFF",message);
}
function stopGps(){
  if(gpsWatchId!==null && navigator.geolocation){navigator.geolocation.clearWatch(gpsWatchId)}
  gpsWatchId=null; lastGpsFix=null;
}
function stopBridge(){
  if(bridgeSocket){try{bridgeSocket.onclose=null;bridgeSocket.close()}catch(e){}}
  bridgeSocket=null;
  if(relayReconnectTimer){clearTimeout(relayReconnectTimer);relayReconnectTimer=null}
  if(relayAwaitPositionTimer){clearTimeout(relayAwaitPositionTimer);relayAwaitPositionTimer=null}
  if(relayPingTimer){clearInterval(relayPingTimer);relayPingTimer=null}
  if(relaySocket){try{relaySocket.onclose=null;relaySocket.close()}catch(e){}}
  relaySocket=null;relayHost="";relayTopic="";
}
function disconnectPosition(message="Disconnected"){
  if(IS_UNIFIED_EFB_EMBED)return;
  stopGps(); stopBridge(); activePositionSource=""; localStorage.removeItem("positionSource"); clearPositionUi(message);
}
function bearingBetween(a,b){
  const r=Math.PI/180, p1=a.lat*r, p2=b.lat*r, dl=(b.lon-a.lon)*r;
  const y=Math.sin(dl)*Math.cos(p2), x=Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl);
  return (Math.atan2(y,x)/r+360)%360;
}
function startDeviceGps(){
  if(IS_UNIFIED_EFB_EMBED)return;
  stopBridge();
  clearPositionUi("Requesting device position…");
  if(!navigator.geolocation){clearPositionUi("Geolocation is not supported by this browser.");return}
  $("#simStatus").textContent="Requesting iOS location permission…";
  activePositionSource="gps"; localStorage.setItem("positionSource","gps");
  setPositionStatus("waiting","POS OFF","Requesting browser location permission and waiting for a fix.");
  if(gpsWatchId!==null) stopGps();
  gpsWatchId=navigator.geolocation.watchPosition(pos=>{
    const c=pos.coords;
    let heading=Number.isFinite(c.heading)?c.heading:null;
    const fix={lat:c.latitude,lon:c.longitude,alt:Number.isFinite(c.altitude)?c.altitude:null,
      heading,groundspeed:Number.isFinite(c.speed)?c.speed:null,accuracy:c.accuracy,
      altitudeAccuracy:Number.isFinite(c.altitudeAccuracy)?c.altitudeAccuracy:null,timestamp:pos.timestamp};
    if(!Number.isFinite(fix.heading) && lastGpsFix){
      const moved=Math.hypot((fix.lat-lastGpsFix.lat)*111000,(fix.lon-lastGpsFix.lon)*111000*Math.cos(fix.lat*Math.PI/180));
      if(moved>4) fix.heading=bearingBetween(lastGpsFix,fix);
    }
    lastGpsFix=fix; updatePositionUi(fix,"gps");
  },err=>{
    const reasons={1:"Location permission denied.",2:"Location unavailable.",3:"Location request timed out."};
    const msg=reasons[err.code]||("GPS error: "+err.message);
    setPositionStatus("error","POS OFF",msg);
    clearPositionUi(msg);
  },{enableHighAccuracy:true,maximumAge:1000,timeout:12000});
}
const LOCAL_SIM_WEB=location.protocol==="http:"&&location.port==="8080";
let bridgeTargetSource=IS_UNIFIED_EFB_EMBED?"":LOCAL_SIM_WEB?"fsx":(localStorage.getItem("bridgeTargetSource")||(activePositionSource==="fsx"?"fsx":"xplane"));
const bridgeMeta={
  xplane:{label:"X-PLANE 11.5",title:"X-PLANE 11.5 BRIDGE",port:8765,securePort:8766,
    help:"Run the standalone JEPPIRAN X-Plane Bridge on the simulator PC, then connect using the WebSocket address printed by the bridge."},
  fsx:{label:"FSX",title:"FSX SIMCONNECT BRIDGE",port:8775,localWebPort:8080,
    help:"Run JEPPIRAN FSX Bridge v1.4 on the FSX PC. Enter any IPv4 address printed by the bridge and tap CONNECT FSX. JEPPIRAN stays on its main HTTPS address and keeps the FSX link alive while you move between Home, Charts and WX."}
};
function normalizeBridgeHost(value){
  let v=String(value||"").trim();
  v=v.replace(/^https?:\/\//i,"").replace(/^wss?:\/\//i,"");
  v=v.split(/[\/?#]/)[0];
  if(/^\[[^\]]+\]:\d+$/.test(v))v=v.replace(/:\d+$/,"");
  else if(/^\d{1,3}(?:\.\d{1,3}){3}:\d+$/.test(v))v=v.replace(/:\d+$/,"");
  return v;
}
function setBridgeTarget(source){
  if(IS_UNIFIED_EFB_EMBED)return;
  bridgeTargetSource=bridgeMeta[source]?source:"xplane";
  localStorage.setItem("bridgeTargetSource",bridgeTargetSource);
  const xInput=$("#bridgeUrl"),fInput=$("#fsxPcIp");
  if(xInput){
    const saved=localStorage.getItem("bridgeUrl:xplane")||localStorage.getItem("bridgeUrl")||"";
    if(!xInput.value||bridgeTargetSource==="xplane")xInput.value=saved||("ws://192.168.1.50:"+bridgeMeta.xplane.port);
  }
  if(fInput){
    const savedFsx=localStorage.getItem("fsxPcHost")||"";
    if(LOCAL_SIM_WEB)fInput.value=location.hostname;
    else if(!fInput.value)fInput.value=savedFsx;
  }
  document.querySelectorAll(".source-card").forEach(x=>x.classList.remove("active"));
  if(bridgeTargetSource==="xplane")$("#useXpBtn").classList.add("active");
  if(bridgeTargetSource==="fsx")$("#useFsxBtn").classList.add("active");
}
function ensureLocalFsxSession(autoConnect=true){
  if(IS_UNIFIED_EFB_EMBED||!LOCAL_SIM_WEB)return;
  if(bridgeTargetSource!=="fsx" || activePositionSource!=="fsx"){
    setBridgeTarget("fsx");
    activePositionSource="fsx";
    localStorage.setItem("positionSource","fsx");
  }else{
    // Repaint the FSX controls in case stale UI state survived navigation.
    setBridgeTarget("fsx");
  }
  const expected="ws://"+location.hostname+":"+bridgeMeta.fsx.port;
  if($("#fsxPcIp")&&$("#fsxPcIp").value!==location.hostname) $("#fsxPcIp").value=location.hostname;
  if(autoConnect && (!bridgeSocket || bridgeSocket.readyState>1)){
    $("#simStatus").textContent="JEPPIRAN • local FSX bridge • connecting automatically…";
    setTimeout(connectSimulatorBridge,250);
  }
}


function mqttConcat(parts){
  let total=0;parts.forEach(p=>total+=p.length);
  const out=new Uint8Array(total);let o=0;
  parts.forEach(p=>{out.set(p,o);o+=p.length});return out;
}
function mqttRemainingLength(n){
  const out=[];do{let d=n%128;n=Math.floor(n/128);if(n>0)d|=128;out.push(d)}while(n>0);return new Uint8Array(out);
}
function mqttUtf8(s){
  const b=new TextEncoder().encode(s),out=new Uint8Array(2+b.length);
  out[0]=(b.length>>8)&255;out[1]=b.length&255;out.set(b,2);return out;
}
function mqttConnectPacket(clientId,username=""){
  const flags=username?0x82:0x02; // clean session + optional username
  const vh=mqttConcat([mqttUtf8("MQTT"),new Uint8Array([4,flags,0,30])]);
  const parts=[mqttUtf8(clientId)];
  if(username)parts.push(mqttUtf8(username));
  const pl=mqttConcat(parts),body=mqttConcat([vh,pl]);
  return mqttConcat([new Uint8Array([0x10]),mqttRemainingLength(body.length),body]);
}
function mqttSubscribePacket(topic,packetId=1){
  const body=mqttConcat([new Uint8Array([(packetId>>8)&255,packetId&255]),mqttUtf8(topic),new Uint8Array([0])]);
  return mqttConcat([new Uint8Array([0x82]),mqttRemainingLength(body.length),body]);
}
function mqttPackets(data){
  const a=new Uint8Array(data),out=[];let i=0;
  while(i<a.length){
    const start=i,header=a[i++];let mul=1,len=0,b=0;
    do{if(i>=a.length)return out;b=a[i++];len+=(b&127)*mul;mul*=128}while(b&128);
    if(i+len>a.length)return out;
    out.push({header,body:a.slice(i,i+len)});i+=len;
    if(i===start)break;
  }
  return out;
}
async function fsxRelayTopicFor(host){
  if(!(window.crypto&&crypto.subtle))throw new Error("Secure crypto is unavailable in this browser.");
  const bytes=new TextEncoder().encode("JEPPIRAN-FSX-RELAY-V1|"+host);
  const digest=new Uint8Array(await crypto.subtle.digest("SHA-256",bytes));
  return "jeppiran/fsx/v1/"+[...digest.slice(0,16)].map(x=>x.toString(16).padStart(2,"0")).join("");
}
function markFsxWaiting(message){
  lastPosition=null;
  const inline=$("#fsxInlineStatus");if(inline)inline.textContent=message;
  $("#positionSource").textContent="FSX";
  $("#positionDot").classList.remove("live");
  ["#posLat","#posLon","#posAlt","#posHdg","#posGs","#posAcc"].forEach(s=>$(s).textContent="—");
  $("#simStatus").textContent=message;
  document.querySelectorAll(".source-card").forEach(x=>x.classList.remove("active"));
  $("#useFsxBtn").classList.add("active");
  hideAircraftMarker();
  setPositionStatus("waiting","POS OFF",message);
}
async function connectFsxRelay(host,{reconnect=false}={}){
  if(IS_UNIFIED_EFB_EMBED)return;
  relayHost=host;
  relayTopic=await fsxRelayTopicFor(host);
  if(relayReconnectTimer){clearTimeout(relayReconnectTimer);relayReconnectTimer=null}
  if(relayAwaitPositionTimer){clearTimeout(relayAwaitPositionTimer);relayAwaitPositionTimer=null}
  if(relayPingTimer){clearInterval(relayPingTimer);relayPingTimer=null}
  if(relaySocket){try{relaySocket.onclose=null;relaySocket.close()}catch(_){}relaySocket=null}
  if(!reconnect)markFsxWaiting("Connecting securely to FSX Bridge v1.4 for "+host+" …");
  const clientId="jeppiran_web_"+Math.random().toString(16).slice(2)+Date.now().toString(16);
  let ws;
  try{ws=new WebSocket("wss://broker.emqx.io:8084/mqtt",["mqtt"])}catch(e){markFsxWaiting("FSX secure relay could not start: "+e.message);return}
  relaySocket=ws;ws.binaryType="arraybuffer";
  let relaySubscribed=false;
  const connectTimeout=setTimeout(()=>{
    if(relaySocket===ws&&!relaySubscribed){
      markFsxWaiting("Simulator MQTT broker handshake timed out. Check broker.emqx.io:8084 connectivity or network port filtering.");
      try{ws.close()}catch(_){}
    }
  },12000);
  ws.onopen=()=>{
    if(ws!==relaySocket)return;
    ws.send(mqttConnectPacket(clientId,""));
    markFsxWaiting("Secure relay connected • subscribing to FSX "+host+" …");
    relayPingTimer=setInterval(()=>{if(relaySocket===ws&&ws.readyState===1){try{ws.send(new Uint8Array([0xC0,0x00]))}catch(_){}}},15000);
  };
  ws.onmessage=async e=>{
    if(ws!==relaySocket)return;
    let buf=e.data;
    if(buf instanceof Blob)buf=await buf.arrayBuffer();
    for(const pkt of mqttPackets(buf)){
      const type=pkt.header>>4;
      if(type===2){
        if(pkt.body.length<2||pkt.body[1]!==0){markFsxWaiting("FSX relay broker rejected the connection.");continue}
        try{ws.send(mqttSubscribePacket(relayTopic,1));}catch(_){}
      }else if(type===9){
        relaySubscribed=true;
        clearTimeout(connectTimeout);
        markFsxWaiting("Relay ONLINE • subscribed • waiting for FSX Bridge v1.4 at "+host+" …");
        if(relayAwaitPositionTimer)clearTimeout(relayAwaitPositionTimer);
        relayAwaitPositionTimer=setTimeout(()=>{
          if(ws===relaySocket&&activePositionSource==="fsx"&&!lastPosition){
            markFsxWaiting("Relay ONLINE but NO FSX POSITION after 15s. Verify FSX is running, Bridge v1.4 shows Secure relay: CONNECTED, and the IPv4 matches "+host+".");
          }
        },15000);
      }else if(type===3){
        const b=pkt.body;if(b.length<2)continue;
        const tl=(b[0]<<8)|b[1];if(2+tl>b.length)continue;
        const topic=new TextDecoder().decode(b.slice(2,2+tl));if(topic!==relayTopic)continue;
        let pos=2+tl;
        const qos=(pkt.header>>1)&3;if(qos>0)pos+=2;
        try{
          const d=JSON.parse(new TextDecoder().decode(b.slice(pos))),lat=Number(d.lat),lon=Number(d.lon);
          if(!Number.isFinite(lat)||!Number.isFinite(lon)||lat<-90||lat>90||lon<-180||lon>180)continue;
          if(relayAwaitPositionTimer){clearTimeout(relayAwaitPositionTimer);relayAwaitPositionTimer=null}
          updatePositionUi({lat,lon,alt:d.alt==null?null:Number(d.alt),heading:d.heading==null?null:Number(d.heading),
            groundspeed:(d.groundspeed??d.groundSpeedMps)==null?null:Number(d.groundspeed??d.groundSpeedMps),
            pitch:d.pitch==null?null:Number(d.pitch),roll:d.roll==null?null:Number(d.roll),accuracy:null,timestamp:Date.now(),
            dme:simulatorDmePacket(d)},"fsx");
          // The universal bridge shares the proven FSX relay transport but reports its detected simulator.
          const detected=String(d.source||"").trim();
          if(detected && detected!=="FSX"){
            const label="SIMULATOR • "+detected;
            const sourceEl=$("#positionSource");if(sourceEl)sourceEl.textContent=label;
            const statusEl=$("#simStatus");if(statusEl)statusEl.textContent=label+" • live";
            const inlineEl=$("#fsxInlineStatus");if(inlineEl)inlineEl.textContent=detected+" LIVE • position received.";
          }
        }catch(_){}
      }
    }
  };
  ws.onerror=()=>{
    clearTimeout(connectTimeout);
    if(ws===relaySocket){
      const msg="FSX secure relay error. Use Bridge v1.4 and check that it shows Secure relay: CONNECTED via TBMQ.";
      markFsxWaiting(msg);
    }
  };
  ws.onclose=()=>{
    if(ws!==relaySocket)return;
    relaySocket=null;
    clearTimeout(connectTimeout);
    if(relayAwaitPositionTimer){clearTimeout(relayAwaitPositionTimer);relayAwaitPositionTimer=null}
    if(relayPingTimer){clearInterval(relayPingTimer);relayPingTimer=null}
    if(activePositionSource==="fsx"&&relayHost){
      markFsxWaiting("FSX relay disconnected • reconnecting…");
      relayReconnectTimer=setTimeout(()=>connectFsxRelay(relayHost,{reconnect:true}).catch(()=>{}),2500);
    }
  };
}

function connectSimulatorBridge(){
  if(IS_UNIFIED_EFB_EMBED)return;
  stopGps(); stopBridge();
  const source=bridgeTargetSource,meta=bridgeMeta[source]||bridgeMeta.xplane;
  let url="";
  if(source==="fsx"){
    const host=normalizeBridgeHost(($("#fsxPcIp")&&$("#fsxPcIp").value)||"");
    if(!host){clearPositionUi("Enter the FSX PC IPv4 address.");return}
    localStorage.setItem("fsxPcHost",host);
    activePositionSource=source;localStorage.setItem("positionSource",source);
    if(!LOCAL_SIM_WEB){
      connectFsxRelay(host).catch(e=>markFsxWaiting("FSX relay error: "+e.message));
      return;
    }
    url="ws://"+location.hostname+":"+meta.port;
  }else{
    url=$("#bridgeUrl").value.trim();
    if(!/^wss?:\/\//i.test(url)){clearPositionUi("Bridge URL must start with ws:// or wss://");return}
    localStorage.setItem("bridgeUrl:"+source,url);
    localStorage.setItem("bridgeUrl",url);
    activePositionSource=source;localStorage.setItem("positionSource",source);
  }
  $("#simStatus").textContent="Connecting to "+url+" …";
  try{bridgeSocket=new WebSocket(url)}catch(e){clearPositionUi("Could not open WebSocket: "+e.message);return}
  bridgeSocket.onopen=()=>{$("#simStatus").textContent="Bridge connected • waiting for "+meta.label+" position…"};
  bridgeSocket.onmessage=e=>{
    try{
      const d=JSON.parse(e.data),lat=Number(d.lat),lon=Number(d.lon);
      if(!Number.isFinite(lat)||!Number.isFinite(lon)||lat<-90||lat>90||lon<-180||lon>180)return;
      const packetSource=String(d.source||"").toUpperCase();
      const resolvedSource=packetSource==="FSX"||packetSource.includes("FLIGHT SIMULATOR X")?"fsx":source;
      if(resolvedSource!==activePositionSource){activePositionSource=resolvedSource;localStorage.setItem("positionSource",resolvedSource)}
      updatePositionUi({lat,lon,alt:d.alt==null?null:Number(d.alt),heading:d.heading==null?null:Number(d.heading),
        groundspeed:(d.groundspeed??d.groundSpeedMps)==null?null:Number(d.groundspeed??d.groundSpeedMps),pitch:d.pitch==null?null:Number(d.pitch),roll:d.roll==null?null:Number(d.roll),
        accuracy:null,timestamp:Date.now(),dme:simulatorDmePacket(d)},resolvedSource);
    }catch(_){}
  };
  bridgeSocket.onerror=()=>{$("#simStatus").textContent="Bridge connection error. Check the local bridge, PC firewall and network address."};
  bridgeSocket.onclose=()=>{bridgeSocket=null;if(activePositionSource===source)clearPositionUi(meta.label+" bridge disconnected.")};
}
$("#useGpsBtn").addEventListener("click",startDeviceGps);
$("#startGpsBtn").addEventListener("click",startDeviceGps);
$("#useXpBtn").addEventListener("click",()=>{setBridgeTarget("xplane");$("#bridgeUrl").focus()});
$("#useFsxBtn").addEventListener("click",()=>{setBridgeTarget("fsx");$("#fsxPcIp")?.focus()});
$("#connectBridgeBtn").addEventListener("click",()=>{setBridgeTarget("xplane");connectSimulatorBridge()});
window.JEPPIRAN_FsxConnectorReady=true;
window.jeppiranConnectFsx=()=>{
  if(IS_UNIFIED_EFB_EMBED)return;
  const btn=$("#connectFsxBtn"),inline=$("#fsxInlineStatus");
  const host=normalizeBridgeHost(($("#fsxPcIp")&&$("#fsxPcIp").value)||"");
  if(!host){
    const msg="Enter the simulator PC IPv4 address first.";
    markFsxWaiting(msg);
    if(inline)inline.textContent=msg;
    $("#fsxPcIp")?.focus();
    if(btn){btn.disabled=false;btn.textContent="CONNECT SIMULATOR"}
    return;
  }
  const msg="SIMULATOR CONNECT • starting secure relay for "+host+" …";
  $("#simStatus").textContent=msg;
  if(inline)inline.textContent=msg;
  try{
    setBridgeTarget("fsx");
    connectSimulatorBridge();
  }catch(e){
    const err="Simulator connection error: "+(e&&e.message?e.message:String(e));
    markFsxWaiting(err);
    if(inline)inline.textContent=err;
    if(btn){btn.disabled=false;btn.textContent="CONNECT SIMULATOR"}
  }
};
$("#disconnectPositionBtn").addEventListener("click",()=>disconnectPosition());
function clearUnifiedEfbPosition(message){
  // Only the in-memory ownship changes. Never modify a shared standalone
  // positionSource, simulator host, route, chart, or device permission.
  activePositionSource="unified";
  clearPositionUi(message);
  $("#positionSource").textContent="UNIFIED SIMULATOR";
  setPositionStatus("waiting","POS OFF",message+" SIMULATOR ONLY — NOT FOR ACTUAL NAVIGATION.");
}
function startUnifiedEfbPosition(){
  if(!IS_UNIFIED_EFB_EMBED)return;
  for(const id of ["useGpsBtn","startGpsBtn","useXpBtn","useFsxBtn","connectBridgeBtn","connectFsxBtn","disconnectPositionBtn","selectSimulatorPositionBtn","selectDevicePositionBtn"]){
    const button=document.getElementById(id);if(button){button.disabled=true;button.title="Position supplied by Unified EFB";}
  }
  $("#positionStatusBtn")?.removeAttribute("aria-haspopup");
  $("#positionStatusBtn")?.removeAttribute("aria-controls");
  $("#positionStatusBtn")?.setAttribute("aria-disabled","true");
  $("#positionStatusBtn")?.setAttribute("tabindex","-1");
  if(!trustedUnifiedEfbParent(window)){clearUnifiedEfbPosition("Unified simulator parent unavailable.");return}
  clearUnifiedEfbPosition("Waiting for the current Unified aircraft position.");
  let readySent=false,acknowledged=false,attempts=0,readyTimer=null,staleTimer=null;
  function ready(){
    if(!trustedUnifiedEfbParent(window)||acknowledged||attempts>=3)return;
    attempts++;
    readySent=true;
    window.parent.postMessage({type:"JEPPIRAN_SIM_POSITION_READY",version:1},UNIFIED_EFB_ORIGIN);
    readyTimer=setTimeout(ready,1000);
  }
  window.addEventListener("message",event=>{
    if(!readySent)return;
    const airport=readUnifiedEfbAirport(event,window);
    if(airport){
      // Require the existing ownship handshake to have established this exact
      // trusted parent. An ordinary position report cannot alter chart selection.
      if(acknowledged&&(!embeddedAirportContext||airport.generation>embeddedAirportContext.generation)){
        embeddedAirportContext=airport;applyEmbeddedAirportContext();
      }
      return;
    }
    const message=readUnifiedEfbPosition(event,window);
    if(!message)return;
    acknowledged=true;clearTimeout(readyTimer);clearTimeout(staleTimer);
    if(!message.valid){
      if(lastPosition)clearUnifiedEfbPosition("Unified simulator position unavailable.");
      else if($("#simStatus").textContent!=="Unified simulator position unavailable.")clearUnifiedEfbPosition("Unified simulator position unavailable.");
      return;
    }
    activePositionSource="unified";
    updatePositionUi(message.position,"unified");
    staleTimer=setTimeout(()=>clearUnifiedEfbPosition("Unified simulator position timed out."),5000);
  });
  window.addEventListener("pageshow",event=>{
    if(event.persisted){acknowledged=false;attempts=0;clearTimeout(readyTimer);clearTimeout(staleTimer);clearUnifiedEfbPosition("Waiting for the current Unified aircraft position.");ready()}
  });
  ready();
}
// Source information is accessible in both embedded and standalone chart views.
document.addEventListener("click",event=>{
  const info=event.target?.closest?.("[data-terminal-source-info]");
  if(info){event.preventDefault();showEmbeddedTerminalSourceInfo();}
});
if(IS_UNIFIED_EFB_EMBED){
  // Critical embed controls are hidden directly as well as by versioned CSS.
  const embeddedHidden=[...document.querySelectorAll('[data-route="simulator"],#simulatorView,#positionSourceDialog,.chart-layout-standalone-note,.cycle-pill,#positionStatusBtn,#viewerPositionBadge'),
    document.querySelector('#chartLayoutSettings input[value="carousel"]')?.closest("label")].filter(Boolean);
  for(const el of embeddedHidden){el.hidden=true;el.style.setProperty("display","none","important");}
  startUnifiedEfbPosition();
  startUnifiedEfbPinchBridge();
}else{
  setBridgeTarget(bridgeTargetSource);
}
if(!IS_UNIFIED_EFB_EMBED&&LOCAL_SIM_WEB){
  ensureLocalFsxSession(true);
}else if(!IS_UNIFIED_EFB_EMBED&&activePositionSource==="gps"){
  setTimeout(startDeviceGps,500);
}else if(!IS_UNIFIED_EFB_EMBED&&activePositionSource==="fsx"&&localStorage.getItem("fsxPcHost")){
  setBridgeTarget("fsx");
  setTimeout(()=>connectFsxRelay(localStorage.getItem("fsxPcHost")).catch(()=>{}),500);
}
/* ===== End position sources ===== */

window.addEventListener("jeppiran-taxi-route-updated",()=>updateAircraftMarker());
window.addEventListener("resize",()=>requestAnimationFrame(()=>{applyChartTransform();updateAircraftMarker()}));
window.addEventListener("orientationchange",()=>setTimeout(()=>{window.dispatchEvent(new Event("resize"));refitSelectedChartForLayout()},180));
window.addEventListener("jeppiran-cdfa-layout-changed",()=>{
  // CDFA occupies its own fixed column, never overlapping the PDF or its gestures.
  if(selectedChart)requestAnimationFrame(()=>refitSelectedChartForLayout());
});
if(new URLSearchParams(location.search).get("platform")!=="android-phone"&&
   "serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost")){
  // Never force a mid-session reload when a PWA worker is updated.
  // Let the browser activate waiting updates at the next natural reopen.
  navigator.serviceWorker.register("./service-worker.js",{updateViaCache:"none"}).catch(()=>{});
}
// Called by the Android system Back *gesture*; no floating Back button.
// Prefer moving up one in-app level rather than leaving the offline APK.
window.jeppiranAndroidBack=function(){
  const chartsView=$("#chartsView");
  if(chartsView?.classList.contains("active")){
    if(jpChartDrawerOpen){setFullscreenChartDrawer(false);return true}
    if(chartsView.classList.contains("jp-airport-picker-open")){closeAirportPicker();return true}
    if(selectedChart){
      cancelChartSwipe();
      if(document.body.classList.contains("viewer-fullscreen"))exitViewerFullscreen(true);
      selectAirport(selectedAirport);
      return true;
    }
    route("home");
    return true;
  }
  if(!$("#homeView").classList.contains("active")){route("home");return true}
  return false;
};
loadData();
const start=(location.hash||"#home").slice(1); const initial=["home","charts","wx","simulator","update"].includes(start)?start:"home"; renderRoute(initial); if(!location.hash)history.replaceState({route:initial},"","#"+initial);
if(initial==="update")refreshWebUpdates();
