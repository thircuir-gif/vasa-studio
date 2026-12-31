const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function core(name){
  const i=html.indexOf('const '+name+' = (() =>');
  assert(i>=0);
  return Function(html.slice(i,html.indexOf('\n})();',i)+6)+'\nreturn '+name)();
}
const VC=core('VC');
const P={"name":"Begonia vase","seed":41,"height":320,"width":190,"depthRatio":1,"profile":[0.62,0.72,0.86,0.97,1,0.98,0.9,0.78,0.64,0.54,0.5,0.54,0.66],"foot":0.06,"footClean":0.06,"rimClean":0.08,"lip":0,"lobes":0,"lobeDepth":0,"lobeSharp":1,"twist":0,"irregular":0,"detail":2,"bumps":0,"bumpSize":0.2,"bumpHeight":0.1,"strata":0,"strataDepth":0,"lean":0,"leanDir":0,"sides":0,"facet":0,"push":0,"pushDir":0,"pushHeight":0.5,"smoothness":0.6,"clay":"jade","finish":"biscuit","shrink":18,"mouthMin":40,"wall":5,"spareHeight":40,"moldMode":"auto","moldParts":3,"moldMax":6,"seamMode":"curved","seamRotation":0,"draft":3,"plasterWall":30,"adapt":2,"face":0,"faceDir":0,"faceSoft":0.3,"faceB":"smooth","faceBAmt":1,"bandBase":"asis","bandMid":"asis","bandTop":"asis","bandLow":0.3,"bandHigh":0.7,"bandSoft":0.08,"asym":0,"asymSeed":1,"asymShape":false,"seamMarks":true,"crisp":0,"secFoot":"begonia","secBody":"begonia","secMouth":"begonia","secSoft":0.2,"secLow":0.3,"secHigh":0.65,"secAmt":1,"tiers":0,"tierTurn":0,"tierStep":0,"tierShift":0,"tierBulge":0,"tierEdge":4,"tierLow":0,"tierHigh":0.8,"sway":0,"swayN":1,"swayDir":0,"coil":0,"rimShape":"level","rimN":5,"rimMm":15,"rimFlare":0,"rimSlant":0,"rimDir":0,"k1":"none","k1gap":12,"k1mm":2,"k1edge":0.5,"k1stretch":1,"k1var":0.4,"k1lo":0,"k1hi":1,"k1fade":0.05,"k1patch":0,"k1arc":360,"k1dir":0,"k2":"none","k2gap":5,"k2mm":0.8,"k2edge":0.5,"k2stretch":1,"k2var":0.4,"k2lo":0,"k2hi":1,"k2fade":0.05,"k2patch":0,"k2arc":360,"k2dir":0,"grain":0,"grainGap":2,"ease":true,"touches":[],"outline":null,"outBase":null,"depths":null,"secCut":null,"odd":0,"wander":0,"swells":0,"swellMm":14,"uneven":0,"loose":0,"luck":1,"preset":"Begonia vase","exportRes":"std"};
const f=VC.buildForm(P,...VC.gridFor({...VC.DEFAULTS,...P},...VC.RES2.std)),a=VC.analyze(f);
const A=Math.ceil(f.NC/a.seams.N)+4;
assert(f.rich);
const parts=VC.moldPieces(f,a,A,1);
for(const side of parts.slice(0,a.seams.N)) assert(side.positions.length>=3*2*(A+1)*f.NR);
assert(html.includes('VC.moldPieces(f, a, Math.ceil(nc / a.seams.N) + 4, 1)'));
console.log('Cavities retain all '+f.NR+' profile rows.');
