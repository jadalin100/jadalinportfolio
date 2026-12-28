/*! Koi pond adapted from Nagomi (https://github.com/msk1039/nagomi), changed for this site.
Required Notice: Copyright 2026 Mayank Kadam (https://github.com/msk1039)
PolyForm Noncommercial License 1.0.0: https://polyformproject.org/licenses/noncommercial/1.0.0 */
"use strict";(()=>{function U(i){return{kind:"num",...i}}function vt(i){return{kind:"range",...i}}function nt(i){return{kind:"color",...i}}function wn(i){return{kind:"rgb",...i}}function qc(i){return{kind:"vec2",...i}}function Qo(i){return{kind:"bool",...i}}function el(i){return{kind:"choice",...i}}function Bi(i){return{kind:"index",...i}}function Yc(i){return{kind:"text",...i}}function Ze(i,e={}){return{kind:"group",children:i,...e}}function Vn(i,e,t={}){return{kind:"list",item:i,defaults:e,...t}}function sr(i,e,t){return{kind:"collection",item:i,defaults:e,...t}}function ki(i,e){let t=i;for(let n of e){if(!t)return;if(t.kind==="group")t=typeof n=="string"?t.children[n]:void 0;else if(t.kind==="list"||t.kind==="collection")t=typeof n=="number"?t.item:void 0;else return}return t}function Hr(i){if(i.kind==="group"){let e={};for(let t of Object.keys(i.children))e[t]=Hr(i.children[t]);return e}return i.kind==="list"||i.kind==="collection"?structuredClone(i.defaults):structuredClone(i.default)}function Ns(i,e,t=[]){if(e(i,t),i.kind==="group")for(let n of Object.keys(i.children))Ns(i.children[n],e,[...t,n]);else if(i.kind==="list"||i.kind==="collection")for(let n=0;n<i.defaults.length;n+=1)Ns(i.item,e,[...t,n])}function md(i,e,t){let n=ki(e,i.of);if(n&&(n.kind==="list"||n.kind==="collection")){let r=t;for(let s of i.of){if(r===null||typeof r!="object")break;r=r[s]}return Array.isArray(r)?r.length:n.defaults.length}return 1}function tl(i,e,t,n){switch(i.kind){case"num":{if(typeof e!="number"||!Number.isFinite(e))return;let r=Math.min(i.max,Math.max(i.min,e));return i.int&&(r=Math.round(r)),r}case"range":{if(!Array.isArray(e)||e.length!==2)return;let[r,s]=e;if(typeof r!="number"||typeof s!="number")return;let a=Math.min(i.max,Math.max(i.min,r)),o=Math.min(i.max,Math.max(i.min,s));return a<=o?[a,o]:[o,a]}case"color":return typeof e!="number"||!Number.isFinite(e)?void 0:Math.min(16777215,Math.max(0,Math.round(e)));case"rgb":{if(!Array.isArray(e)||e.length!==3)return;let r=i.min??0,s=i.max??2,a=e.map(o=>typeof o=="number"&&Number.isFinite(o)?Math.min(s,Math.max(r,o)):void 0);return a.some(o=>o===void 0)?void 0:a}case"vec2":{if(!Array.isArray(e)||e.length!==2)return;let r=e.map(s=>typeof s=="number"&&Number.isFinite(s)?Math.min(i.max,Math.max(i.min,s)):void 0);return r.some(s=>s===void 0)?void 0:r}case"bool":return typeof e=="boolean"?e:void 0;case"choice":return i.options.some(r=>r.value===e)?e:void 0;case"index":{if(typeof e!="number"||!Number.isFinite(e))return;let r=md(i,t,n??Hr(t)),s=Math.max(0,r-1);return Math.min(s,Math.max(0,Math.round(e)))}case"text":return typeof e=="string"?e:void 0;default:return}}var nn=Math.PI*2,En={width:480,height:270};function Zc(){let i=(t,n)=>Math.floor(t+Math.random()*(n-t)),e=i(0,4);return e===0?{x:i(16,En.width-15),y:i(8,43)}:e===1?{x:i(En.width-42,En.width-7),y:i(16,En.height-15)}:e===2?{x:i(16,En.width-15),y:i(En.height-42,En.height-7)}:{x:i(8,43),y:i(16,En.height-15)}}function ar(i,e,t=20){return Ze({x:U({default:i,min:-t,max:t,step:.1}),y:U({default:e,min:-t,max:t,step:.1})})}var gd=Ze({name:Yc({default:"",hidden:!0}),base:nt({default:16777215}),accent:nt({default:16777215}),marking:nt({default:16777215}),fin:nt({default:16777215})}),xd=Ze({position:U({default:0,min:0,max:1,step:.005}),length:U({default:0,min:0,max:1,step:.005}),width:U({default:0,min:0,max:1,step:.01}),offset:U({default:0,min:-1,max:1,step:.01}),color:el({default:"accent",options:[{value:"accent",label:"Accent"},{value:"marking",label:"Marking"}]})}),yd=Vn(xd,[]),vd=Ze({initialCount:U({default:14,min:1,max:48,step:1,int:!0,label:"Koi count",effect:"koi:count"}),regularLength:vt({default:[27,40],min:5,max:80,step:.5,effect:"koi:body",keepsFamilyPreview:!0}),tinyEvery:U({default:2,min:2,max:12,step:1,int:!0,effect:"koi:body"}),tinyLength:vt({default:[16,22],min:5,max:60,step:.5,effect:"koi:body"}),regularWidthRatio:vt({default:[.17,.2],min:.05,max:.6,step:.005,effect:"koi:body",keepsFamilyPreview:!0}),tinyWidthRatio:vt({default:[.18,.22],min:.05,max:.6,step:.005,effect:"koi:body"}),eyeColor:nt({default:1513493,effect:"koi:appearance",keepsFamilyPreview:!0}),shadow:Ze({color:nt({default:729374,effect:"koi:appearance"}),surfaceOpacity:U({default:.38,min:0,max:1,step:.01}),deepOpacity:U({default:.56,min:0,max:1,step:.01}),offset:ar(4.4,10.4),depthOffset:ar(-3,-7)}),depth:Ze({initialRange:vt({default:[.05,.18],min:0,max:1,step:.01}),shallowRange:vt({default:[.04,.22],min:0,max:1,step:.01}),deepRange:vt({default:[.45,.75],min:0,max:1,step:.01}),surfaceDurationSeconds:vt({default:[8,22],min:0,max:60,step:.05}),deepDurationSeconds:vt({default:[4,10],min:0,max:60,step:.05}),changeProbability:U({default:.72,min:0,max:1,step:.01}),transitionSeconds:vt({default:[2,5],min:0,max:60,step:.05}),callRiseDepth:U({default:.035,min:0,max:1,step:.001}),callRiseSeconds:U({default:2.4,min:0,max:60,step:.05}),visualStart:U({default:.1,min:0,max:1,step:.01}),visualEnd:U({default:.72,min:0,max:1,step:.01}),deepBrightness:U({default:.59,min:0,max:2,step:.01}),deepSaturation:U({default:.76,min:0,max:2,step:.01}),deepWaterTint:wn({default:[.66,.84,.8],min:0,max:2,step:.01}),localDistortion:Ze({strength:U({default:2.3,min:0,max:20,step:.05}),lengthScale:U({default:.72,min:0,max:5,step:.01}),widthScale:U({default:1.85,min:0,max:5,step:.01}),waveFrequency:U({default:8.5,min:0,max:80,step:.5}),waveSpeed:U({default:2.4,min:-10,max:10,step:.05})})}),feeding:Ze({intervalSeconds:vt({default:[1,4],min:0,max:60,step:.05}),retryDelaySeconds:vt({default:[.55,1.35],min:0,max:60,step:.05}),eligibleDepth:U({default:.23,min:0,max:1,step:.01}),eligibleSpeedFraction:U({default:.62,min:0,max:2,step:.01}),mouthForwardOffset:U({default:.66,min:0,max:3,step:.01}),animationDurationSeconds:U({default:.24,min:0,max:10,step:.01})}),callResponse:Ze({minimumDelaySeconds:U({default:.04,min:0,max:10,step:.01}),distanceAtMaximumDelay:U({default:360,min:0,max:2e3,step:5}),maximumDistanceDelaySeconds:U({default:1.05,min:0,max:10,step:.01}),distanceExponent:U({default:1.5,min:0,max:5,step:.05}),randomJitterSeconds:U({default:.18,min:0,max:5,step:.01}),temperamentDelaySeconds:U({default:.22,min:0,max:5,step:.01}),targetLifetimeSeconds:U({default:4.4,min:0,max:30,step:.1}),chaseBoostSeconds:U({default:2.6,min:0,max:30,step:.1}),chaseSpeedMultiplier:U({default:2.3,min:0,max:10,step:.05}),initialExtraSpeedMultiplier:U({default:.34,min:0,max:5,step:.01})})},{label:"Koi"}),_d=Vn(gd,[{name:"Kohaku",base:15854299,accent:14437167,marking:2565407,fin:15130058},{name:"Sanke",base:15920092,accent:14635058,marking:2105631,fin:15195854},{name:"Showa",base:15656661,accent:14239790,marking:2369058,fin:13221802},{name:"Ogon",base:15182385,accent:13596198,marking:7881503,fin:14258730},{name:"Tancho",base:15920092,accent:14304304,marking:2696995,fin:15195854},{name:"Shiro",base:15394266,accent:2435109,marking:5200986,fin:14144199}],{label:"Koi palettes",effect:"koi:appearance",keepsFamilyPreview:!0}),Sd=Vn(yd,[[{position:.17,length:.09,width:.74,offset:.04,color:"accent"},{position:.48,length:.115,width:.69,offset:-.12,color:"accent"},{position:.76,length:.085,width:.62,offset:.16,color:"accent"}],[{position:.19,length:.095,width:.7,offset:.04,color:"accent"},{position:.58,length:.105,width:.66,offset:-.14,color:"accent"},{position:.38,length:.045,width:.3,offset:.38,color:"marking"},{position:.79,length:.04,width:.28,offset:-.36,color:"marking"}],[{position:.15,length:.082,width:.63,offset:-.05,color:"accent"},{position:.53,length:.092,width:.58,offset:.17,color:"accent"},{position:.32,length:.09,width:.72,offset:.1,color:"marking"},{position:.73,length:.105,width:.67,offset:-.14,color:"marking"}],[],[{position:.16,length:.07,width:.52,offset:0,color:"accent"}],[{position:.22,length:.092,width:.68,offset:.08,color:"accent"},{position:.51,length:.09,width:.6,offset:-.18,color:"accent"},{position:.79,length:.074,width:.54,offset:.22,color:"accent"}]],{label:"Koi markings",effect:"koi:appearance",keepsFamilyPreview:!0}),bd=Ze({body:nt({default:16777215}),light:nt({default:16777215}),accent:nt({default:16777215}),fin:nt({default:16777215}),eye:nt({default:16777215})}),Md=Ze({visibleSchoolCount:U({default:3,min:0,max:32,step:1,int:!0,effect:"tiny-fish:respawn"}),bodyLength:vt({default:[5.8,8.2],min:1,max:30,step:.1,effect:"tiny-fish:respawn"}),bodyWidthRatio:vt({default:[.1,.32],min:.02,max:1,step:.01,effect:"tiny-fish:respawn"}),tailLengthScale:U({default:.34,min:0,max:3,step:.01}),tailWidthScale:U({default:.92,min:0,max:3,step:.01}),finReachScale:U({default:1.28,min:0,max:3,step:.01}),eyeRadius:U({default:.28,min:0,max:2,step:.01}),cruiseSpeed:vt({default:[19,27],min:1,max:100,step:.5,effect:"tiny-fish:respawn"}),speedVariation:U({default:.46,min:0,max:2,step:.01}),edgeMargin:U({default:14,min:0,max:100,step:1}),neighbourRadius:U({default:25,min:0,max:200,step:1}),separationRadius:U({default:6.2,min:0,max:100,step:.1}),cohesionStrength:U({default:.62,min:0,max:10,step:.01}),alignmentStrength:U({default:.56,min:0,max:10,step:.01}),separationStrength:U({default:2.8,min:0,max:10,step:.01}),swirlStrength:U({default:.46,min:0,max:10,step:.01}),wanderStrength:U({default:.34,min:0,max:10,step:.01}),edgeStrength:U({default:4.8,min:0,max:20,step:.01}),steeringResponse:U({default:4.7,min:0,max:20,step:.01}),maximumTurnRate:U({default:2.4,min:0,max:20,step:.01}),flee:Ze({reactionRadius:U({default:270,min:0,max:1e3,step:1}),propagationSpeed:U({default:180,min:0,max:1e3,step:1}),randomDelay:U({default:.16,min:0,max:5,step:.01}),duration:vt({default:[1.45,2.35],min:0,max:60,step:.05}),speed:vt({default:[49,64],min:0,max:200,step:1}),directionStrength:U({default:5.8,min:0,max:20,step:.01}),schoolingStrength:U({default:.58,min:0,max:10,step:.01}),initialImpulse:U({default:13,min:0,max:100,step:.5})}),shadow:Ze({color:nt({default:1193263}),opacity:U({default:.28,min:0,max:1,step:.01}),offset:ar(1.5,2.8)},{effect:"tiny-fish:render"}),palettes:Vn(bd,[{body:16770669,light:16774048,accent:16747586,fin:16762967,eye:2111032},{body:5693436,light:11727615,accent:3700717,fin:8777215,eye:1522514},{body:16741037,light:16759506,accent:16765022,fin:16751554,eye:5056832},{body:11070792,light:14548876,accent:3718008,fin:12973421,eye:2442549}],{effect:"tiny-fish:render"})},{label:"Tiny fish"}),wd=Ze({x:U({default:0,min:-80,max:560,step:1,effect:"tiny-fish:shift"}),y:U({default:0,min:-80,max:350,step:1,effect:"tiny-fish:shift"}),count:U({default:1,min:1,max:80,step:1,int:!0}),heading:U({default:0,min:-nn,max:nn,step:.01}),spreadX:U({default:20,min:0,max:100,step:1}),spreadY:U({default:12,min:0,max:100,step:1}),palette:Bi({default:0,of:["tiny-fish","palettes"]}),sizeScale:U({default:1,min:.2,max:3,step:.01}),speedScale:U({default:1,min:.2,max:3,step:.01}),swirlDirection:el({default:1,options:[{value:-1,label:"Left"},{value:1,label:"Right"}]})}),Ed=sr(wd,[{x:174,y:82,count:24,heading:.35,spreadX:32,spreadY:15,palette:0,sizeScale:.88,speedScale:1.04,swirlDirection:1},{x:343,y:174,count:15,heading:2.75,spreadX:22,spreadY:11,palette:1,sizeScale:1.08,speedScale:.95,swirlDirection:-1},{x:139,y:204,count:34,heading:-.72,spreadX:40,spreadY:18,palette:2,sizeScale:.82,speedScale:1.12,swirlDirection:1},{x:377,y:69,count:19,heading:2.2,spreadX:28,spreadY:13,palette:3,sizeScale:.94,speedScale:1,swirlDirection:-1}],{label:"Tiny fish schools",countFrom:["tiny-fish","visibleSchoolCount"],max:32,effect:"tiny-fish:respawn",create:i=>{let e=i,t=(s,a)=>s+Math.random()*(a-s),n=(s,a)=>Math.floor(t(s,a)),r=(s,a)=>Number(t(s,a).toFixed(2));return{x:n(48,En.width-47),y:n(38,En.height-37),count:n(10,19),heading:r(-Math.PI,Math.PI),spreadX:n(18,41),spreadY:n(9,21),palette:n(0,e["tiny-fish"].palettes.length),sizeScale:r(.8,1.14),speedScale:r(.88,1.14),swirlDirection:Math.random()<.5?-1:1}}}),Td=Ze({deepColor:wn({default:[.486,.718,.631],min:0,max:1,step:.001}),shallowColor:wn({default:[.145,.395,.255],min:0,max:1,step:.001}),speckColor:wn({default:[.02,.065,.04],min:0,max:1,step:.001}),verticalTone:U({default:.8,min:0,max:1,step:.01}),grainScale:U({default:.54,min:0,max:2,step:.01}),edgeDarkening:U({default:.57,min:0,max:1,step:.01})},{label:"Pond bed",effect:"pond-bed"});function nl(i){return Ze({maximumActive:U({default:i.maximumActive,min:0,max:64,step:1,int:!0,description:"Kept under MAX_RIPPLES (64) across all three ripple types combined."}),ripplesPerEvent:U({default:i.ripplesPerEvent,min:1,max:20,step:1,int:!0}),intervalSeconds:U({default:i.intervalSeconds,min:.005,max:.5,step:.001}),initialStrength:U({default:i.initialStrength,min:0,max:5,step:.01}),strengthFalloff:U({default:i.strengthFalloff,min:0,max:5,step:.01}),lifetime:U({default:i.lifetime,min:0,max:10,step:.05}),startRadius:U({default:i.startRadius,min:0,max:20,step:.1}),expansionSpeed:U({default:i.expansionSpeed,min:0,max:200,step:1}),distortion:U({default:i.distortion,min:0,max:20,step:.05}),bandSharpness:U({default:i.bandSharpness,min:0,max:2,step:.01}),fadeStart:U({default:i.fadeStart,min:0,max:1,step:.01}),strengthDecay:U({default:i.strengthDecay,min:0,max:2,step:.01})})}var Cd=Ze({types:Ze({touch:nl({maximumActive:16,ripplesPerEvent:5,intervalSeconds:.023,initialStrength:1,strengthFalloff:.92,lifetime:2.2,startRadius:4,expansionSpeed:62,distortion:5.55,bandSharpness:.3,fadeStart:.58,strengthDecay:.18}),rain:nl({maximumActive:48,ripplesPerEvent:3,intervalSeconds:.103,initialStrength:1.55,strengthFalloff:1,lifetime:1.25,startRadius:.8,expansionSpeed:30,distortion:4.8,bandSharpness:.62,fadeStart:.34,strengthDecay:.18}),mouth:nl({maximumActive:10,ripplesPerEvent:1,intervalSeconds:.08,initialStrength:.5,strengthFalloff:.65,lifetime:.9,startRadius:1.2,expansionSpeed:17,distortion:10.4,bandSharpness:.7,fadeStart:.25,strengthDecay:.45})}),rainEmitter:Ze({dropsPerSecond:U({default:12,min:0,max:200,step:1}),frequencyVariation:U({default:.35,min:0,max:1,step:.01}),maximumDropsPerFrame:U({default:40,min:1,max:200,step:1,int:!0}),edgeMargin:U({default:5,min:0,max:100,step:1})})},{label:"Ripples"}),Ad=Ze({direction:qc({default:[1,0],min:-1,max:1,step:.01}),frequency:U({default:20,min:0,max:80,step:.5}),speed:U({default:1,min:-10,max:10,step:.05}),strength:U({default:1,min:0,max:5,step:.01})}),Rd=Ze({showCurrentEffect:Qo({default:!0}),clarity:U({default:0,min:0,max:1,step:.01}),colorTint:wn({default:[.96,1.02,1],min:0,max:2,step:.001}),largeCurrentColor:wn({default:[.022,.068,.047],min:0,max:1,step:5e-4}),largeCurrentCoreColor:wn({default:[.052,.155,.108],min:0,max:1,step:5e-4}),secondaryLargeCurrentColor:wn({default:[.022,.068,.047],min:0,max:1,step:5e-4}),secondaryLargeCurrentCoreColor:wn({default:[.052,.155,.108],min:0,max:1,step:5e-4}),detailCurrentColor:wn({default:[.01,.034,.023],min:0,max:1,step:5e-4}),detailCurrentCoreColor:wn({default:[.028,.09,.061],min:0,max:1,step:5e-4}),largeCellSize:U({default:908,min:1,max:2e3,step:1}),largeCurrentOpacity:U({default:.99,min:0,max:2,step:.01}),largeCurrentSpeed:U({default:1,min:-10,max:10,step:.05}),secondaryLargeCellSize:U({default:10,min:1,max:2e3,step:1}),secondaryLargeCurrentOpacity:U({default:.15,min:0,max:2,step:.01}),secondaryLargeCurrentSpeed:U({default:1,min:-10,max:10,step:.05}),detailCellSize:U({default:20,min:1,max:2e3,step:1}),detailCurrentOpacity:U({default:.9,min:0,max:2,step:.01}),detailCurrentSpeed:U({default:1,min:-10,max:10,step:.05}),currentDistortion:Ze({amplitude:U({default:.015,min:0,max:1,step:.001}),waves:Vn(Ad,[{direction:[.94,.34],frequency:22,speed:.92,strength:1.2},{direction:[-.38,.92],frequency:31,speed:.51,strength:.55},{direction:[.71,.71],frequency:59,speed:-6.38,strength:.28}])})},{label:"Water",effect:"water"}),Pd=Ze({base:nt({default:16777215}),light:nt({default:16777215}),shade:nt({default:16777215}),vein:nt({default:16777215}),center:nt({default:16777215})}),Id=Ze({outerPetal:nt({default:16777215}),innerPetal:nt({default:16777215}),petalLight:nt({default:16777215}),center:nt({default:16777215}),centerDark:nt({default:16777215})}),Kc=Ze({visibleLeafCount:U({default:15,min:0,max:32,step:1,int:!0,effect:"lotus:rebuild"}),visibleFlowerCount:U({default:4,min:0,max:16,step:1,int:!0,effect:"lotus:rebuild"}),radiusScale:U({default:1.18,min:0,max:5,step:.01}),flowerRadiusScale:U({default:2.38,min:0,max:5,step:.01}),leafSegments:U({default:24,min:3,max:64,step:1,int:!0}),veinCount:U({default:5,min:0,max:20,step:1,int:!0}),notchHalfAngle:U({default:.3,min:0,max:Math.PI,step:.01}),verticalScale:U({default:.92,min:0,max:2,step:.01}),driftX:U({default:.7,min:0,max:20,step:.01}),driftY:U({default:.55,min:0,max:20,step:.01}),rotationAmount:U({default:.055,min:0,max:2,step:.001}),shadow:Ze({color:nt({default:666406}),opacity:U({default:.5,min:0,max:1,step:.01}),offset:ar(4.8,10.4)},{effect:"lotus:rebuild"}),leafPalettes:Vn(Pd,[{base:6266232,light:7776900,shade:4750438,vein:4157534,center:5211755},{base:5672815,light:7119227,shade:4288347,vein:3696211,center:4816227}],{effect:"lotus:rebuild"}),flowerPalettes:Vn(Id,[{outerPetal:15899306,innerPetal:16762060,petalLight:16769506,center:15908165,centerDark:12152113},{outerPetal:15304108,innerPetal:16431054,petalLight:16768230,center:16107083,centerDark:12415792}],{effect:"lotus:rebuild"})},{label:"Lotus",effect:"lotus:rebuild"}),Ld=Ze({x:U({default:0,min:-80,max:560,step:1}),y:U({default:0,min:-80,max:350,step:1}),radius:U({default:20,min:1,max:60,step:.5}),angle:U({default:0,min:-nn,max:nn,step:.01}),phase:U({default:0,min:-nn,max:nn,step:.01}),palette:Bi({default:0,of:["lotus","leafPalettes"]})}),Dd=sr(Ld,[{x:-3,y:37,radius:22,angle:.35,phase:.2,palette:0},{x:76,y:17,radius:16,angle:2.15,phase:1.4,palette:1},{x:431,y:18,radius:23,angle:2.75,phase:2.2,palette:0},{x:476,y:88,radius:17,angle:4.25,phase:3.3,palette:1},{x:460,y:151,radius:23,angle:.95,phase:4.6,palette:0},{x:488,y:216,radius:20,angle:3.55,phase:5.4,palette:1},{x:395,y:252,radius:22,angle:5.3,phase:.9,palette:0},{x:113,y:260,radius:28,angle:4.65,phase:2.8,palette:1},{x:31,y:230,radius:19,angle:1.85,phase:4.1,palette:0},{x:140,y:10,radius:21,angle:.7,phase:5.9,palette:1},{x:330,y:7,radius:14,angle:3.85,phase:1.8,palette:0},{x:447,y:57,radius:20,angle:5.65,phase:3.8,palette:1},{x:82,y:76,radius:32,angle:1.25,phase:4.9,palette:0},{x:414,y:194,radius:23,angle:4.85,phase:2.5,palette:1},{x:444,y:224,radius:20,angle:2.85,phase:2.5,palette:1},{x:10,y:165,radius:14,angle:2.55,phase:2.5,palette:0},{x:451,y:246,radius:10,angle:.15,phase:3.1,palette:1},{x:58,y:202,radius:15,angle:5.15,phase:5,palette:0},{x:374,y:31,radius:19,angle:2.25,phase:1.1,palette:1}],{label:"Lotus placements",countFrom:["lotus","visibleLeafCount"],max:32,effect:"lotus:rebuild",create:()=>{let i=(t,n)=>Math.floor(t+Math.random()*(n-t)),e=(t,n)=>Number((t+Math.random()*(n-t)).toFixed(2));return{...Zc(),radius:i(12,27),angle:e(0,Math.PI*2),phase:e(0,Math.PI*2),palette:i(0,Kc.children.leafPalettes.defaults.length)}}}),Nd=Ze({leafIndex:Bi({default:0,of:["lotus-leaves"]}),radius:U({default:5,min:1,max:15,step:.1}),offsetX:U({default:0,min:-5,max:5,step:.05}),offsetY:U({default:0,min:-5,max:5,step:.05}),rotation:U({default:0,min:-nn,max:nn,step:.01}),palette:Bi({default:0,of:["lotus","flowerPalettes"]})}),Ud=sr(Nd,[{leafIndex:12,radius:5.4,offsetX:.5,offsetY:-.5,rotation:.25,palette:0},{leafIndex:13,radius:5,offsetX:-.8,offsetY:.3,rotation:.75,palette:1},{leafIndex:7,radius:4.8,offsetX:2,offsetY:-1,rotation:.45,palette:0},{leafIndex:9,radius:4.5,offsetX:-1,offsetY:.5,rotation:.15,palette:1}],{label:"Lotus flowers",countFrom:["lotus","visibleFlowerCount"],max:16,effect:"lotus:rebuild",create:i=>{let e=i,t=(a,o)=>Math.floor(a+Math.random()*(o-a)),n=(a,o)=>Number((a+Math.random()*(o-a)).toFixed(2)),r=e["lotus-leaves"].length,s=Math.max(1,Math.min(r,Math.round(e.lotus.visibleLeafCount)));return{leafIndex:t(0,s),radius:n(4.2,6.2),offsetX:n(-2.2,2.2),offsetY:n(-2.2,2.2),rotation:n(0,Math.PI*2),palette:t(0,e.lotus.flowerPalettes.length)}}}),Fd=Ze({base:nt({default:16777215}),light:nt({default:16777215}),shade:nt({default:16777215}),center:nt({default:16777215})}),Hi=32,Od=Ze({enabled:Qo({default:!0,description:"Leaves drift away from touch, mouth, and rain ripples as the ring passes under them."}),strength:U({default:.8,min:0,max:8,step:.1,unit:"px",description:"Peak push of a leaf right next to a full-strength ripple."}),bandWidth:U({default:7,min:1,max:30,step:.5,unit:"px",description:"Width of the ring front that pushes leaves. Wider rings move more leaves at once."}),falloffDistance:U({default:181,min:5,max:200,step:1,unit:"px",description:"Distance from the ripple at which the push has halved."}),maxPush:U({default:6,min:0,max:10,step:.1,unit:"px",description:"Hard limit on how far overlapping ripples can move a leaf."}),spin:U({default:.39,min:0,max:1.5,step:.01,unit:"rad",description:"Slight twist a leaf picks up while a ripple passes it."}),touchWeight:U({default:.8,min:0,max:2,step:.05}),mouthWeight:U({default:.4,min:0,max:2,step:.05}),rainWeight:U({default:1.4,min:0,max:2,step:.05})},{label:"Ripple response",effect:"duckweed:live"}),Bd=Ze({visiblePatchCount:U({default:8,min:0,max:16,step:1,int:!0}),minimumLeafRadius:U({default:1.05,min:0,max:10,step:.01}),maximumLeafRadius:U({default:3.35,min:0,max:10,step:.01}),verticalScale:U({default:.76,min:0,max:2,step:.01}),pairChance:U({default:.42,min:0,max:1,step:.01}),spreadExponent:U({default:.68,min:0,max:3,step:.01}),driftX:U({default:5.55,min:0,max:30,step:.01}),driftY:U({default:5.42,min:0,max:30,step:.01}),rotationAmount:U({default:.045,min:0,max:2,step:.001}),shadow:Ze({color:nt({default:1194797}),opacity:U({default:.24,min:0,max:1,step:.01}),offset:ar(1.4,5.1)}),rippleResponse:Od,palettes:Vn(Fd,[{base:7326031,light:10217068,shade:4560446,center:12840565},{base:8639323,light:11660662,shade:5545539,center:13693578}])},{label:"Duckweed",effect:"duckweed:rebuild"}),kd=Ze({x:U({default:0,min:-80,max:560,step:1}),y:U({default:0,min:-80,max:350,step:1}),radius:U({default:20,min:1,max:100,step:1}),count:U({default:20,min:0,max:250,step:1,int:!0}),phase:U({default:0,min:-nn,max:nn,step:.01}),palette:Bi({default:0,of:["duckweed","palettes"]})}),Hd=sr(kd,[{x:28,y:45,radius:30,count:42,phase:.3,palette:0},{x:102,y:17,radius:22,count:28,phase:1.7,palette:1},{x:447,y:34,radius:77,count:138,phase:2.8,palette:0},{x:470,y:116,radius:25,count:34,phase:4.1,palette:1},{x:451,y:225,radius:31,count:44,phase:5.3,palette:0},{x:378,y:259,radius:22,count:29,phase:.9,palette:1},{x:71,y:244,radius:29,count:40,phase:3.4,palette:0},{x:13,y:168,radius:64,count:200,phase:4.8,palette:0}],{label:"Duckweed patches",countFrom:["duckweed","visiblePatchCount"],max:Hi,effect:"duckweed:rebuild",create:i=>{let e=i,t=(r,s)=>Math.floor(r+Math.random()*(s-r)),n=(r,s)=>Number((r+Math.random()*(s-r)).toFixed(2));return{...Zc(),radius:t(18,43),count:t(18,33),phase:n(0,Math.PI*2),palette:t(0,e.duckweed.palettes.length)}}}),zd=Ze({wing:nt({default:16777215}),wingLight:nt({default:16777215}),accent:nt({default:16777215}),body:nt({default:16777215})}),Vd=Ze({visibleCount:U({default:4,min:0,max:12,step:1,int:!0}),edgeMargin:U({default:14,min:0,max:100,step:1}),bodyLength:U({default:3.8,min:0,max:20,step:.1}),bodyWidth:U({default:.32,min:0,max:5,step:.01}),headRadius:U({default:.72,min:0,max:5,step:.01}),wingLength:U({default:4.7,min:0,max:20,step:.1}),wingWidth:U({default:5.4,min:0,max:20,step:.1}),wingSpotRadius:U({default:.58,min:0,max:5,step:.01}),minimumSpeed:U({default:8.5,min:0,max:100,step:.5}),maximumSpeed:U({default:30.5,min:0,max:100,step:.5}),flowerApproachSpeed:U({default:18,min:0,max:100,step:.5}),turnResponsiveness:U({default:3.4,min:0,max:20,step:.01}),wanderTargetDistance:vt({default:[42,105],min:0,max:300,step:1}),wanderTargetTurnRange:U({default:2.2,min:0,max:nn,step:.01}),randomTurnInterval:vt({default:[.32,1.15],min:0,max:30,step:.01}),randomTurnAngle:U({default:.72,min:0,max:nn,step:.01}),sharpTurnChance:U({default:.18,min:0,max:1,step:.01}),sharpTurnAngle:U({default:1.45,min:0,max:nn,step:.01}),turnSmoothing:U({default:3.1,min:0,max:20,step:.01}),curvedFlightStrength:U({default:.34,min:0,max:5,step:.01}),curvedFlightFrequency:vt({default:[.65,1.35],min:0,max:10,step:.01}),speedVariation:U({default:.27,min:0,max:2,step:.01}),flowerArrivalRadius:U({default:7.5,min:0,max:50,step:.1}),flowerOrbitRadius:vt({default:[7,12],min:0,max:50,step:.1}),flowerOrbitSpeed:vt({default:[.9,1.5],min:0,max:10,step:.01}),wanderDuration:vt({default:[3.8,7.4],min:0,max:60,step:.05}),flowerVisitDuration:vt({default:[2.2,4.6],min:0,max:60,step:.05}),flowerRestDuration:vt({default:[.8,1.8],min:0,max:60,step:.05}),flowerVisitChance:U({default:.92,min:0,max:1,step:.01}),flapSpeed:vt({default:[17.5,31.5],min:0,max:100,step:.5}),driftAmount:U({default:1.3,min:0,max:10,step:.01}),shadow:Ze({color:nt({default:1521455}),opacity:U({default:.2,min:0,max:1,step:.01}),offset:ar(2.4,3.2),scale:U({default:.82,min:0,max:3,step:.01})}),palettes:Vn(zd,[{wing:15967820,wingLight:16765803,accent:7685259,body:4074805},{wing:7453928,wingLight:12117237,accent:3234717,body:2701127},{wing:15300765,wingLight:16757957,accent:9388395,body:4796476},{wing:12902232,wingLight:15398538,accent:5278817,body:3359289}])},{label:"Butterflies",effect:"butterflies:keep"}),Gd=Ze({x:U({default:0,min:-80,max:560,step:1}),y:U({default:0,min:-80,max:350,step:1}),phase:U({default:0,min:-nn,max:nn,step:.01}),palette:Bi({default:0,of:["butterflies","palettes"]})}),Wd=sr(Gd,[{x:56,y:61,phase:.2,palette:0},{x:416,y:71,phase:1.9,palette:1},{x:394,y:214,phase:3.6,palette:2},{x:101,y:218,phase:5.2,palette:3},{x:244,y:30,phase:.9,palette:1},{x:252,y:242,phase:4.4,palette:0}],{label:"Butterfly spawns",countFrom:["butterflies","visibleCount"],max:24,effect:"butterflies:respawn",create:i=>{let e=i,t=(r,s)=>Math.floor(r+Math.random()*(s-r)),n=(r,s)=>Number((r+Math.random()*(s-r)).toFixed(2));return{x:t(24,En.width-23),y:t(24,En.height-23),phase:n(0,Math.PI*2),palette:t(0,e.butterflies.palettes.length)}}}),Bt=Ze({koi:vd,"koi-palettes":_d,"koi-patterns":Sd,"tiny-fish":Md,"tiny-fish-schools":Ed,"pond-bed":Td,water:Rd,ripples:Cd,lotus:Kc,"lotus-leaves":Dd,"lotus-flowers":Ud,duckweed:Bd,"duckweed-patches":Hd,butterflies:Vd,"butterfly-spawns":Wd}),Kx=Object.keys(Bt.children);var il="sunny",Jc=[{id:"sunny",label:"Sunny",tint:[1,1,1],brightness:1,contrast:1,saturation:1,vignette:0,cloudStrength:0,lightColor:[1,.94,.72],lightStrength:0,lightDirection:[-.58,.82],rainStrength:0,config:{koi:{shadow:{color:729374}},"pond-bed":{deepColor:[.486,.718,.631],shallowColor:[.145,.395,.255],verticalTone:.8,edgeDarkening:.57},water:{colorTint:[.96,1.02,1],largeCurrentColor:[.022,.068,.047],largeCurrentCoreColor:[.052,.155,.108],largeCellSize:908,largeCurrentOpacity:.99,largeCurrentSpeed:1,secondaryLargeCurrentColor:[.022,.068,.047],secondaryLargeCurrentCoreColor:[.052,.155,.108],secondaryLargeCellSize:10,secondaryLargeCurrentOpacity:.15,secondaryLargeCurrentSpeed:1,detailCurrentColor:[.01,.034,.023],detailCurrentCoreColor:[.028,.09,.061],detailCellSize:20,detailCurrentOpacity:.9,detailCurrentSpeed:1}}},{id:"rain",label:"Rain",tint:[.67,.86,.96],brightness:.72,contrast:.94,saturation:.72,vignette:.28,cloudStrength:.78,lightColor:[.54,.75,.86],lightStrength:.045,lightDirection:[.36,.93],rainStrength:10,config:{koi:{shadow:{color:729374}},"pond-bed":{deepColor:[.486,.718,.631],shallowColor:[.145,.395,.255],verticalTone:.8,edgeDarkening:.57},water:{colorTint:[.96,1.02,1],largeCurrentColor:[.01188,.0612,.06298],largeCurrentCoreColor:[.02496,.1426,.15552],largeCellSize:908,largeCurrentOpacity:1.1088,largeCurrentSpeed:1.42,secondaryLargeCurrentColor:[.01056,.05712,.06674],secondaryLargeCurrentCoreColor:[.02288,.1364,.16416],secondaryLargeCellSize:10,secondaryLargeCurrentOpacity:.138,secondaryLargeCurrentSpeed:1.18,detailCurrentColor:[.0062,.034,.02944],detailCurrentCoreColor:[.01624,.0936,.08296],detailCellSize:20,detailCurrentOpacity:1.152,detailCurrentSpeed:1.72}}},{id:"deep-clear",label:"Deep clear",tint:[1,1,1],brightness:1,contrast:1,saturation:1,vignette:0,cloudStrength:0,lightColor:[1,.94,.72],lightStrength:0,lightDirection:[-.58,.82],rainStrength:0,config:{koi:{shadow:{color:729374}},"pond-bed":{deepColor:[.09,.15,.18],shallowColor:[.05,.02,.02],verticalTone:.99,edgeDarkening:.57},water:{colorTint:[.96,1.02,1],largeCurrentColor:[.022,.068,.047],largeCurrentCoreColor:[.03744,.2325,.135],largeCellSize:908,largeCurrentOpacity:.59,largeCurrentSpeed:1,secondaryLargeCurrentColor:[.022,.068,.047],secondaryLargeCurrentCoreColor:[.052,.155,.108],secondaryLargeCellSize:10,secondaryLargeCurrentOpacity:.1,secondaryLargeCurrentSpeed:1,detailCurrentColor:[.01,.034,.023],detailCurrentCoreColor:[.028,.09,.061],detailCellSize:20,detailCurrentOpacity:.2,detailCurrentSpeed:1}}},{id:"overcast",label:"Overcast",tint:[.87,.96,1.02],brightness:.86,contrast:.9,saturation:.78,vignette:.1,cloudStrength:.62,lightColor:[.72,.84,.9],lightStrength:.035,lightDirection:[.42,.9],rainStrength:0,config:{koi:{shadow:{color:729374}},"pond-bed":{deepColor:[.486,.718,.631],shallowColor:[.145,.395,.255],verticalTone:.8,edgeDarkening:.57},water:{colorTint:[.96,1.02,1],largeCurrentColor:[.01452,.05848,.04935],largeCurrentCoreColor:[.03224,.1364,.11664],largeCellSize:908,largeCurrentOpacity:.693,largeCurrentSpeed:.54,secondaryLargeCurrentColor:[.01276,.05576,.05264],secondaryLargeCurrentCoreColor:[.02808,.1333,.12528],secondaryLargeCellSize:10,secondaryLargeCurrentOpacity:.087,secondaryLargeCurrentSpeed:.42,detailCurrentColor:[.007,.03128,.02484],detailCurrentCoreColor:[.01848,.0864,.06832],detailCellSize:20,detailCurrentOpacity:.495,detailCurrentSpeed:.7}}},{id:"mist",label:"Mist",tint:[.76,.9,.88],brightness:.8,contrast:.86,saturation:.68,vignette:.14,cloudStrength:.82,lightColor:[.78,.93,.88],lightStrength:.025,lightDirection:[.32,.95],rainStrength:0,config:{koi:{shadow:{color:729374}},"pond-bed":{deepColor:[.486,.718,.631],shallowColor:[.145,.395,.255],verticalTone:.8,edgeDarkening:.57},water:{colorTint:[.96,1.02,1],largeCurrentColor:[.01276,.06256,.03666],largeCurrentCoreColor:[.02912,.1364,.081],largeCellSize:1089.6,largeCurrentOpacity:.4356,largeCurrentSpeed:.24,secondaryLargeCurrentColor:[.01144,.05848,.03572],secondaryLargeCurrentCoreColor:[.026,.1271,.07776],secondaryLargeCellSize:17,secondaryLargeCurrentOpacity:.054,secondaryLargeCurrentSpeed:.18,detailCurrentColor:[.0062,.03332,.01978],detailCurrentCoreColor:[.0168,.0846,.05002],detailCellSize:26,detailCurrentOpacity:.288,detailCurrentSpeed:.3}}},{id:"sunset",label:"Sunset",tint:[1.08,.86,.7],brightness:.93,contrast:1.06,saturation:1.1,vignette:.2,cloudStrength:.16,lightColor:[1,.42,.15],lightStrength:.2,lightDirection:[-.7,.72],rainStrength:0,config:{koi:{shadow:{color:729374}},"pond-bed":{deepColor:[.486,.718,.631],shallowColor:[.145,.395,.255],verticalTone:.8,edgeDarkening:.57},water:{colorTint:[.96,1.02,1],largeCurrentColor:[.03124,.05168,.0235],largeCurrentCoreColor:[.06968,.1054,.0432],largeCellSize:908,largeCurrentOpacity:.9108,largeCurrentSpeed:.72,secondaryLargeCurrentColor:[.0264,.04216,.02162],secondaryLargeCurrentCoreColor:[.06656,.1023,.0432],secondaryLargeCellSize:10,secondaryLargeCurrentOpacity:.099,secondaryLargeCurrentSpeed:.5,detailCurrentColor:[.0128,.02856,.01334],detailCurrentCoreColor:[.03808,.0774,.0305],detailCellSize:20,detailCurrentOpacity:.468,detailCurrentSpeed:.86}}},{id:"moonlight",label:"Moonlight",tint:[.5,.7,1.04],brightness:.6,contrast:1.08,saturation:.76,vignette:.42,cloudStrength:.3,lightColor:[.46,.68,1],lightStrength:.14,lightDirection:[.68,.74],rainStrength:0,config:{koi:{shadow:{color:729374}},"pond-bed":{deepColor:[.486,.718,.631],shallowColor:[.145,.395,.255],verticalTone:.8,edgeDarkening:.57},water:{colorTint:[.96,1.02,1],largeCurrentColor:[.01144,.05304,.0705],largeCurrentCoreColor:[.02496,.1147,.17496],largeCellSize:908,largeCurrentOpacity:.7128,largeCurrentSpeed:.34,secondaryLargeCurrentColor:[.01012,.0476,.07426],secondaryLargeCurrentCoreColor:[.02184,.1054,.18144],secondaryLargeCellSize:10,secondaryLargeCurrentOpacity:.075,secondaryLargeCurrentSpeed:.24,detailCurrentColor:[.0058,.02924,.03266],detailCurrentCoreColor:[.01512,.081,.09272],detailCellSize:20,detailCurrentOpacity:.702,detailCurrentSpeed:.44}}}];function ni(i){return Jc.find(e=>e.id===i)??Jc[0]}var Xd=50,qd=550;function zi(i){return i.join(".")}function Gn(i){return i!==null&&typeof i=="object"}function $c(i,e){let t=i;for(let n of e){if(!Gn(t))return;t=t[n]}return t}function jc(i,e,t){let n=i;for(let r of e.slice(0,-1)){if(!Gn(n))return;n=n[r]}Gn(n)&&(n[e[e.length-1]]=t)}function or(i,e){if(Array.isArray(i)&&Array.isArray(e)){i.length=e.length;for(let t=0;t<e.length;t+=1){let n=e[t],r=i[t];Gn(r)&&Gn(n)&&Array.isArray(r)===Array.isArray(n)?or(r,n):i[t]=structuredClone(n)}return}if(Gn(i)&&Gn(e)&&!Array.isArray(i)&&!Array.isArray(e))for(let t of Object.keys(e)){let n=e[t],r=i[t];Gn(r)&&Gn(n)&&Array.isArray(r)===Array.isArray(n)?or(r,n):i[t]=structuredClone(n)}}function Qc(i,e,t){for(let n=e.length;n>=0;n-=1){let r=ki(i,e.slice(0,n));if(r&&r[t]!==void 0)return r[t]}}function Yd(i,e){let t=i;for(let n=0;n<e.length;n+=1){if(t.kind==="collection")return e.slice(0,n);let r=ki(i,e.slice(0,n+1));if(!r)return;t=r}}function eh(i){return ni(i).config}function Zd(i){let e=eh("sunny"),t=[],n=(r,s)=>{if(Gn(r)&&!Array.isArray(r)&&ki(i,s)?.kind==="group")for(let a of Object.keys(r))n(r[a],[...s,a]);else t.push(s)};for(let r of Object.keys(e))n(e[r],[r]);return t}var rl=class{live;overrides=new Map;weatherId="sunny";rain=!1;listeners=new Set;pathListeners=new Map;undoStack=[];redoStack=[];openInteraction=null;weatherOwned;sectionEffectTags=new Map;version=0;metaCache=null;constructor(){this.live=Hr(Bt),this.weatherOwned=Zd(Bt);for(let e of Object.keys(Bt.children)){let t=new Set;Ns(Bt.children[e],n=>{n.effect&&t.add(n.effect)}),this.sectionEffectTags.set(e,t)}this.recomputeAll()}get(e){return $c(this.live,e)}getVersion(){return this.version}meta(){if(this.metaCache?.version===this.version)return this.metaCache.value;let e={weather:this.weatherId,rain:this.rain,canUndo:this.undoStack.length>0,canRedo:this.redoStack.length>0};return this.metaCache={version:this.version,value:e},e}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}subscribePath(e,t){let n=zi(e),r=this.pathListeners.get(n);return r||(r=new Set,this.pathListeners.set(n,r)),r.add(t),()=>r?.delete(t)}notify(e){if(e.length===0)return;this.version+=1;let t=new Set(e.map(n=>zi(n.path)));for(let n of this.listeners)n(e);for(let n of t){let r=this.pathListeners.get(n);if(r)for(let s of r)s()}}recomputeSection(e){let t=$c(Hr(Bt),[e]),n=structuredClone(t),s=eh(this.weatherId)[e];s!==void 0&&or(n,s);let a=`${e}`;for(let[o,l]of this.overrides){if(o!==a&&!o.startsWith(`${a}.`))continue;let h=(o===a?[]:o.slice(a.length+1).split(".")).map(d=>/^\d+$/.test(d)?Number(d):d);h.length===0?or(n,l):jc(n,h,structuredClone(l))}or(this.live[e],n)}recomputeAll(){for(let e of Object.keys(Bt.children))this.recomputeSection(e)}set(e,t,n={}){let r=ki(Bt,e);if(!r)return;let s=tl(r,t,Bt,this.live);if(s===void 0)return;let a=structuredClone(this.get(e));this.beginOrContinueInteraction(n.interaction);let o=this.get(e);Array.isArray(o)&&Array.isArray(s)?or(o,s):jc(this.live,e,structuredClone(s));let l=Yd(Bt,e);l?this.overrides.set(zi(l),structuredClone(this.get(l))):this.overrides.set(zi(e),structuredClone(s));let c=[{path:e,prev:a,next:s,effect:Qc(Bt,e,"effect"),keepsFamilyPreview:Qc(Bt,e,"keepsFamilyPreview")===!0}];c.push(...this.growCollectionsFor(e,s)),this.redoStack.length=0,this.notify(c),this.schedulePersist()}growCollectionsFor(e,t){let n=[];if(typeof t!="number")return n;for(let r of Object.keys(Bt.children)){let s=Bt.children[r];if(s.kind!=="collection"||zi(s.countFrom)!==zi(e))continue;let a=this.live[r];if(!Array.isArray(a))continue;let o=Math.max(0,Math.round(t)),l=s.max??64,c=Math.min(o,l),h=a.length;for(;a.length<c;)a.push(s.create(this.live));(a.length!==h||this.overrides.has(r))&&this.overrides.set(r,structuredClone(a)),a.length!==h&&n.push({path:[r],prev:h,next:a.length,keepsFamilyPreview:!1})}return n}beginOrContinueInteraction(e){let t=typeof performance<"u"?performance.now():Date.now(),n=e??Math.random().toString(36),r=this.openInteraction;if(r&&r.key===n&&t-r.at<=qd){this.openInteraction={key:n,at:t};return}this.pushUndoSnapshot(),this.openInteraction={key:n,at:t}}pushUndoSnapshot(){this.undoStack.push({overrides:new Map(this.overrides),weather:this.weatherId,rain:this.rain}),this.undoStack.length>Xd&&this.undoStack.shift()}fullRefresh(e){let t=new Map(e.map(a=>[a,structuredClone(this.live[a])]));for(let a of e)this.recomputeSection(a);let n=new Set;for(let a of e)for(let o of this.sectionEffectTags.get(a)??[])o!=="tiny-fish:shift"&&n.add(o);let r=e.every(a=>a==="koi-palettes"||a==="koi-patterns"),s=[...n].map(a=>{let o=e.find(l=>this.sectionEffectTags.get(l)?.has(a))??e[0];return{path:[o],prev:t.get(o),next:this.live[o],effect:a,keepsFamilyPreview:r}});for(let a of e)(this.sectionEffectTags.get(a)?.size??0)>0||s.push({path:[a],prev:t.get(a),next:this.live[a],keepsFamilyPreview:r});this.notify(s)}resetSections(e){this.pushUndoSnapshot(),this.openInteraction=null;for(let t of[...this.overrides.keys()]){let n=t.split(".")[0];e.includes(n)&&this.overrides.delete(t)}this.redoStack.length=0,this.fullRefresh(e),this.schedulePersist()}resetAll(){this.pushUndoSnapshot(),this.openInteraction=null,this.overrides.clear(),this.weatherId="sunny",this.rain=!1,this.redoStack.length=0,this.fullRefresh(Object.keys(Bt.children)),this.schedulePersist()}setWeather(e){this.pushUndoSnapshot(),this.openInteraction=null;for(let t of this.weatherOwned)this.overrides.delete(zi(t));this.weatherId=e,this.rain=ni(e).rainStrength>0,this.redoStack.length=0,this.fullRefresh(["koi","pond-bed","water"]),this.schedulePersist()}setRain(e){this.pushUndoSnapshot(),this.openInteraction=null,this.rain=e,this.redoStack.length=0,this.notify([{path:["__rain__"],prev:!e,next:e,effect:"rain"}]),this.schedulePersist()}undo(){let e=this.undoStack.pop();if(e){this.redoStack.push({overrides:new Map(this.overrides),weather:this.weatherId,rain:this.rain}),this.openInteraction=null,this.overrides.clear();for(let[t,n]of e.overrides)this.overrides.set(t,n);this.weatherId=e.weather,this.rain=e.rain,this.fullRefresh(Object.keys(Bt.children)),this.schedulePersist()}}redo(){let e=this.redoStack.pop();if(e){this.undoStack.push({overrides:new Map(this.overrides),weather:this.weatherId,rain:this.rain}),this.openInteraction=null,this.overrides.clear();for(let[t,n]of e.overrides)this.overrides.set(t,n);this.weatherId=e.weather,this.rain=e.rain,this.fullRefresh(Object.keys(Bt.children)),this.schedulePersist()}}persistHandler=null;persistTimer=0;onPersistRequested(e){this.persistHandler=e}schedulePersist(){if(!this.persistHandler||this.persistTimer)return;let e=typeof window<"u"?window.setTimeout:setTimeout;this.persistTimer=e(()=>{this.persistTimer=0,this.persistHandler?.()},600)}flushPersist(){this.persistTimer&&((typeof window<"u"?window.clearTimeout:clearTimeout)(this.persistTimer),this.persistTimer=0),this.persistHandler?.()}exportOverrides(){return Object.fromEntries(this.overrides)}importOverrides(e,t,n){this.overrides.clear();for(let[r,s]of Object.entries(e)){let a=r.split(".").map(l=>/^\d+$/.test(l)?Number(l):l),o=ki(Bt,a);if(o)if(o.kind==="collection"){if(!Array.isArray(s))continue;let l=o.max??64,c=s.slice(0,l).map(h=>h);this.overrides.set(r,c)}else if(o.kind==="group"||o.kind==="list")this.overrides.set(r,s);else{let l=tl(o,s,Bt,this.live);l!==void 0&&this.overrides.set(r,l)}}this.weatherId=t,this.rain=n,this.recomputeAll()}},Wn=new rl;var qt={width:480,height:270},th={updatesPerSecond:60,spineNodes:14},rn=Wn.live,le=Object.assign(rn.koi,{maximumCount:48}),Oe=rn["tiny-fish"],nh=rn["tiny-fish-schools"],zr=rn["koi-palettes"],ih=rn["koi-patterns"],Vi=rn["pond-bed"],gn=Object.assign(rn.ripples,{maximumInstances:64}),Pt=rn.water,it=rn.lotus,Gi=rn["lotus-leaves"],Wi=rn["lotus-flowers"],kt=rn.duckweed,xi=rn["duckweed-patches"],Ee=rn.butterflies,rh=rn["butterfly-spawns"],ke=qt.width,He=qt.height;function sl(i,e){ke=Math.max(1,Math.round(i)),He=Math.max(1,Math.round(e))}function ii(i,e){return{x:i/qt.width*ke,y:e/qt.height*He}}var Tn=le.maximumCount,iy=le.initialCount,It=th.spineNodes,lr=gn.maximumInstances,cn=Object.keys(gn.types).length,ry=gn.types.touch.lifetime,Vr=1/th.updatesPerSecond,sh=Math.PI*2;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Rh=0,Ul=1,Ph=2;var us=1,Ih=2,Ar=3,Ii=0,an=1,pt=2,$n=0,Rr=1,ds=2,Fl=3,Ol=4,Lh=5;var $i=100,Dh=101,Nh=102,Uh=103,Fh=104,Oh=200,Bh=201,kh=202,Hh=203,Bl=204,kl=205,zh=206,Vh=207,Gh=208,Wh=209,Xh=210,qh=211,Yh=212,Zh=213,Kh=214,ra=0,sa=1,aa=2,Mr=3,oa=4,la=5,ca=6,ha=7,Hl=0,Jh=1,$h=2,Fn=0,zl=1,Vl=2,Gl=3,Wl=4,Xl=5,ql=6,Yl=7;var Zl=300,Li=301,ji=302,Ba=303,ka=304,fs=306,ua=1e3,qn=1001,da=1002,Zt=1003,jh=1004;var ps=1005;var Et=1006,Ha=1007;var Di=1008;var Sn=1009,Kl=1010,Jl=1011,Pr=1012,za=1013,On=1014,Bn=1015,bn=1016,Va=1017,Ga=1018,Ir=1020,$l=35902,jl=35899,Ql=1021,ec=1022,pn=1023,Yn=1026,Ni=1027,tc=1028,Wa=1029,Ui=1030,Xa=1031;var qa=1033,ms=33776,gs=33777,xs=33778,ys=33779,Ya=35840,Za=35841,Ka=35842,Ja=35843,$a=36196,ja=37492,Qa=37496,eo=37488,to=37489,vs=37490,no=37491,io=37808,ro=37809,so=37810,ao=37811,oo=37812,lo=37813,co=37814,ho=37815,uo=37816,fo=37817,po=37818,mo=37819,go=37820,xo=37821,yo=36492,vo=36494,_o=36495,So=36283,bo=36284,_s=36285,Mo=36286;var Kr=2300,fa=2301,na=2302,Rl=2303,Pl=2400,Il=2401,Ll=2402;var Qh=3200;var nc=0,eu=1,di="",sn="srgb",Jr="srgb-linear",$r="linear",ct="srgb";var ia=7680;var tu=519,nu=512,iu=513,ru=514,wo=515,su=516,au=517,Eo=518,ou=519,lu=35044,fi=35048;var ic="300 es",Nn=2e3,jr=2001;function Kd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cu(){let i=Qr("canvas");return i.style.display="block",i}var ah={},wr=null;function rc(...i){let e="THREE."+i.shift();wr?wr("log",e,...i):console.log(e,...i)}function hu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=hu(i);let e="THREE."+i.shift();if(wr)wr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Be(...i){i=hu(i);let e="THREE."+i.shift();if(wr)wr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ki(...i){let e=i.join(" ");e in ah||(ah[e]=!0,Fe(...i))}function uu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var du={[ra]:sa,[aa]:ca,[oa]:ha,[Mr]:la,[sa]:ra,[ca]:aa,[ha]:oa,[la]:Mr},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var al=Math.PI/180,pa=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function $d(i,e){return(i%e+e)%e}function ol(i,e,t){return(1-t)*i+t*e}function Gr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function hn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ze=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],u=s[a+0],p=s[a+1],x=s[a+2],S=s[a+3];if(d!==S||l!==u||c!==p||h!==x){let m=l*u+c*p+h*x+d*S;m<0&&(u=-u,p=-p,x=-x,S=-S,m=-m);let f=1-o;if(m<.9995){let E=Math.acos(m),C=Math.sin(E);f=Math.sin(f*E)/C,o=Math.sin(o*E)/C,l=l*f+u*o,c=c*f+p*o,h=h*f+x*o,d=d*f+S*o}else{l=l*f+u*o,c=c*f+p*o,h=h*f+x*o,d=d*f+S*o;let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[a],u=s[a+1],p=s[a+2],x=s[a+3];return e[t]=o*x+h*d+l*p-c*u,e[t+1]=l*x+h*u+c*d-o*p,e[t+2]=c*x+h*p+o*u-l*d,e[t+3]=h*x-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(s/2),u=l(n/2),p=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"YXZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"ZXY":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"ZYX":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"YZX":this._x=u*h*d+c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d-u*p*x;break;case"XZY":this._x=u*h*d-c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d+u*p*x;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ll.copy(this).projectOnVector(e),this.sub(ll)}reflect(e){return this.sub(ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ll=new O,oh=new Kn,Ve=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],x=n[8],S=r[0],m=r[3],f=r[6],E=r[1],C=r[4],_=r[7],b=r[2],M=r[5],A=r[8];return s[0]=a*S+o*E+l*b,s[3]=a*m+o*C+l*M,s[6]=a*f+o*_+l*A,s[1]=c*S+h*E+d*b,s[4]=c*m+h*C+d*M,s[7]=c*f+h*_+d*A,s[2]=u*S+p*E+x*b,s[5]=u*m+p*C+x*M,s[8]=u*f+p*_+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,x=t*d+n*u+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=d*S,e[1]=(r*c-h*n)*S,e[2]=(o*n-r*a)*S,e[3]=u*S,e[4]=(h*t-r*l)*S,e[5]=(r*s-o*t)*S,e[6]=p*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*s)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cl.makeScale(e,t)),this}rotate(e){return Ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cl.makeRotation(-e)),this}translate(e,t){return Ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cl=new Ve,lh=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ct&&(r.r=ci(r.r),r.g=ci(r.g),r.b=ci(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(r.r=br(r.r),r.g=br(r.g),r.b=br(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===di?$r:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ki("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ki("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var Qe=jd();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cr===void 0&&(cr=Qr("canvas")),cr.width=e.width,cr.height=e.height;let r=cr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ci(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qd=0,Er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(hl(r[a].image)):s.push(hl(r[a]))}else s=hl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var ef=0,ul=new O,dn=class i extends Zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qn,r=qn,s=Et,a=Di,o=pn,l=Sn,c=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Ss(),this.name="",this.source=new Er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ua:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ua:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Zl;dn.DEFAULT_ANISOTROPY=1;var at=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],x=l[9],S=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,_=(p+1)/2,b=(f+1)/2,M=(h+u)/4,A=(d+S)/4,v=(x+m)/4;return C>_&&C>b?C<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(C),r=M/n,s=A/n):_>b?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=M/r,s=v/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=A/s,r=v/s),this.set(n,r,s,t),this}let E=Math.sqrt((m-x)*(m-x)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-x)/E,this.y=(d-S)/E,this.z=(u-h)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ga=class extends Zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:n.depth},s=new dn(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},es=class extends dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Lt=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,l,c,h,d,u,p,x,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,d,u,p,x,S,m)}set(e,t,n,r,s,a,o,l,c,h,d,u,p,x,S,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=x,f[11]=S,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hr.setFromMatrixColumn(e,0).length(),s=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,x=o*h,S=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+x*c,t[5]=u-S*c,t[9]=-o*l,t[2]=S-u*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,x=c*h,S=c*d;t[0]=u+S*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-x,t[6]=S+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,x=c*h,S=c*d;t[0]=u-S*o,t[4]=-a*d,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,x=o*h,S=o*d;t[0]=l*h,t[4]=x*c-p,t[8]=u*c+S,t[1]=l*d,t[5]=S*c+u,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,x=o*l,S=o*c;t[0]=l*h,t[4]=S-u*d,t[8]=x*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+x,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*l,p=a*c,x=o*l,S=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+S,t[5]=a*h,t[9]=p*d-x,t[2]=x*d-p,t[6]=o*h,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tf,e,nf)}lookAt(e,t,n){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),yi.crossVectors(n,xn),yi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),yi.crossVectors(n,xn)),yi.normalize(),Us.crossVectors(xn,yi),r[0]=yi.x,r[4]=Us.x,r[8]=xn.x,r[1]=yi.y,r[5]=Us.y,r[9]=xn.y,r[2]=yi.z,r[6]=Us.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],x=n[2],S=n[6],m=n[10],f=n[14],E=n[3],C=n[7],_=n[11],b=n[15],M=r[0],A=r[4],v=r[8],T=r[12],L=r[1],N=r[5],z=r[9],V=r[13],D=r[2],H=r[6],J=r[10],Z=r[14],re=r[3],q=r[7],ee=r[11],ne=r[15];return s[0]=a*M+o*L+l*D+c*re,s[4]=a*A+o*N+l*H+c*q,s[8]=a*v+o*z+l*J+c*ee,s[12]=a*T+o*V+l*Z+c*ne,s[1]=h*M+d*L+u*D+p*re,s[5]=h*A+d*N+u*H+p*q,s[9]=h*v+d*z+u*J+p*ee,s[13]=h*T+d*V+u*Z+p*ne,s[2]=x*M+S*L+m*D+f*re,s[6]=x*A+S*N+m*H+f*q,s[10]=x*v+S*z+m*J+f*ee,s[14]=x*T+S*V+m*Z+f*ne,s[3]=E*M+C*L+_*D+b*re,s[7]=E*A+C*N+_*H+b*q,s[11]=E*v+C*z+_*J+b*ee,s[15]=E*T+C*V+_*Z+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],x=e[3],S=e[7],m=e[11],f=e[15],E=l*p-c*u,C=o*p-c*d,_=o*u-l*d,b=a*p-c*h,M=a*u-l*h,A=a*d-o*h;return t*(S*E-m*C+f*_)-n*(x*E-m*b+f*M)+r*(x*C-S*b+f*A)-s*(x*_-S*M+m*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],x=e[12],S=e[13],m=e[14],f=e[15],E=t*o-n*a,C=t*l-r*a,_=t*c-s*a,b=n*l-r*o,M=n*c-s*o,A=r*c-s*l,v=h*S-d*x,T=h*m-u*x,L=h*f-p*x,N=d*m-u*S,z=d*f-p*S,V=u*f-p*m,D=E*V-C*z+_*N+b*L-M*T+A*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/D;return e[0]=(o*V-l*z+c*N)*H,e[1]=(r*z-n*V-s*N)*H,e[2]=(S*A-m*M+f*b)*H,e[3]=(u*M-d*A-p*b)*H,e[4]=(l*L-a*V-c*T)*H,e[5]=(t*V-r*L+s*T)*H,e[6]=(m*_-x*A-f*C)*H,e[7]=(h*A-u*_+p*C)*H,e[8]=(a*z-o*L+c*v)*H,e[9]=(n*L-t*z-s*v)*H,e[10]=(x*M-S*_+f*E)*H,e[11]=(d*_-h*M-p*E)*H,e[12]=(o*T-a*N-l*v)*H,e[13]=(t*N-n*T+r*v)*H,e[14]=(S*C-x*b-m*E)*H,e[15]=(h*b-d*C+u*E)*H,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,x=s*d,S=a*h,m=a*d,f=o*d,E=l*c,C=l*h,_=l*d,b=n.x,M=n.y,A=n.z;return r[0]=(1-(S+f))*b,r[1]=(p+_)*b,r[2]=(x-C)*b,r[3]=0,r[4]=(p-_)*M,r[5]=(1-(u+f))*M,r[6]=(m+E)*M,r[7]=0,r[8]=(x+C)*A,r[9]=(m-E)*A,r[10]=(1-(u+S))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(r[0],r[1],r[2]).length(),o=hr.set(r[4],r[5],r[6]).length(),l=hr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Pn.copy(this);let c=1/a,h=1/o,d=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,t.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Nn,l=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r),x,S;if(l)x=s/(a-s),S=a*s/(a-s);else if(o===Nn)x=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===jr)x=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Nn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r),x,S;if(l)x=1/(a-s),S=a/(a-s);else if(o===Nn)x=-2/(a-s),S=-(a+s)/(a-s);else if(o===jr)x=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new O,Pn=new Lt,tf=new O(0,0,0),nf=new O(1,1,1),yi=new O,Us=new O,xn=new O,hh=new Lt,uh=new Kn,wi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rf=0,dh=new O,ur=new Kn,ri=new Lt,Fs=new O,Wr=new O,sf=new O,af=new Kn,fh=new O(1,0,0),ph=new O(0,1,0),mh=new O(0,0,1),gh={type:"added"},of={type:"removed"},dr={type:"childadded",child:null},dl={type:"childremoved",child:null},vn=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new wi,n=new Kn,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Ve}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fs.copy(e):Fs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Wr,Fs,this.up):ri.lookAt(Fs,Wr,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),ur.setFromRotationMatrix(ri),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gh),dr.child=e,this.dispatchEvent(dr),dr.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(of),dl.child=e,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gh),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,sf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vn.DEFAULT_UP=new O(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},lf={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),f=this._getHandJoint(c,S);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lf)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Os={h:0,s:0,l:0};function fl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Qe.workingColorSpace){if(e=$d(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=fl(a,s,e+1/3),this.g=fl(a,s,e),this.b=fl(a,s,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,t=sn){function n(s){s!==void 0&&parseFloat(s)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=fu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Qe.workingToColorSpace(jt.copy(this),e),Math.round(tt(jt.r*255,0,255))*65536+Math.round(tt(jt.g*255,0,255))*256+Math.round(tt(jt.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(jt.copy(this),t);let n=jt.r,r=jt.g,s=jt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=sn){Qe.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,r=jt.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Os);let n=ol(vi.h,Os.h,t),r=ol(vi.s,Os.s,t),s=ol(vi.l,Os.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new te;te.NAMES=fu;var fn=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new O,si=new O,pl=new O,ai=new O,fr=new O,pr=new O,xh=new O,ml=new O,gl=new O,xl=new O,yl=new at,vl=new at,_l=new at,Mi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),In.subVectors(e,t),r.cross(In);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){In.subVectors(r,t),si.subVectors(n,t),pl.subVectors(e,t);let a=In.dot(In),o=In.dot(si),l=In.dot(pl),c=si.dot(si),h=si.dot(pl),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,x=(a*h-o*l)*u;return s.set(1-p-x,x,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return yl.setScalar(0),vl.setScalar(0),_l.setScalar(0),yl.fromBufferAttribute(e,t),vl.fromBufferAttribute(e,n),_l.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(yl,s.x),a.addScaledVector(vl,s.y),a.addScaledVector(_l,s.z),a}static isFrontFacing(e,t,n,r){return In.subVectors(n,t),si.subVectors(e,t),In.cross(si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),si.subVectors(this.a,this.b),In.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;fr.subVectors(r,n),pr.subVectors(s,n),ml.subVectors(e,n);let l=fr.dot(ml),c=pr.dot(ml);if(l<=0&&c<=0)return t.copy(n);gl.subVectors(e,r);let h=fr.dot(gl),d=pr.dot(gl);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(fr,a);xl.subVectors(e,s);let p=fr.dot(xl),x=pr.dot(xl);if(x>=0&&p<=x)return t.copy(s);let S=p*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(pr,o);let m=h*x-p*d;if(m<=0&&d-h>=0&&p-x>=0)return xh.subVectors(s,r),o=(d-h)/(d-h+(p-x)),t.copy(r).addScaledVector(xh,o);let f=1/(m+S+u);return a=S*f,o=u*f,t.copy(n).addScaledVector(fr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ei=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(s,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bs.copy(n.boundingBox)),Bs.applyMatrix4(e.matrixWorld),this.union(Bs)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),ks.subVectors(this.max,Xr),mr.subVectors(e.a,Xr),gr.subVectors(e.b,Xr),xr.subVectors(e.c,Xr),_i.subVectors(gr,mr),Si.subVectors(xr,gr),Xi.subVectors(mr,xr);let t=[0,-_i.z,_i.y,0,-Si.z,Si.y,0,-Xi.z,Xi.y,_i.z,0,-_i.x,Si.z,0,-Si.x,Xi.z,0,-Xi.x,-_i.y,_i.x,0,-Si.y,Si.x,0,-Xi.y,Xi.x,0];return!Sl(t,mr,gr,xr,ks)||(t=[1,0,0,0,1,0,0,0,1],!Sl(t,mr,gr,xr,ks))?!1:(Hs.crossVectors(_i,Si),t=[Hs.x,Hs.y,Hs.z],Sl(t,mr,gr,xr,ks))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new O,new O,new O,new O,new O,new O,new O,new O],Ln=new O,Bs=new Ei,mr=new O,gr=new O,xr=new O,_i=new O,Si=new O,Xi=new O,Xr=new O,ks=new O,Hs=new O,qi=new O;function Sl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){qi.fromArray(i,s);let o=r.x*Math.abs(qi.x)+r.y*Math.abs(qi.y)+r.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ht=new O,zs=new ze,cf=0,gt=class extends Zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lu,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zs.fromBufferAttribute(this,t),zs.applyMatrix3(e),this.setXY(t,zs.x,zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=hn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array),r=hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),n=hn(n,this.array),r=hn(r,this.array),s=hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var ns=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var is=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qt=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},hf=new Ei,qr=new O,bl=new O,Un=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(qr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(bl)),this.expandByPoint(qr.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uf=0,Cn=new Lt,Ml=new vn,yr=new O,yn=new Ei,Yr=new Ei,Yt=new O,ht=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kd(e)?is:ns)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Ml.lookAt(e),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(yn.min,Yr.min),yn.expandByPoint(Yt),Yt.addVectors(yn.max,Yr.max),yn.expandByPoint(Yt)):(yn.expandByPoint(Yr.min),yn.expandByPoint(Yr.max))}yn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Yt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yt.fromBufferAttribute(o,c),l&&(yr.fromBufferAttribute(e,c),Yt.add(yr)),r=Math.max(r,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new O,l[v]=new O;let c=new O,h=new O,d=new O,u=new ze,p=new ze,x=new ze,S=new O,m=new O;function f(v,T,L){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,L),u.fromBufferAttribute(s,v),p.fromBufferAttribute(s,T),x.fromBufferAttribute(s,L),h.sub(c),d.sub(c),p.sub(u),x.sub(u);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(S.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(N),o[v].add(S),o[T].add(S),o[L].add(S),l[v].add(m),l[T].add(m),l[L].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let v=0,T=E.length;v<T;++v){let L=E[v],N=L.start,z=L.count;for(let V=N,D=N+z;V<D;V+=3)f(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let C=new O,_=new O,b=new O,M=new O;function A(v){b.fromBufferAttribute(r,v),M.copy(b);let T=o[v];C.copy(T),C.sub(b.multiplyScalar(b.dot(T))).normalize(),_.crossVectors(M,T);let N=_.dot(l[v])<0?-1:1;a.setXYZW(v,C.x,C.y,C.z,N)}for(let v=0,T=E.length;v<T;++v){let L=E[v],N=L.start,z=L.count;for(let V=N,D=N+z;V<D;V+=3)A(e.getX(V+0)),A(e.getX(V+1)),A(e.getX(V+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let r=new O,s=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,p=e.count;u<p;u+=3){let x=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,x=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*h;for(let f=0;f<h;f++)u[x++]=c[p++]}return new gt(u,h,d)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wl=new O,df=new O,ff=new Ve,Dn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wl.subVectors(n,t).cross(df.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ff.getNormalMatrix(e),r=this.coplanarPoint(wl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pf=0,Ti=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=Rr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=kl,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var li=new O,El=new O,Vs=new O,Gs=new O,rs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){El.copy(e).add(t).multiplyScalar(.5),Vs.copy(t).sub(e).normalize(),Gs.copy(this.origin).sub(El);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Vs),o=Gs.dot(this.direction),l=-Gs.dot(Vs),c=Gs.lengthSq(),h=Math.abs(1-a*a),d,u,p,x;if(h>0)if(d=a*l-o,u=a*o-l,x=s*h,d>=0)if(u>=-x)if(u<=x){let S=1/h;d*=S,u*=S,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(El).addScaledVector(Vs,u),p}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);let n=li.dot(this.direction),r=li.dot(li)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,x=t.x-a.x,S=t.y-a.y,m=t.z-a.z,f=n.x-a.x,E=n.y-a.y,C=n.z-a.z,_=Math.abs(l),b=Math.abs(c),M=Math.abs(h),A,v,T,L,N,z,V,D,H,J,Z,re;if(_>=b&&_>=M?(T=l,z=d,H=x,re=f,l>=0?(A=c,v=h,L=u,N=p,V=S,D=m,J=E,Z=C):(A=h,v=c,L=p,N=u,V=m,D=S,J=C,Z=E)):b>=M?(T=c,z=u,H=S,re=E,c>=0?(A=h,v=l,L=p,N=d,V=m,D=x,J=C,Z=f):(A=l,v=h,L=d,N=p,V=x,D=m,J=f,Z=C)):(T=h,z=p,H=m,re=C,h>=0?(A=l,v=c,L=d,N=u,V=x,D=S,J=f,Z=E):(A=c,v=l,L=u,N=d,V=S,D=x,J=E,Z=f)),T===0)return null;let q=A/T,ee=v/T,ne=1/T,Ie=L-q*z,Ce=N-ee*z,ut=V-q*H,$e=D-ee*H,De=J-q*re,X=Z-ee*re,j=De*$e-X*ut,ge=Ie*X-Ce*De,Ne=ut*Ce-$e*Ie;if(r){if(j<0||ge<0||Ne<0)return null}else if((j<0||ge<0||Ne<0)&&(j>0||ge>0||Ne>0))return null;let ve=j+ge+Ne;if(ve===0)return null;let We=ne*(j*z+ge*H+Ne*re);return(ve>0?We<0:We>0)?null:this.at(We/ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yh=new Lt,Yi=new rs,Ws=new Un,vh=new O,Xs=new O,qs=new O,Ys=new O,Tl=new O,Zs=new O,_h=new O,Ks=new O,Ke=class extends vn{constructor(e=new ht,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Zs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Tl.fromBufferAttribute(d,e),a?Zs.addScaledVector(Tl,h):Zs.addScaledVector(Tl.sub(t),h))}t.add(Zs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(s),Yi.copy(e.ray).recast(e.near),!(Ws.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Ws,vh)===null||Yi.origin.distanceToSquared(vh)>(e.far-e.near)**2))&&(yh.copy(s).invert(),Yi.copy(e.ray).applyMatrix4(yh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){let m=u[x],f=a[m.materialIndex],E=Math.max(m.start,p.start),C=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,b=C;_<b;_+=3){let M=o.getX(_),A=o.getX(_+1),v=o.getX(_+2);r=Js(this,f,e,n,c,h,d,M,A,v),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=x,f=S;m<f;m+=3){let E=o.getX(m),C=o.getX(m+1),_=o.getX(m+2);r=Js(this,a,e,n,c,h,d,E,C,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){let m=u[x],f=a[m.materialIndex],E=Math.max(m.start,p.start),C=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,b=C;_<b;_+=3){let M=_,A=_+1,v=_+2;r=Js(this,f,e,n,c,h,d,M,A,v),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=x,f=S;m<f;m+=3){let E=m,C=m+1,_=m+2;r=Js(this,a,e,n,c,h,d,E,C,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function mf(i,e,t,n,r,s,a,o){let l;if(e.side===an?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Ii,o),l===null)return null;Ks.copy(o),Ks.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ks);return c<t.near||c>t.far?null:{distance:c,point:Ks.clone(),object:i}}function Js(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Xs),i.getVertexPosition(l,qs),i.getVertexPosition(c,Ys);let h=mf(i,e,t,n,Xs,qs,Ys,_h);if(h){let d=new O;Mi.getBarycoord(_h,Xs,qs,Ys,d),r&&(h.uv=Mi.getInterpolatedAttribute(r,o,l,c,d,new ze)),s&&(h.uv1=Mi.getInterpolatedAttribute(s,o,l,c,d,new ze)),a&&(h.normal=Mi.getInterpolatedAttribute(a,o,l,c,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};Mi.getNormal(Xs,qs,Ys,u.normal),h.face=u,h.barycoord=d}return h}var ya=class extends dn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Zt,h=Zt,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class extends gt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Zi=new Un,gf=new ze(.5,.5),$s=new O,as=class{constructor(e=new Dn,t=new Dn,n=new Dn,r=new Dn,s=new Dn,a=new Dn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],p=s[7],x=s[8],S=s[9],m=s[10],f=s[11],E=s[12],C=s[13],_=s[14],b=s[15];if(r[0].setComponents(c-a,p-h,f-x,b-E).normalize(),r[1].setComponents(c+a,p+h,f+x,b+E).normalize(),r[2].setComponents(c+o,p+d,f+S,b+C).normalize(),r[3].setComponents(c-o,p-d,f-S,b-C).normalize(),n)r[4].setComponents(l,u,m,_).normalize(),r[5].setComponents(c-l,p-u,f-m,b-_).normalize();else if(r[4].setComponents(c-l,p-u,f-m,b-_).normalize(),t===Nn)r[5].setComponents(c+l,p+u,f+m,b+_).normalize();else if(t===jr)r[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);let t=gf.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if($s.x=r.normal.x>0?e.max.x:e.min.x,$s.y=r.normal.y>0?e.max.y:e.min.y,$s.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($s)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jn=class extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},va=new O,_a=new O,Sh=new Lt,Zr=new rs,js=new Un,Cl=new O,bh=new O,Sa=class extends vn{constructor(e=new ht,t=new Jn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)va.fromBufferAttribute(t,r-1),_a.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=va.distanceTo(_a);e.setAttribute("lineDistance",new Qt(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(r),js.radius+=s,e.ray.intersectsSphere(js)===!1)return;Sh.copy(r).invert(),Zr.copy(e.ray).applyMatrix4(Sh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let S=p,m=x-1;S<m;S+=c){let f=h.getX(S),E=h.getX(S+1),C=Qs(this,e,Zr,l,f,E,S);C&&t.push(C)}if(this.isLineLoop){let S=h.getX(x-1),m=h.getX(p),f=Qs(this,e,Zr,l,S,m,x-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let S=p,m=x-1;S<m;S+=c){let f=Qs(this,e,Zr,l,S,S+1,S);f&&t.push(f)}if(this.isLineLoop){let S=Qs(this,e,Zr,l,x-1,p,x-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Qs(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(va.fromBufferAttribute(o,r),_a.fromBufferAttribute(o,s),t.distanceSqToSegment(va,_a,Cl,bh)>n)return;Cl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Cl);if(!(c<e.near||c>e.far))return{distance:c,point:bh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Mh=new O,wh=new O,hi=class extends Sa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Mh.fromBufferAttribute(t,r),wh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Mh.distanceTo(wh);e.setAttribute("lineDistance",new Qt(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var os=class extends dn{constructor(e=[],t=Li,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ci=class extends dn{constructor(e,t,n=On,r,s,a,o=Zt,l=Zt,c,h=Yn,d=1){if(h!==Yn&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ba=class extends Ci{constructor(e,t=On,n=Li,r,s,a=Zt,o=Zt,l,c=Yn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ls=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cr=class i extends ht{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function x(S,m,f,E,C,_,b,M,A,v,T){let L=_/A,N=b/v,z=_/2,V=b/2,D=M/2,H=A+1,J=v+1,Z=0,re=0,q=new O;for(let ee=0;ee<J;ee++){let ne=ee*N-V;for(let Ie=0;Ie<H;Ie++){let Ce=Ie*L-z;q[S]=Ce*E,q[m]=ne*C,q[f]=D,c.push(q.x,q.y,q.z),q[S]=0,q[m]=0,q[f]=M>0?1:-1,h.push(q.x,q.y,q.z),d.push(Ie/A),d.push(1-ee/v),Z+=1}}for(let ee=0;ee<v;ee++)for(let ne=0;ne<A;ne++){let Ie=u+ne+H*ee,Ce=u+ne+H*(ee+1),ut=u+(ne+1)+H*(ee+1),$e=u+(ne+1)+H*ee;l.push(Ie,Ce,$e),l.push(Ce,ut,$e),re+=6}o.addGroup(p,re,T),p+=re,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var An=class i extends ht{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,p=[],x=[],S=[],m=[];for(let f=0;f<h;f++){let E=f*u-a;for(let C=0;C<c;C++){let _=C*d-s;x.push(_,-E,0),S.push(0,0,1),m.push(C/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){let C=E+c*f,_=E+c*(f+1),b=E+1+c*(f+1),M=E+1+c*f;p.push(C,_,M),p.push(_,b,M)}this.setIndex(p),this.setAttribute("position",new Qt(x,3)),this.setAttribute("normal",new Qt(S,3)),this.setAttribute("uv",new Qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Eh(r))r.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Eh(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=Qi(i[t]);for(let r in n)e[r]=n[r]}return e}function Eh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var pu={clone:Qi,merge:en},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(r.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(r.value);break;case"v3":this.uniforms[n].value=new O().fromArray(r.value);break;case"v4":this.uniforms[n].value=new at().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Lt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ma=class extends Rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var wa=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ea=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Al(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends Ai{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Il:s=e,o=2*t-n;break;case Ll:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Il:a=e,l=2*n-t;break;case Ll:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-t)/(r-t),S=x*x,m=S*x,f=-u*m+2*u*S-u*x,E=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*x+1,C=(-1-p)*m+(1.5+p)*S+.5*x,_=p*m-p*S;for(let b=0;b!==o;++b)s[b]=f*a[h+b]+E*a[c+b]+C*a[l+b]+_*a[d+b];return s}},Ca=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Aa=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ra=class extends Ai{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(r-t),S=1-x;for(let m=0;m!==o;++m)s[m]=a[c+m]*S+a[l+m]*x;return s}let u=o*2,p=e-1;for(let x=0;x!==o;++x){let S=a[c+x],m=a[l+x],f=p*u+x*2,E=d[f],C=d[f+1],_=e*u+x*2,b=h[_],M=h[_+1],A=Sf(n,t,E,b,r);s[x]=mu(A,S,C,M,m)}return s}};function mu(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function _f(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Sf(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=mu(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=_f(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var _n=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vr(t,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vr(e.times,Array),values:vr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Al(e.settings)&&(n.settings={inTangents:vr(e.settings.inTangents,Array),outTangents:vr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ra(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break;case Rl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return na;case this.InterpolantFactoryMethodBezier:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Al(this.settings)&&(Th(this.settings.inTangents,e),Th(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Jd(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===na,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let x=0;x!==n;++x){let S=t[d+x];if(S!==t[u+x]||S!==t[p+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Al(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Th(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=fa;var Ri=class extends _n{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Kr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}};Pa.prototype.ValueTypeName="color";var Ia=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}};Ia.prototype.ValueTypeName="number";var La=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Kn.slerpFlat(s,0,a,c-o,a,c,l);return s}},cs=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};cs.prototype.ValueTypeName="quaternion";cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends _n{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Kr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}};Da.prototype.ValueTypeName="vector";var Na=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],x=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gu=new Na,Ua=class{constructor(e){this.manager=e!==void 0?e:gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=new O,ta=new Kn,Xn=new O,ui=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ea,ta,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ea,ta,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new O,Ch=new ze,Ah=new ze,un=class extends ui{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Ch,Ah),t.subVectors(Ah,Ch)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(al*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ji=class extends ui{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var hs=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var _r=-90,Sr=1,Fa=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new un(_r,Sr,e,t);r.layers=this.layers,this.add(r);let s=new un(_r,Sr,e,t);s.layers=this.layers,this.add(s);let a=new un(_r,Sr,e,t);a.layers=this.layers,this.add(a);let o=new un(_r,Sr,e,t);o.layers=this.layers,this.add(o);let l=new un(_r,Sr,e,t);l.layers=this.layers,this.add(l);let c=new un(_r,Sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Oa=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ac="\\[\\]\\.:\\/",bf=new RegExp("["+ac+"]","g"),oc="[^"+ac+"]",Mf="[^"+ac.replace("\\.","")+"]",wf=/((?:WC+[\/:])*)/.source.replace("WC",oc),Ef=/(WCOD+)?/.source.replace("WCOD",Mf),Tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oc),Cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oc),Af=new RegExp("^"+wf+Ef+Tf+Cf+"$"),Rf=["material","materials","bones","map"],Dl=class{constructor(e,t,n){let r=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bf,"")}static parseTrackName(e){let t=Af.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Rf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Dl;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);var Nl=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function lc(i,e,t,n){let r=Pf(n);switch(t){case Ql:return i*e;case tc:return i*e/r.components*r.byteLength;case Wa:return i*e/r.components*r.byteLength;case Ui:return i*e*2/r.components*r.byteLength;case Xa:return i*e*2/r.components*r.byteLength;case ec:return i*e*3/r.components*r.byteLength;case pn:return i*e*4/r.components*r.byteLength;case qa:return i*e*4/r.components*r.byteLength;case ms:case gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xs:case ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:case Ja:return Math.max(i,16)*Math.max(e,8)/4;case Ya:case Ka:return Math.max(i,8)*Math.max(e,8)/2;case $a:case ja:case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:case vs:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yo:case vo:case _o:return Math.ceil(i/4)*Math.ceil(e/4)*16;case So:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _s:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pf(i){switch(i){case Sn:case Kl:return{byteLength:1,components:1};case Pr:case Jl:case bn:return{byteLength:2,components:1};case Va:case Ga:return{byteLength:2,components:4};case On:case za:case Bn:return{byteLength:4,components:1};case $l:case jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bu(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Lf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<d.length;p++){let x=d[u],S=d[p];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++u,d[u]=S)}d.length=u+1;for(let p=0,x=d.length;p<x;p++){let S=d[p];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Yf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,np=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ip=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,rp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Ep=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ip=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Up=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Gp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ym=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Am=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Hm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Vm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ym=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Km=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$m=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,eg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ng=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ig=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ag=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,og=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,lg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ug=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:Df,alphahash_pars_fragment:Nf,alphamap_fragment:Uf,alphamap_pars_fragment:Ff,alphatest_fragment:Of,alphatest_pars_fragment:Bf,aomap_fragment:kf,aomap_pars_fragment:Hf,batching_pars_vertex:zf,batching_vertex:Vf,begin_vertex:Gf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:qf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:$f,color_fragment:jf,color_pars_fragment:Qf,color_pars_vertex:ep,color_vertex:tp,common:np,cube_uv_reflection_fragment:ip,defaultnormal_vertex:rp,displacementmap_pars_vertex:sp,displacementmap_vertex:ap,emissivemap_fragment:op,emissivemap_pars_fragment:lp,colorspace_fragment:cp,colorspace_pars_fragment:hp,envmap_fragment:up,envmap_common_pars_fragment:dp,envmap_pars_fragment:fp,envmap_pars_vertex:pp,envmap_physical_pars_fragment:Ep,envmap_vertex:mp,fog_vertex:gp,fog_pars_vertex:xp,fog_fragment:yp,fog_pars_fragment:vp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:Sp,lights_lambert_fragment:bp,lights_lambert_pars_fragment:Mp,lights_pars_begin:wp,lights_toon_fragment:Tp,lights_toon_pars_fragment:Cp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Rp,lights_physical_fragment:Pp,lights_physical_pars_fragment:Ip,lights_fragment_begin:Lp,lights_fragment_maps:Dp,lights_fragment_end:Np,lightprobes_pars_fragment:Up,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:kp,map_fragment:Hp,map_pars_fragment:zp,map_particle_fragment:Vp,map_particle_pars_fragment:Gp,metalnessmap_fragment:Wp,metalnessmap_pars_fragment:Xp,morphinstance_vertex:qp,morphcolor_vertex:Yp,morphnormal_vertex:Zp,morphtarget_pars_vertex:Kp,morphtarget_vertex:Jp,normal_fragment_begin:$p,normal_fragment_maps:jp,normal_pars_fragment:Qp,normal_pars_vertex:em,normal_vertex:tm,normalmap_pars_fragment:nm,clearcoat_normal_fragment_begin:im,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:sm,iridescence_pars_fragment:am,opaque_fragment:om,packing:lm,premultiplied_alpha_fragment:cm,project_vertex:hm,dithering_fragment:um,dithering_pars_fragment:dm,roughnessmap_fragment:fm,roughnessmap_pars_fragment:pm,shadowmap_pars_fragment:mm,shadowmap_pars_vertex:gm,shadowmap_vertex:xm,shadowmask_pars_fragment:ym,skinbase_vertex:vm,skinning_pars_vertex:_m,skinning_vertex:Sm,skinnormal_vertex:bm,specularmap_fragment:Mm,specularmap_pars_fragment:wm,tonemapping_fragment:Em,tonemapping_pars_fragment:Tm,transmission_fragment:Cm,transmission_pars_fragment:Am,uv_pars_fragment:Rm,uv_pars_vertex:Pm,uv_vertex:Im,worldpos_vertex:Lm,background_vert:Dm,background_frag:Nm,backgroundCube_vert:Um,backgroundCube_frag:Fm,cube_vert:Om,cube_frag:Bm,depth_vert:km,depth_frag:Hm,distance_vert:zm,distance_frag:Vm,equirect_vert:Gm,equirect_frag:Wm,linedashed_vert:Xm,linedashed_frag:qm,meshbasic_vert:Ym,meshbasic_frag:Zm,meshlambert_vert:Km,meshlambert_frag:Jm,meshmatcap_vert:$m,meshmatcap_frag:jm,meshnormal_vert:Qm,meshnormal_frag:eg,meshphong_vert:tg,meshphong_frag:ng,meshphysical_vert:ig,meshphysical_frag:rg,meshtoon_vert:sg,meshtoon_frag:ag,points_vert:og,points_frag:lg,shadow_vert:cg,shadow_frag:hg,sprite_vert:ug,sprite_frag:dg},me={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Qn={basic:{uniforms:en([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:en([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:en([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:en([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:en([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new te(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:en([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:en([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:en([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:en([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:en([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:en([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:en([me.common,me.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:en([me.lights,me.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Qn.physical={uniforms:en([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var To={r:0,b:0,g:0},fg=new Lt,ku=new Ve;ku.set(-1,0,0,0,1,0,0,0,1);function pg(i,e,t,n,r,s){let a=new te(0),o=r===!0?0:1,l,c,h=null,d=0,u=null;function p(E){let C=E.isScene===!0?E.background:null;if(C&&C.isTexture){let _=E.backgroundBlurriness>0;C=e.get(C,_)}return C}function x(E){let C=!1,_=p(E);_===null?m(a,o):_&&_.isColor&&(m(_,1),C=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(E,C){let _=p(C);_&&(_.isCubeTexture||_.mapping===fs)?(c===void 0&&(c=new Ke(new Cr(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Qi(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(C.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ku),c.material.toneMapped=Qe.getTransfer(_.colorSpace)!==ct,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ke(new An(2,2),new Rt({name:"BackgroundMaterial",uniforms:Qi(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(_.colorSpace)!==ct,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,C){E.getRGB(To,sc(i)),t.buffers.color.setClear(To.r,To.g,To.b,C,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,C=1){a.set(E),o=C,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,m(a,o)},render:x,addToRenderList:S,dispose:f}}function mg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,a=!1;function o(N,z,V,D,H){let J=!1,Z=d(N,D,V,z);s!==Z&&(s=Z,c(s.object)),J=p(N,D,V,H),J&&x(N,D,V,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(N,z,V,D),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,z,V,D){let H=D.wireframe===!0,J=n[z.id];J===void 0&&(J={},n[z.id]=J);let Z=N.isInstancedMesh===!0?N.id:0,re=J[Z];re===void 0&&(re={},J[Z]=re);let q=re[V.id];q===void 0&&(q={},re[V.id]=q);let ee=q[H];return ee===void 0&&(ee=u(l()),q[H]=ee),ee}function u(N){let z=[],V=[],D=[];for(let H=0;H<t;H++)z[H]=0,V[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:V,attributeDivisors:D,object:N,attributes:{},index:null}}function p(N,z,V,D){let H=s.attributes,J=z.attributes,Z=0,re=V.getAttributes();for(let q in re)if(re[q].location>=0){let ne=H[q],Ie=J[q];if(Ie===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(Ie=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(Ie=N.instanceColor)),ne===void 0||ne.attribute!==Ie||Ie&&ne.data!==Ie.data)return!0;Z++}return s.attributesNum!==Z||s.index!==D}function x(N,z,V,D){let H={},J=z.attributes,Z=0,re=V.getAttributes();for(let q in re)if(re[q].location>=0){let ne=J[q];ne===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(ne=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(ne=N.instanceColor));let Ie={};Ie.attribute=ne,ne&&ne.data&&(Ie.data=ne.data),H[q]=Ie,Z++}s.attributes=H,s.attributesNum=Z,s.index=D}function S(){let N=s.newAttributes;for(let z=0,V=N.length;z<V;z++)N[z]=0}function m(N){f(N,0)}function f(N,z){let V=s.newAttributes,D=s.enabledAttributes,H=s.attributeDivisors;V[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),H[N]!==z&&(i.vertexAttribDivisor(N,z),H[N]=z)}function E(){let N=s.newAttributes,z=s.enabledAttributes;for(let V=0,D=z.length;V<D;V++)z[V]!==N[V]&&(i.disableVertexAttribArray(V),z[V]=0)}function C(N,z,V,D,H,J,Z){Z===!0?i.vertexAttribIPointer(N,z,V,H,J):i.vertexAttribPointer(N,z,V,D,H,J)}function _(N,z,V,D){S();let H=D.attributes,J=V.getAttributes(),Z=z.defaultAttributeValues;for(let re in J){let q=J[re];if(q.location>=0){let ee=H[re];if(ee===void 0&&(re==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),re==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor)),ee!==void 0){let ne=ee.normalized,Ie=ee.itemSize,Ce=e.get(ee);if(Ce===void 0)continue;let ut=Ce.buffer,$e=Ce.type,De=Ce.bytesPerElement,X=$e===i.INT||$e===i.UNSIGNED_INT||ee.gpuType===za;if(ee.isInterleavedBufferAttribute){let j=ee.data,ge=j.stride,Ne=ee.offset;if(j.isInstancedInterleavedBuffer){for(let ve=0;ve<q.locationSize;ve++)f(q.location+ve,j.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ve=0;ve<q.locationSize;ve++)m(q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let ve=0;ve<q.locationSize;ve++)C(q.location+ve,Ie/q.locationSize,$e,ne,ge*De,(Ne+Ie/q.locationSize*ve)*De,X)}else{if(ee.isInstancedBufferAttribute){for(let j=0;j<q.locationSize;j++)f(q.location+j,ee.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let j=0;j<q.locationSize;j++)m(q.location+j);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let j=0;j<q.locationSize;j++)C(q.location+j,Ie/q.locationSize,$e,ne,Ie*De,Ie/q.locationSize*j*De,X)}}else if(Z!==void 0){let ne=Z[re];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(q.location,ne);break;case 3:i.vertexAttrib3fv(q.location,ne);break;case 4:i.vertexAttrib4fv(q.location,ne);break;default:i.vertexAttrib1fv(q.location,ne)}}}}E()}function b(){T();for(let N in n){let z=n[N];for(let V in z){let D=z[V];for(let H in D){let J=D[H];for(let Z in J)h(J[Z].object),delete J[Z];delete D[H]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let V in z){let D=z[V];for(let H in D){let J=D[H];for(let Z in J)h(J[Z].object),delete J[Z];delete D[H]}}delete n[N.id]}function A(N){for(let z in n){let V=n[z];for(let D in V){let H=V[D];if(H[N.id]===void 0)continue;let J=H[N.id];for(let Z in J)h(J[Z].object),delete J[Z];delete H[N.id]}}}function v(N){for(let z in n){let V=n[z],D=N.isInstancedMesh===!0?N.id:0,H=V[D];if(H!==void 0){for(let J in H){let Z=H[J];for(let re in Z)h(Z[re].object),delete Z[re];delete H[J]}delete V[D],Object.keys(V).length===0&&delete n[z]}}}function T(){L(),a=!0,s!==r&&(s=r,c(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:L,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:A,initAttributes:S,enableAttribute:m,disableUnusedAttributes:E}}function gg(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function xg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let v=A===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Sn&&A!==Bn&&!v&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:C,maxFragmentUniforms:_,maxSamples:b,samples:M}}function yg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Dn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||r;return r=u,n=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let x=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!r||x===null||x.length===0||s&&!m)s?h(null):c();else{let E=s?0:n,C=E*4,_=f.clippingState||null;l.value=_,_=h(x,u,C,p);for(let b=0;b!==C;++b)_[b]=t[b];f.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,x){let S=d!==null?d.length:0,m=null;if(S!==0){if(m=l.value,x!==!0||m===null){let f=p+S*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let C=0,_=p;C!==S;++C,_+=4)a.copy(d[C]).applyMatrix4(E,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var Dr=4,vg=6,_g=20,Sg=256,bs=new Ji,xu=new te,cc=null,hc=0,uc=0,dc=!1,bg=new O,er=new O,Ao=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=bg}=s;cc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(cc,hc,uc),this._renderer.xr.enabled=dc,e.scissorTest=!1,Lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Et,minFilter:Et,generateMipmaps:!1,type:bn,format:pn,colorSpace:Jr,depthBuffer:!1},r=yu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yu(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Mg(s)),this._blurMaterial=Eg(s,e,t),this._ggxMaterial=wg(s,e,t)}return r}_compileMaterial(e){let t=new Ke(new ht,e);this._renderer.compile(t,bs)}_sceneToCubeUV(e,t,n,r,s){let l=new un(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(xu),d.toneMapping=Fn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ke(new Cr,new Ut({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,m=S.material,f=!1,E=e.background;E?E.isColor&&(m.color.copy(E),e.background=null,f=!0):(m.color.copy(xu),f=!0);for(let C=0;C<6;C++){let _=C%3;_===0?(l.up.set(0,c[C],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[C],s.y,s.z)):_===1?(l.up.set(0,0,c[C]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[C],s.z)):(l.up.set(0,c[C],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[C]));let b=this._cubeSize;Lr(r,_*b,C>2?b:0,b,b),d.setRenderTarget(r),f&&d.render(S,l),d.render(e,l)}d.toneMapping=p,d.autoClear=u,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Li||e.mapping===ji;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vu());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Lr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,bs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,p=d*u,{_lodMax:x}=this,S=this._sizeLods[n],m=3*S*(n>x-Dr?n-x+Dr:0),f=4*(this._cubeSize-S);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=x-t,Lr(s,m,f,3*S,2*S),r.setRenderTarget(s),r.render(o,bs),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=x-n,Lr(e,m,f,3*S,2*S),r.setRenderTarget(e),r.render(o,bs)}_blur(e,t,n,r){let s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,n,a),this._blurPass(s,e,n,n,a)}_blurPass(e,t,n,r,s){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[r],d=3*h*(r>this._lodMax-Dr?r-this._lodMax+Dr:0),u=4*(this._cubeSize-h);Lr(t,d,u,3*h,2*h),a.setRenderTarget(t),a.render(l,bs)}};function Mg(i){let e=[],t=[],n=i,r=i-Dr+1+vg;for(let s=0;s<r;s++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,p=3,x=new Float32Array(p*u*d),S=new Float32Array(p*u*d);for(let f=0;f<d;f++){let E=f%3*2/3-1,C=f>2?0:-1,_=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];x.set(_,p*u*f);for(let b=0;b<u;b++){let M=h[b*2]*2-1,A=h[b*2+1]*2-1;f===0?er.set(1,A,M):f===1?er.set(-M,1,-A):f===2?er.set(-M,A,1):f===3?er.set(-1,A,-M):f===4?er.set(-M,-1,A):er.set(M,A,-1),er.toArray(S,(f*u+b)*p)}}let m=new ht;m.setAttribute("position",new gt(x,p)),m.setAttribute("outputDirection",new gt(S,p)),t.push(new Ke(m,null)),n>Dr&&n--}return{lodMeshes:t,sizeLods:e}}function yu(i,e,t){let n=new Vt(i,e,t);return n.texture.mapping=fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function wg(i,e,t){return new Rt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Sg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Io(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Eg(i,e,t){return new Rt({name:"SphericalGaussianBlur",defines:{SAMPLES:_g,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Io(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function vu(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Io(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function _u(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Io(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Io(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ro=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new os(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Cr(5,5,5),s=new Rt({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:$n});s.uniforms.tEquirect.value=t;let a=new Ke(r,s),o=t.minFilter;return t.minFilter===Di&&(t.minFilter=Et),new Fa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};function Tg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ba||p===ka)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let S=new Ro(x.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,x=p===Ba||p===ka,S=p===Li||p===ji;if(x||S){let m=t.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Ao(i)),m=x?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let E=u.image;return x&&E&&E.height>0||S&&E&&l(E)?(n===null&&(n=new Ao(i)),m=x?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Ba?u.mapping=Li:p===ka&&(u.mapping=ji),u}function l(u){let p=0,x=6;for(let S=0;S<x;S++)u[S]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function Cg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ki("WebGLRenderer: "+n+" extension not supported."),r}}}function Ag(i,e,t,n){let r={},s=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let x in u.attributes)e.remove(u.attributes[x]);u.removeEventListener("dispose",a),delete r[u.id];let p=s.get(u);p&&(e.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,x=d.attributes.position,S=0;if(x===void 0)return;if(p!==null){let E=p.array;S=p.version;for(let C=0,_=E.length;C<_;C+=3){let b=E[C+0],M=E[C+1],A=E[C+2];u.push(b,M,M,A,A,b)}}else{let E=x.array;S=x.version;for(let C=0,_=E.length/3-1;C<_;C+=3){let b=C+0,M=C+1,A=C+2;u.push(b,M,M,A,A,b)}}let m=new(x.count>=65535?is:ns)(u,1);m.version=S;let f=s.get(d);f&&e.remove(f),s.set(d,m)}function h(d){let u=s.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Rg(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,s,d*a),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,s,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,p);let S=0;for(let m=0;m<p;m++)S+=u[m];t.update(S,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Pg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ig(i,e,t){let n=new WeakMap,r=new at;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],C=0;p===!0&&(C=1),x===!0&&(C=2),S===!0&&(C=3);let _=o.attributes.position.count*C,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*b*4*d),A=new es(M,_,b,d);A.type=Bn,A.needsUpdate=!0;let v=C*4;for(let L=0;L<d;L++){let N=m[L],z=f[L],V=E[L],D=_*b*4*L;for(let H=0;H<N.count;H++){let J=H*v;p===!0&&(r.fromBufferAttribute(N,H),M[D+J+0]=r.x,M[D+J+1]=r.y,M[D+J+2]=r.z,M[D+J+3]=0),x===!0&&(r.fromBufferAttribute(z,H),M[D+J+4]=r.x,M[D+J+5]=r.y,M[D+J+6]=r.z,M[D+J+7]=0),S===!0&&(r.fromBufferAttribute(V,H),M[D+J+8]=r.x,M[D+J+9]=r.y,M[D+J+10]=r.z,M[D+J+11]=V.itemSize===4?r.w:1)}}u={count:d,texture:A,size:new ze(_,b)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Lg(i,e,t,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Dg={[zl]:"LINEAR_TONE_MAPPING",[Vl]:"REINHARD_TONE_MAPPING",[Gl]:"CINEON_TONE_MAPPING",[Wl]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[Yl]:"NEUTRAL_TONE_MAPPING",[Xl]:"CUSTOM_TONE_MAPPING"};function Ng(i,e,t,n,r,s){let a=new Vt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new ht;c.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let h=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(c,h),u=new Ji(-1,1,1,-1,0,1),p=null,x=null,S=!1,m,f=null,E=[],C=!1;this.setSize=function(_,b){a.setSize(_,b),o!==null&&o.setSize(_,b),l!==null&&l.setSize(_,b);for(let M=0;M<E.length;M++){let A=E[M];A.setSize&&A.setSize(_,b)}},this.setEffects=function(_){E=_,C=E.length>0&&E[0].isRenderPass===!0;let b=a.width,M=a.height;E.length>0&&o===null&&(o=new Vt(b,M,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(b,M,{type:bn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<E.length;A++){let v=E[A];v.setSize&&v.setSize(b,M)}},this.begin=function(_,b){if(S||_.toneMapping===Fn&&E.length===0)return!1;if(f=b,b!==null){let M=b.width,A=b.height;(a.width!==M||a.height!==A)&&this.setSize(M,A)}return C===!1&&_.setRenderTarget(a),m=_.toneMapping,_.toneMapping=Fn,!0},this.hasRenderPass=function(){return C},this.end=function(_,b){_.toneMapping=m,S=!0;let M=a,A=o;for(let v=0;v<E.length;v++){let T=E[v];T.enabled!==!1&&(T.render(_,A,M,b),T.needsSwap!==!1&&(M=A,A=A===o?l:o))}if(p!==_.outputColorSpace||x!==_.toneMapping){p=_.outputColorSpace,x=_.toneMapping,h.defines={},Qe.getTransfer(p)===ct&&(h.defines.SRGB_TRANSFER="");let v=Dg[x];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(f),_.render(d,u),f=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Hu=new dn,mc=new Ci(1,1),zu=new es,Vu=new xa,Gu=new os,Su=[],bu=[],Mu=new Float32Array(16),wu=new Float32Array(9),Eu=new Float32Array(4);function Ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Su[r];if(s===void 0&&(s=new Float32Array(r),Su[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lo(i,e){let t=bu[e];t===void 0&&(t=new Int32Array(e),bu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Eu.set(n),i.uniformMatrix2fv(this.addr,!1,Eu),Wt(t,n)}}function Hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;wu.set(n),i.uniformMatrix3fv(this.addr,!1,wu),Wt(t,n)}}function zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Mu.set(n),i.uniformMatrix4fv(this.addr,!1,Mu),Wt(t,n)}}function Vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Jg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(mc.compareFunction=t.isReversedDepthBuffer()?Eo:wo,s=mc):s=Hu,t.setTexture2D(e||s,r)}function $g(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Vu,r)}function jg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Gu,r)}function Qg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||zu,r)}function e0(i){switch(i){case 5126:return Ug;case 35664:return Fg;case 35665:return Og;case 35666:return Bg;case 35674:return kg;case 35675:return Hg;case 35676:return zg;case 5124:case 35670:return Vg;case 35667:case 35671:return Gg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Qg}}function t0(i,e){i.uniform1fv(this.addr,e)}function n0(i,e){let t=Ur(e,this.size,2);i.uniform2fv(this.addr,t)}function i0(i,e){let t=Ur(e,this.size,3);i.uniform3fv(this.addr,t)}function r0(i,e){let t=Ur(e,this.size,4);i.uniform4fv(this.addr,t)}function s0(i,e){let t=Ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function a0(i,e){let t=Ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function o0(i,e){let t=Ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function l0(i,e){i.uniform1iv(this.addr,e)}function c0(i,e){i.uniform2iv(this.addr,e)}function h0(i,e){i.uniform3iv(this.addr,e)}function u0(i,e){i.uniform4iv(this.addr,e)}function d0(i,e){i.uniform1uiv(this.addr,e)}function f0(i,e){i.uniform2uiv(this.addr,e)}function p0(i,e){i.uniform3uiv(this.addr,e)}function m0(i,e){i.uniform4uiv(this.addr,e)}function g0(i,e,t){let n=this.cache,r=e.length,s=Lo(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=mc:a=Hu;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function x0(i,e,t){let n=this.cache,r=e.length,s=Lo(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Vu,s[a])}function y0(i,e,t){let n=this.cache,r=e.length,s=Lo(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Gu,s[a])}function v0(i,e,t){let n=this.cache,r=e.length,s=Lo(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||zu,s[a])}function _0(i){switch(i){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return r0;case 35674:return s0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return v0}}var gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e0(t.type)}},xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_0(t.type)}},yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},fc=/(\w+)(\])?(\[|\.)?/g;function Tu(i,e){i.seq.push(e),i.map[e.id]=e}function S0(i,e,t){let n=i.name,r=n.length;for(fc.lastIndex=0;;){let s=fc.exec(n),a=fc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Tu(t,c===void 0?new gc(o,i,e):new xc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new yc(o),Tu(t,d)),t=d}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);S0(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Cu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var b0=37297,M0=0;function w0(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Au=new Ve;function E0(i){Qe._getMatrix(Au,Qe.workingColorSpace,i);let e=`mat3( ${Au.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case $r:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ru(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+w0(i.getShaderSource(e),o)}else return s}function T0(i,e){let t=E0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var C0={[zl]:"Linear",[Vl]:"Reinhard",[Gl]:"Cineon",[Wl]:"ACESFilmic",[ql]:"AgX",[Yl]:"Neutral",[Xl]:"Custom"};function A0(i,e){let t=C0[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Co=new O;function R0(){Qe.getLuminanceCoefficients(Co);let i=Co.x.toFixed(4),e=Co.y.toFixed(4),t=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function I0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ws(i){return i!==""}function Pu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Iu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var D0=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(D0,U0)}var N0=new Map;function U0(i,e){let t=Ye[e];if(t===void 0){let n=N0.get(e);if(n!==void 0)t=Ye[n],Fe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return vc(t)}var F0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(i){return i.replace(F0,O0)}function O0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Du(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var B0={[us]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function k0(i){return B0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H0={[Li]:"ENVMAP_TYPE_CUBE",[ji]:"ENVMAP_TYPE_CUBE",[fs]:"ENVMAP_TYPE_CUBE_UV"};function z0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":H0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var V0={[ji]:"ENVMAP_MODE_REFRACTION"};function G0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W0={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[Jh]:"ENVMAP_BLENDING_MIX",[$h]:"ENVMAP_BLENDING_ADD"};function X0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W0[i.combine]||"ENVMAP_BLENDING_NONE"}function q0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Y0(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=k0(t),c=z0(t),h=G0(t),d=X0(t),u=q0(t),p=P0(t),x=I0(s),S=r.createProgram(),m,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ws).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ws).join(`
`),f.length>0&&(f+=`
`)):(m=[Du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),f=[Du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Fn?A0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,T0("linearToOutputTexel",t.outputColorSpace),R0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),a=vc(a),a=Pu(a,t),a=Iu(a,t),o=vc(o),o=Pu(o,t),o=Iu(o,t),a=Lu(a),o=Lu(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let C=E+m+a,_=E+f+o,b=Cu(r,r.VERTEX_SHADER,C),M=Cu(r,r.FRAGMENT_SHADER,_);r.attachShader(S,b),r.attachShader(S,M),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function A(N){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(S)||"",V=r.getShaderInfoLog(b)||"",D=r.getShaderInfoLog(M)||"",H=z.trim(),J=V.trim(),Z=D.trim(),re=!0,q=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,S,b,M);else{let ee=Ru(r,b,"vertex"),ne=Ru(r,M,"fragment");Be("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+H+`
`+ee+`
`+ne)}else H!==""?Fe("WebGLProgram: Program Info Log:",H):(J===""||Z==="")&&(q=!1);q&&(N.diagnostics={runnable:re,programLog:H,vertexShader:{log:J,prefix:m},fragmentShader:{log:Z,prefix:f}})}r.deleteShader(b),r.deleteShader(M),v=new Nr(r,S),T=L0(r,S)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(S,b0)),L},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M0++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=b,this.fragmentShader=M,this}var Z0=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sc(e),t.set(e,n)),n}},Sc=class{constructor(e){this.id=Z0++,this.code=e,this.usedTimes=0}};function K0(i){return i===Ui||i===vs||i===_s}function J0(i,e,t,n,r,s){let a=new ts,o=new _c,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function S(v,T,L,N,z,V){let D=N.fog,H=z.geometry,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,re=e.get(v.envMap||J,Z),q=re&&re.mapping===fs?re.image.height:null,ee=p[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&Fe("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let ne=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ie=ne!==void 0?ne.length:0,Ce=0;H.morphAttributes.position!==void 0&&(Ce=1),H.morphAttributes.normal!==void 0&&(Ce=2),H.morphAttributes.color!==void 0&&(Ce=3);let ut,$e,De,X;if(ee){let St=Qn[ee];ut=St.vertexShader,$e=St.fragmentShader}else{ut=v.vertexShader,$e=v.fragmentShader;let St=o.getVertexShaderStage(v),ot=o.getFragmentShaderStage(v);o.update(v,St,ot),De=St.id,X=ot.id}let j=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Ne=z.isInstancedMesh===!0,ve=z.isBatchedMesh===!0,We=!!v.map,Dt=!!v.matcap,Xe=!!re,et=!!v.aoMap,dt=!!v.lightMap,Je=!!v.bumpMap&&v.wireframe===!1,_t=!!v.normalMap,Xt=!!v.displacementMap,ln=!!v.emissiveMap,At=!!v.metalnessMap,Ft=!!v.roughnessMap,I=v.anisotropy>0,Kt=v.clearcoat>0,ft=v.dispersion>0,w=v.retroreflectivity>0,g=v.iridescence>0,F=v.sheen>0,G=v.transmission>0,Y=I&&!!v.anisotropyMap,oe=Kt&&!!v.clearcoatMap,ce=Kt&&!!v.clearcoatNormalMap,K=Kt&&!!v.clearcoatRoughnessMap,Q=g&&!!v.iridescenceMap,he=g&&!!v.iridescenceThicknessMap,Re=F&&!!v.sheenColorMap,pe=F&&!!v.sheenRoughnessMap,ue=!!v.specularMap,Pe=!!v.specularColorMap,Ue=!!v.specularIntensityMap,Ge=G&&!!v.transmissionMap,P=G&&!!v.thicknessMap,de=!!v.gradientMap,$=!!v.alphaMap,fe=v.alphaTest>0,_e=!!v.alphaHash,ie=!!v.extensions,Le=Fn;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Le=i.toneMapping);let Te={shaderID:ee,shaderType:v.type,shaderName:v.name,vertexShader:ut,fragmentShader:$e,defines:v.defines,customVertexShaderID:De,customFragmentShaderID:X,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:ve,batchingColor:ve&&z._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&z.instanceColor!==null,instancingMorph:Ne&&z.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:We,matcap:Dt,envMap:Xe,envMapMode:Xe&&re.mapping,envMapCubeUVHeight:q,aoMap:et,lightMap:dt,bumpMap:Je,normalMap:_t,displacementMap:Xt,emissiveMap:ln,normalMapObjectSpace:_t&&v.normalMapType===eu,normalMapTangentSpace:_t&&v.normalMapType===nc,packedNormalMap:_t&&v.normalMapType===nc&&K0(v.normalMap.format),metalnessMap:At,roughnessMap:Ft,anisotropy:I,anisotropyMap:Y,clearcoat:Kt,clearcoatMap:oe,clearcoatNormalMap:ce,clearcoatRoughnessMap:K,dispersion:ft,retroreflection:w,iridescence:g,iridescenceMap:Q,iridescenceThicknessMap:he,sheen:F,sheenColorMap:Re,sheenRoughnessMap:pe,specularMap:ue,specularColorMap:Pe,specularIntensityMap:Ue,transmission:G,transmissionMap:Ge,thicknessMap:P,gradientMap:de,opaque:v.transparent===!1&&v.blending===Rr&&v.alphaToCoverage===!1,alphaMap:$,alphaTest:fe,alphaHash:_e,combine:v.combine,mapUv:We&&x(v.map.channel),aoMapUv:et&&x(v.aoMap.channel),lightMapUv:dt&&x(v.lightMap.channel),bumpMapUv:Je&&x(v.bumpMap.channel),normalMapUv:_t&&x(v.normalMap.channel),displacementMapUv:Xt&&x(v.displacementMap.channel),emissiveMapUv:ln&&x(v.emissiveMap.channel),metalnessMapUv:At&&x(v.metalnessMap.channel),roughnessMapUv:Ft&&x(v.roughnessMap.channel),anisotropyMapUv:Y&&x(v.anisotropyMap.channel),clearcoatMapUv:oe&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:pe&&x(v.sheenRoughnessMap.channel),specularMapUv:ue&&x(v.specularMap.channel),specularColorMapUv:Pe&&x(v.specularColorMap.channel),specularIntensityMapUv:Ue&&x(v.specularIntensityMap.channel),transmissionMapUv:Ge&&x(v.transmissionMap.channel),thicknessMapUv:P&&x(v.thicknessMap.channel),alphaMapUv:$&&x(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(_t||I),vertexNormals:!!H.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(We||$),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&_t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Ce,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:We&&v.map.isVideoTexture===!0&&Qe.getTransfer(v.map.colorSpace)===ct,decodeVideoTextureEmissive:ln&&v.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(v.emissiveMap.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===pt,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function m(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)T.push(L),T.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(f(T,v),E(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function f(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function E(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function C(v){let T=p[v.type],L;if(T){let N=Qn[T];L=pu.clone(N.uniforms)}else L=v.uniforms;return L}function _(v,T){let L=h.get(T);return L!==void 0?++L.usedTimes:(L=new Y0(i,T,v,r),c.push(L),h.set(T,L)),L}function b(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function A(){o.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:C,acquireProgram:_,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:A}}function $0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function j0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uu(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,S,m,f){let E=i[e];return E===void 0?(E={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:f},i[e]=E):(E.id=u.id,E.object=u,E.geometry=p,E.material=x,E.materialVariant=a(u),E.groupOrder=S,E.renderOrder=u.renderOrder,E.z=m,E.group=f),e++,E}function l(u,p,x,S,m,f,E){E.reversedDepth===!0&&(m=-m);let C=o(u,p,x,S,m,f);x.transmission>0?n.push(C):x.transparent===!0?r.push(C):t.push(C)}function c(u,p,x,S,m,f){let E=o(u,p,x,S,m,f);x.transmission>0?n.unshift(E):x.transparent===!0?r.unshift(E):t.unshift(E)}function h(u,p){t.length>1&&t.sort(u||j0),n.length>1&&n.sort(p||Nu),r.length>1&&r.sort(p||Nu)}function d(){for(let u=e,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function Q0(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Uu,i.set(n,[a])):r>=s.length?(a=new Uu,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ex(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new te};break;case"SpotLight":t={position:new O,direction:new O,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new te,groundColor:new te};break;case"RectAreaLight":t={color:new te,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function tx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var nx=0;function ix(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rx(i){let e=new ex,t=tx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let r=new O,s=new Lt,a=new Lt;function o(c){let h=0,d=0,u=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let p=0,x=0,S=0,m=0,f=0,E=0,C=0,_=0,b=0,M=0,A=0,v=0,T=0,L=0;c.sort(ix);for(let z=0,V=c.length;z<V;z++){let D=c[z],H=D.color,J=D.intensity,Z=D.distance,re=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ui?re=D.shadow.map.texture:re=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*J,d+=H.g*J,u+=H.b*J;else if(D.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(D.sh.coefficients[q],J);L++}else if(D.isSunLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,ne=t.get(D);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[x]=ne,n.sunShadowMap[x]=re;let Ie=ee.getViewportCount();for(let Ce=0;Ce<Ie;Ce++)n.sunShadowMatrix[S+Ce]=ee.getMatrix(Ce),n.sunShadowCascade[S+Ce]=ee._cascadeData[Ce];S+=Ie,x++}n.sun[p]=q,p++}else if(D.isDirectionalLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,ne=t.get(D);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=D.shadow.matrix,b++}n.directional[m]=q,m++}else if(D.isSpotLight){let q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(H).multiplyScalar(J),q.distance=Z,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,n.spot[E]=q;let ee=D.shadow;if(D.map&&(n.spotLightMap[v]=D.map,v++,ee.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[E]=ee.matrix,D.castShadow){let ne=t.get(D);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,n.spotShadow[E]=ne,n.spotShadowMap[E]=re,A++}E++}else if(D.isRectAreaLight){let q=e.get(D);q.color.copy(H).multiplyScalar(J),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),n.rectArea[C]=q,C++}else if(D.isPointLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let ee=D.shadow,ne=t.get(D);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,ne.shadowCameraNear=ee.camera.near,ne.shadowCameraFar=ee.camera.far,n.pointShadow[f]=ne,n.pointShadowMap[f]=re,n.pointShadowMatrix[f]=D.shadow.matrix,M++}n.point[f]=q,f++}else if(D.isHemisphereLight){let q=e.get(D);q.skyColor.copy(D.color).multiplyScalar(J),q.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[_]=q,_++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let N=n.hash;(N.sunLength!==p||N.directionalLength!==m||N.pointLength!==f||N.spotLength!==E||N.rectAreaLength!==C||N.hemiLength!==_||N.numSunShadows!==x||N.numDirectionalShadows!==b||N.numPointShadows!==M||N.numSpotShadows!==A||N.numSpotMaps!==v||N.numLightProbes!==L)&&(n.sun.length=p,n.directional.length=m,n.spot.length=E,n.rectArea.length=C,n.point.length=f,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=L,N.sunLength=p,N.directionalLength=m,N.pointLength=f,N.spotLength=E,N.rectAreaLength=C,N.hemiLength=_,N.numSunShadows=x,N.numDirectionalShadows=b,N.numPointShadows=M,N.numSpotShadows=A,N.numSpotMaps=v,N.numLightProbes=L,n.version=nx++)}function l(c,h){let d=0,u=0,p=0,x=0,S=0,m=0,f=h.matrixWorldInverse;for(let E=0,C=c.length;E<C;E++){let _=c[E];if(_.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(f),d++}else if(_.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),u++}else if(_.isSpotLight){let b=n.spot[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),x++}else if(_.isRectAreaLight){let b=n.rectArea[S];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),a.identity(),s.copy(_.matrixWorld),s.premultiply(f),a.extractRotation(s),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),S++}else if(_.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function Fu(i){let e=new rx(i),t=[],n=[],r=[];function s(u){d.camera=u,t.length=0,n.length=0,r.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){r.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function sx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Fu(i),e.set(r,[o])):s>=a.length?(o=new Fu(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,lx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],cx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Ou=new Lt,Ms=new O,pc=new O;function hx(i,e,t){let n=new as,r=new ze,s=new ze,a=new at,o=new wa,l=new Ea,c={},h=t.maxTextureSize,d={[Ii]:an,[an]:Ii,[pt]:pt},u=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:ax,fragmentShader:ox}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new ht;x.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ke(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=us;let f=this.type;this.render=function(M,A,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Ih&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=us);let T=i.getRenderTarget(),L=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending($n),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let V=f!==this.type;V&&A.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=M.length;D<H;D++){let J=M[D],Z=J.shadow;if(Z===void 0){Fe("WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let re=Z.getFrameExtents();r.multiply(re),s.copy(Z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/re.x),r.x=s.x*re.x,Z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/re.y),r.y=s.y*re.y,Z.mapSize.y=s.y));let q=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=q,Z.map===null||V===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Ar){if(J.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Vt(r.x,r.y,{format:Ui,type:bn,minFilter:Et,magFilter:Et,generateMipmaps:!1}),Z.map.texture.name=J.name+".shadowMap",Z.map.depthTexture=new Ci(r.x,r.y,Bn),Z.map.depthTexture.name=J.name+".shadowMapDepth",Z.map.depthTexture.format=Yn,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Zt,Z.map.depthTexture.magFilter=Zt}else J.isPointLight?(Z.map=new Ro(r.x),Z.map.depthTexture=new ba(r.x,On)):(Z.map=new Vt(r.x,r.y),Z.map.depthTexture=new Ci(r.x,r.y,On)),Z.map.depthTexture.name=J.name+".shadowMap",Z.map.depthTexture.format=Yn,this.type===us?(Z.map.depthTexture.compareFunction=q?Eo:wo,Z.map.depthTexture.minFilter=Et,Z.map.depthTexture.magFilter=Et):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Zt,Z.map.depthTexture.magFilter=Zt);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==r.x||Z.map.height!==r.y)&&Z.map.setSize(r.x,r.y);let ee=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();J.isPointLight!==!0&&Z.updateMatrices(J,v);for(let ne=0;ne<ee;ne++){let Ie=Z.getCamera(ne);if(J.isPointLight){let Ce=Z.camera,ut=Z.matrix,$e=J.distance||Ce.far;$e!==Ce.far&&(Ce.far=$e,Ce.updateProjectionMatrix()),Ms.setFromMatrixPosition(J.matrixWorld),Ce.position.copy(Ms),pc.copy(Ce.position),pc.add(lx[ne]),Ce.up.copy(cx[ne]),Ce.lookAt(pc),Ce.updateMatrixWorld(),ut.makeTranslation(-Ms.x,-Ms.y,-Ms.z),Ou.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Ou,Ce.coordinateSystem,Ce.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(Z.map),i.clear());let Ce=Z.getViewport(ne);a.set(s.x*Ce.x,s.y*Ce.y,s.x*Ce.z,s.y*Ce.w),z.viewport(a)}n=Z.getFrustum(ne),_(A,v,Ie,J,this.type)}Z.isPointLightShadow!==!0&&this.type===Ar&&E(Z,v),Z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(T,L,N)};function E(M,A){let v=e.update(S);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Vt(r.x,r.y,{format:Ui,type:bn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,v,u,S,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,v,p,S,null)}function C(M,A,v,T){let L=null,N=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)L=N;else if(L=v.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let z=L.uuid,V=A.uuid,D=c[z];D===void 0&&(D={},c[z]=D);let H=D[V];H===void 0&&(H=L.clone(),D[V]=H,A.addEventListener("dispose",b)),L=H}if(L.visible=A.visible,L.wireframe=A.wireframe,T===Ar?L.side=A.shadowSide!==null?A.shadowSide:A.side:L.side=A.shadowSide!==null?A.shadowSide:d[A.side],L.alphaMap=A.alphaMap,L.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,L.map=A.map,L.clipShadows=A.clipShadows,L.clippingPlanes=A.clippingPlanes,L.clipIntersection=A.clipIntersection,L.displacementMap=A.displacementMap,L.displacementScale=A.displacementScale,L.displacementBias=A.displacementBias,L.wireframeLinewidth=A.wireframeLinewidth,L.linewidth=A.linewidth,v.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let z=i.properties.get(L);z.light=v}return L}function _(M,A,v,T,L){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Ar)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let V=e.update(M),D=M.material;if(Array.isArray(D)){let H=V.groups;for(let J=0,Z=H.length;J<Z;J++){let re=H[J],q=D[re.materialIndex];if(q&&q.visible){let ee=C(M,q,T,L);M.onBeforeShadow(i,M,A,v,V,ee,re),i.renderBufferDirect(v,null,V,ee,M,re),M.onAfterShadow(i,M,A,v,V,ee,re)}}}else if(D.visible){let H=C(M,D,T,L);M.onBeforeShadow(i,M,A,v,V,H,null),i.renderBufferDirect(v,null,V,H,M,null),M.onAfterShadow(i,M,A,v,V,H,null)}}let z=M.children;for(let V=0,D=z.length;V<D;V++)_(z[V],A,v,T,L)}function b(M){M.target.removeEventListener("dispose",b);for(let v in c){let T=c[v],L=M.target.uuid;L in T&&(T[L].dispose(),delete T[L])}}}function ux(i,e){function t(){let P=!1,de=new at,$=null,fe=new at(0,0,0,0);return{setMask:function(_e){$!==_e&&!P&&(i.colorMask(_e,_e,_e,_e),$=_e)},setLocked:function(_e){P=_e},setClear:function(_e,ie,Le,Te,St){St===!0&&(_e*=Te,ie*=Te,Le*=Te),de.set(_e,ie,Le,Te),fe.equals(de)===!1&&(i.clearColor(_e,ie,Le,Te),fe.copy(de))},reset:function(){P=!1,$=null,fe.set(-1,0,0,0)}}}function n(){let P=!1,de=!1,$=null,fe=null,_e=null;return{setReversed:function(ie){if(de!==ie){let Le=e.get("EXT_clip_control");ie?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),de=ie;let Te=_e;_e=null,this.setClear(Te)}},getReversed:function(){return de},setTest:function(ie){ie?j(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(ie){$!==ie&&!P&&(i.depthMask(ie),$=ie)},setFunc:function(ie){if(de&&(ie=du[ie]),fe!==ie){switch(ie){case ra:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case oa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=ie}},setLocked:function(ie){P=ie},setClear:function(ie){_e!==ie&&(_e=ie,de&&(ie=1-ie),i.clearDepth(ie))},reset:function(){P=!1,$=null,fe=null,_e=null,de=!1}}}function r(){let P=!1,de=null,$=null,fe=null,_e=null,ie=null,Le=null,Te=null,St=null;return{setTest:function(ot){P||(ot?j(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(ot){de!==ot&&!P&&(i.stencilMask(ot),de=ot)},setFunc:function(ot,Rn,Hn){($!==ot||fe!==Rn||_e!==Hn)&&(i.stencilFunc(ot,Rn,Hn),$=ot,fe=Rn,_e=Hn)},setOp:function(ot,Rn,Hn){(ie!==ot||Le!==Rn||Te!==Hn)&&(i.stencilOp(ot,Rn,Hn),ie=ot,Le=Rn,Te=Hn)},setLocked:function(ot){P=ot},setClear:function(ot){St!==ot&&(i.clearStencil(ot),St=ot)},reset:function(){P=!1,de=null,$=null,fe=null,_e=null,ie=null,Le=null,Te=null,St=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,x=[],S=null,m=!1,f=null,E=null,C=null,_=null,b=null,M=null,A=null,v=new te(0,0,0),T=0,L=!1,N=null,z=null,V=null,D=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,re=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(q)[1]),Z=re>=1):q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Z=re>=2);let ee=null,ne={},Ie=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),ut=new at().fromArray(Ie),$e=new at().fromArray(Ce);function De(P,de,$,fe){let _e=new Uint8Array(4),ie=i.createTexture();i.bindTexture(P,ie),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<$;Le++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(de+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ie}let X={};X[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(Mr),Je(!1),_t(Ul),j(i.CULL_FACE),et($n);function j(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function ge(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ne(P,de){return u[P]!==de?(i.bindFramebuffer(P,de),u[P]=de,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=de),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=de),!0):!1}function ve(P,de){let $=x,fe=!1;if(P){$=p.get(de),$===void 0&&($=[],p.set(de,$));let _e=P.textures;if($.length!==_e.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Le=_e.length;ie<Le;ie++)$[ie]=i.COLOR_ATTACHMENT0+ie;$.length=_e.length,fe=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,fe=!0);fe&&i.drawBuffers($)}function We(P){return S!==P?(i.useProgram(P),S=P,!0):!1}let Dt={[$i]:i.FUNC_ADD,[Dh]:i.FUNC_SUBTRACT,[Nh]:i.FUNC_REVERSE_SUBTRACT};Dt[Uh]=i.MIN,Dt[Fh]=i.MAX;let Xe={[Oh]:i.ZERO,[Bh]:i.ONE,[kh]:i.SRC_COLOR,[Bl]:i.SRC_ALPHA,[Xh]:i.SRC_ALPHA_SATURATE,[Gh]:i.DST_COLOR,[zh]:i.DST_ALPHA,[Hh]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[Wh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[qh]:i.CONSTANT_COLOR,[Yh]:i.ONE_MINUS_CONSTANT_COLOR,[Zh]:i.CONSTANT_ALPHA,[Kh]:i.ONE_MINUS_CONSTANT_ALPHA};function et(P,de,$,fe,_e,ie,Le,Te,St,ot){if(P===$n){m===!0&&(ge(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),P!==Lh){if(P!==f||ot!==L){if((E!==$i||b!==$i)&&(i.blendEquation(i.FUNC_ADD),E=$i,b=$i),ot)switch(P){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Be("WebGLState: Invalid blending: ",P);break}else switch(P){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",P);break}C=null,_=null,M=null,A=null,v.set(0,0,0),T=0,f=P,L=ot}return}_e=_e||de,ie=ie||$,Le=Le||fe,(de!==E||_e!==b)&&(i.blendEquationSeparate(Dt[de],Dt[_e]),E=de,b=_e),($!==C||fe!==_||ie!==M||Le!==A)&&(i.blendFuncSeparate(Xe[$],Xe[fe],Xe[ie],Xe[Le]),C=$,_=fe,M=ie,A=Le),(Te.equals(v)===!1||St!==T)&&(i.blendColor(Te.r,Te.g,Te.b,St),v.copy(Te),T=St),f=P,L=!1}function dt(P,de){P.side===pt?ge(i.CULL_FACE):j(i.CULL_FACE);let $=P.side===an;de&&($=!$),Je($),P.blending===Rr&&P.transparent===!1?et($n):et(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);let fe=P.stencilWrite;o.setTest(fe),fe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ln(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Je(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function _t(P){P!==Rh?(j(i.CULL_FACE),P!==z&&(P===Ul?i.cullFace(i.BACK):P===Ph?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),z=P}function Xt(P){P!==V&&(Z&&i.lineWidth(P),V=P)}function ln(P,de,$){P?(j(i.POLYGON_OFFSET_FILL),(D!==de||H!==$)&&(D=de,H=$,a.getReversed()&&(de=-de),i.polygonOffset(de,$))):ge(i.POLYGON_OFFSET_FILL)}function At(P){P?j(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function Ft(P){P===void 0&&(P=i.TEXTURE0+J-1),ee!==P&&(i.activeTexture(P),ee=P)}function I(P,de,$){$===void 0&&(ee===null?$=i.TEXTURE0+J-1:$=ee);let fe=ne[$];fe===void 0&&(fe={type:void 0,texture:void 0},ne[$]=fe),(fe.type!==P||fe.texture!==de)&&(ee!==$&&(i.activeTexture($),ee=$),i.bindTexture(P,de||X[P]),fe.type=P,fe.texture=de)}function Kt(){let P=ne[ee];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ft(){try{i.compressedTexImage2D(...arguments)}catch(P){Be("WebGLState:",P)}}function w(){try{i.compressedTexImage3D(...arguments)}catch(P){Be("WebGLState:",P)}}function g(){try{i.texSubImage2D(...arguments)}catch(P){Be("WebGLState:",P)}}function F(){try{i.texSubImage3D(...arguments)}catch(P){Be("WebGLState:",P)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Be("WebGLState:",P)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Be("WebGLState:",P)}}function oe(){try{i.texStorage2D(...arguments)}catch(P){Be("WebGLState:",P)}}function ce(){try{i.texStorage3D(...arguments)}catch(P){Be("WebGLState:",P)}}function K(){try{i.texImage2D(...arguments)}catch(P){Be("WebGLState:",P)}}function Q(){try{i.texImage3D(...arguments)}catch(P){Be("WebGLState:",P)}}function he(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function Re(P,de){d[P]!==de&&(i.pixelStorei(P,de),d[P]=de)}function pe(P){ut.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ut.copy(P))}function ue(P){$e.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),$e.copy(P))}function Pe(P,de){let $=c.get(de);$===void 0&&($=new WeakMap,c.set(de,$));let fe=$.get(P);fe===void 0&&(fe=i.getUniformBlockIndex(de,P.name),$.set(P,fe))}function Ue(P,de){let fe=c.get(de).get(P);l.get(de)!==fe&&(i.uniformBlockBinding(de,fe,P.__bindingPointIndex),l.set(de,fe))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ee=null,ne={},u={},p=new WeakMap,x=[],S=null,m=!1,f=null,E=null,C=null,_=null,b=null,M=null,A=null,v=new te(0,0,0),T=0,L=!1,N=null,z=null,V=null,D=null,H=null,ut.set(0,0,i.canvas.width,i.canvas.height),$e.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:ge,bindFramebuffer:Ne,drawBuffers:ve,useProgram:We,setBlending:et,setMaterial:dt,setFlipSided:Je,setCullFace:_t,setLineWidth:Xt,setPolygonOffset:ln,setScissorTest:At,activeTexture:Ft,bindTexture:I,unbindTexture:Kt,compressedTexImage2D:ft,compressedTexImage3D:w,texImage2D:K,texImage3D:Q,pixelStorei:Re,getParameter:he,updateUBOMapping:Pe,uniformBlockBinding:Ue,texStorage2D:oe,texStorage3D:ce,texSubImage2D:g,texSubImage3D:F,compressedTexSubImage2D:G,compressedTexSubImage3D:Y,scissor:pe,viewport:ue,reset:Ge}}function dx(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap,d=new Set,u,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(w,g){return x?new OffscreenCanvas(w,g):Qr("canvas")}function m(w,g,F){let G=1,Y=ft(w);if((Y.width>F||Y.height>F)&&(G=F/Math.max(Y.width,Y.height)),G<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let oe=Math.floor(G*Y.width),ce=Math.floor(G*Y.height);u===void 0&&(u=S(oe,ce));let K=g?S(oe,ce):u;return K.width=oe,K.height=ce,K.getContext("2d").drawImage(w,0,0,oe,ce),Fe("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+oe+"x"+ce+")."),K}else return"data"in w&&Fe("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),w;return w}function f(w){return w.generateMipmaps}function E(w){i.generateMipmap(w)}function C(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(w,g,F,G,Y,oe=!1){if(w!==null){if(i[w]!==void 0)return i[w];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ce;G&&(ce=e.get("EXT_texture_norm16"),ce||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=g;if(g===i.RED&&(F===i.FLOAT&&(K=i.R32F),F===i.HALF_FLOAT&&(K=i.R16F),F===i.UNSIGNED_BYTE&&(K=i.R8),F===i.UNSIGNED_SHORT&&ce&&(K=ce.R16_EXT),F===i.SHORT&&ce&&(K=ce.R16_SNORM_EXT)),g===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.R8UI),F===i.UNSIGNED_SHORT&&(K=i.R16UI),F===i.UNSIGNED_INT&&(K=i.R32UI),F===i.BYTE&&(K=i.R8I),F===i.SHORT&&(K=i.R16I),F===i.INT&&(K=i.R32I)),g===i.RG&&(F===i.FLOAT&&(K=i.RG32F),F===i.HALF_FLOAT&&(K=i.RG16F),F===i.UNSIGNED_BYTE&&(K=i.RG8),F===i.UNSIGNED_SHORT&&ce&&(K=ce.RG16_EXT),F===i.SHORT&&ce&&(K=ce.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RG8UI),F===i.UNSIGNED_SHORT&&(K=i.RG16UI),F===i.UNSIGNED_INT&&(K=i.RG32UI),F===i.BYTE&&(K=i.RG8I),F===i.SHORT&&(K=i.RG16I),F===i.INT&&(K=i.RG32I)),g===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGB8UI),F===i.UNSIGNED_SHORT&&(K=i.RGB16UI),F===i.UNSIGNED_INT&&(K=i.RGB32UI),F===i.BYTE&&(K=i.RGB8I),F===i.SHORT&&(K=i.RGB16I),F===i.INT&&(K=i.RGB32I)),g===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),F===i.UNSIGNED_INT&&(K=i.RGBA32UI),F===i.BYTE&&(K=i.RGBA8I),F===i.SHORT&&(K=i.RGBA16I),F===i.INT&&(K=i.RGBA32I)),g===i.RGB&&(F===i.UNSIGNED_SHORT&&ce&&(K=ce.RGB16_EXT),F===i.SHORT&&ce&&(K=ce.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),g===i.RGBA){let Q=oe?$r:Qe.getTransfer(Y);F===i.FLOAT&&(K=i.RGBA32F),F===i.HALF_FLOAT&&(K=i.RGBA16F),F===i.UNSIGNED_BYTE&&(K=Q===ct?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ce&&(K=ce.RGBA16_EXT),F===i.SHORT&&ce&&(K=ce.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function b(w,g){let F;return w?g===null||g===On||g===Ir?F=i.DEPTH24_STENCIL8:g===Bn?F=i.DEPTH32F_STENCIL8:g===Pr&&(F=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===On||g===Ir?F=i.DEPTH_COMPONENT24:g===Bn?F=i.DEPTH_COMPONENT32F:g===Pr&&(F=i.DEPTH_COMPONENT16),F}function M(w,g){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==Zt&&w.minFilter!==Et?Math.log2(Math.max(g.width,g.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?g.mipmaps.length:1}function A(w){let g=w.target;g.removeEventListener("dispose",A),T(g),g.isVideoTexture&&h.delete(g),g.isHTMLTexture&&d.delete(g)}function v(w){let g=w.target;g.removeEventListener("dispose",v),N(g)}function T(w){let g=n.get(w);if(g.__webglInit===void 0)return;let F=w.source,G=p.get(F);if(G){let Y=G[g.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&L(w),Object.keys(G).length===0&&p.delete(F)}n.remove(w)}function L(w){let g=n.get(w);i.deleteTexture(g.__webglTexture);let F=w.source,G=p.get(F);delete G[g.__cacheKey],a.memory.textures--}function N(w){let g=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(g.__webglFramebuffer[G]))for(let Y=0;Y<g.__webglFramebuffer[G].length;Y++)i.deleteFramebuffer(g.__webglFramebuffer[G][Y]);else i.deleteFramebuffer(g.__webglFramebuffer[G]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[G])}else{if(Array.isArray(g.__webglFramebuffer))for(let G=0;G<g.__webglFramebuffer.length;G++)i.deleteFramebuffer(g.__webglFramebuffer[G]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let G=0;G<g.__webglColorRenderbuffer.length;G++)g.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[G]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let F=w.textures;for(let G=0,Y=F.length;G<Y;G++){let oe=n.get(F[G]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(F[G])}n.remove(w)}let z=0;function V(){z=0}function D(){return z}function H(w){z=w}function J(){let w=z;return w>=r.maxTextures&&Fe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,w}function Z(w){let g=[];return g.push(w.wrapS),g.push(w.wrapT),g.push(w.wrapR||0),g.push(w.magFilter),g.push(w.minFilter),g.push(w.anisotropy),g.push(w.internalFormat),g.push(w.format),g.push(w.type),g.push(w.generateMipmaps),g.push(w.premultiplyAlpha),g.push(w.flipY),g.push(w.unpackAlignment),g.push(w.colorSpace),g.join()}function re(w,g){let F=n.get(w);if(w.isVideoTexture&&I(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let G=w.image;if(G===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(F,w,g);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+g)}function q(w,g){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){ge(F,w,g);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+g)}function ee(w,g){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){ge(F,w,g);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+g)}function ne(w,g){let F=n.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&F.__version!==w.version){Ne(F,w,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+g)}let Ie={[ua]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},Ce={[Zt]:i.NEAREST,[jh]:i.NEAREST_MIPMAP_NEAREST,[ps]:i.NEAREST_MIPMAP_LINEAR,[Et]:i.LINEAR,[Ha]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},ut={[nu]:i.NEVER,[ou]:i.ALWAYS,[iu]:i.LESS,[wo]:i.LEQUAL,[ru]:i.EQUAL,[Eo]:i.GEQUAL,[su]:i.GREATER,[au]:i.NOTEQUAL};function $e(w,g){if(g.type===Bn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===Et||g.magFilter===Ha||g.magFilter===ps||g.magFilter===Di||g.minFilter===Et||g.minFilter===Ha||g.minFilter===ps||g.minFilter===Di)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Ie[g.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ie[g.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ie[g.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Ce[g.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Ce[g.minFilter]),g.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ut[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Zt||g.minFilter!==ps&&g.minFilter!==Di||g.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function De(w,g){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,g.addEventListener("dispose",A));let G=g.source,Y=p.get(G);Y===void 0&&(Y={},p.set(G,Y));let oe=Z(g);if(oe!==w.__cacheKey){Y[oe]===void 0&&(Y[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Y[oe].usedTimes++;let ce=Y[w.__cacheKey];ce!==void 0&&(Y[w.__cacheKey].usedTimes--,ce.usedTimes===0&&L(g)),w.__cacheKey=oe,w.__webglTexture=Y[oe].texture}return F}function X(w,g,F){return Math.floor(Math.floor(w/F)/g)}function j(w,g,F,G){let oe=w.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,F,G,g.data);else{oe.sort((Re,pe)=>Re.start-pe.start);let ce=0;for(let Re=1;Re<oe.length;Re++){let pe=oe[ce],ue=oe[Re],Pe=pe.start+pe.count,Ue=X(ue.start,g.width,4),Ge=X(pe.start,g.width,4);ue.start<=Pe+1&&Ue===Ge&&X(ue.start+ue.count-1,g.width,4)===Ue?pe.count=Math.max(pe.count,ue.start+ue.count-pe.start):(++ce,oe[ce]=ue)}oe.length=ce+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let Re=0,pe=oe.length;Re<pe;Re++){let ue=oe[Re],Pe=Math.floor(ue.start/4),Ue=Math.ceil(ue.count/4),Ge=Pe%g.width,P=Math.floor(Pe/g.width),de=Ue,$=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,P),t.texSubImage2D(i.TEXTURE_2D,0,Ge,P,de,$,F,G,g.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function ge(w,g,F){let G=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(G=i.TEXTURE_3D);let Y=De(w,g),oe=g.source;t.bindTexture(G,w.__webglTexture,i.TEXTURE0+F);let ce=n.get(oe);if(oe.version!==ce.__version||Y===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let $=Qe.getPrimaries(Qe.workingColorSpace),fe=g.colorSpace===di?null:Qe.getPrimaries(g.colorSpace),_e=g.colorSpace===di||$===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let Q=m(g.image,!1,r.maxTextureSize);Q=Kt(g,Q);let he=s.convert(g.format,g.colorSpace),Re=s.convert(g.type),pe=_(g.internalFormat,he,Re,g.normalized,g.colorSpace,g.isVideoTexture);$e(G,g);let ue,Pe=g.mipmaps,Ue=g.isVideoTexture!==!0,Ge=ce.__version===void 0||Y===!0,P=oe.dataReady,de=M(g,Q);if(g.isDepthTexture)pe=b(g.format===Ni,g.type),Ge&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,pe,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,pe,Q.width,Q.height,0,he,Re,null));else if(g.isDataTexture)if(Pe.length>0){Ue&&Ge&&t.texStorage2D(i.TEXTURE_2D,de,pe,Pe[0].width,Pe[0].height);for(let $=0,fe=Pe.length;$<fe;$++)ue=Pe[$],Ue?P&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ue.width,ue.height,he,Re,ue.data):t.texImage2D(i.TEXTURE_2D,$,pe,ue.width,ue.height,0,he,Re,ue.data);g.generateMipmaps=!1}else Ue?(Ge&&t.texStorage2D(i.TEXTURE_2D,de,pe,Q.width,Q.height),P&&j(g,Q,he,Re)):t.texImage2D(i.TEXTURE_2D,0,pe,Q.width,Q.height,0,he,Re,Q.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Ue&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,pe,Pe[0].width,Pe[0].height,Q.depth);for(let $=0,fe=Pe.length;$<fe;$++)if(ue=Pe[$],g.format!==pn)if(he!==null)if(Ue){if(P)if(g.layerUpdates.size>0){let _e=lc(ue.width,ue.height,g.format,g.type);for(let ie of g.layerUpdates){let Le=ue.data.subarray(ie*_e/ue.data.BYTES_PER_ELEMENT,(ie+1)*_e/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,ie,ue.width,ue.height,1,he,Le)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ue.width,ue.height,Q.depth,he,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,pe,ue.width,ue.height,Q.depth,0,ue.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ue.width,ue.height,Q.depth,he,Re,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,pe,ue.width,ue.height,Q.depth,0,he,Re,ue.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{Ue&&Ge&&t.texStorage2D(i.TEXTURE_2D,de,pe,Pe[0].width,Pe[0].height);for(let $=0,fe=Pe.length;$<fe;$++)ue=Pe[$],g.format!==pn?he!==null?Ue?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,ue.width,ue.height,he,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,$,pe,ue.width,ue.height,0,ue.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?P&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ue.width,ue.height,he,Re,ue.data):t.texImage2D(i.TEXTURE_2D,$,pe,ue.width,ue.height,0,he,Re,ue.data)}else if(g.isDataArrayTexture)if(Ue){if(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,pe,Q.width,Q.height,Q.depth),P)if(g.layerUpdates.size>0){let $=lc(Q.width,Q.height,g.format,g.type);for(let fe of g.layerUpdates){let _e=Q.data.subarray(fe*$/Q.data.BYTES_PER_ELEMENT,(fe+1)*$/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,Q.width,Q.height,1,he,Re,_e)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,he,Re,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,Q.width,Q.height,Q.depth,0,he,Re,Q.data);else if(g.isData3DTexture)Ue?(Ge&&t.texStorage3D(i.TEXTURE_3D,de,pe,Q.width,Q.height,Q.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,he,Re,Q.data)):t.texImage3D(i.TEXTURE_3D,0,pe,Q.width,Q.height,Q.depth,0,he,Re,Q.data);else if(g.isFramebufferTexture){if(Ge)if(Ue)t.texStorage2D(i.TEXTURE_2D,de,pe,Q.width,Q.height);else{let $=Q.width,fe=Q.height;for(let _e=0;_e<de;_e++)t.texImage2D(i.TEXTURE_2D,_e,pe,$,fe,0,he,Re,null),$>>=1,fe>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let $=i.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),Q.parentNode!==$){$.appendChild(Q),d.add(g),$.onpaint=fe=>{let _e=fe.changedElements;for(let ie of d)_e.includes(ie.image)&&(ie.needsUpdate=!0)},$.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let _e=i.RGBA,ie=i.RGBA,Le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,_e,ie,Le,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Ue&&Ge){let $=ft(Pe[0]);t.texStorage2D(i.TEXTURE_2D,de,pe,$.width,$.height)}for(let $=0,fe=Pe.length;$<fe;$++)ue=Pe[$],Ue?P&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,he,Re,ue):t.texImage2D(i.TEXTURE_2D,$,pe,he,Re,ue);g.generateMipmaps=!1}else if(Ue){if(Ge){let $=ft(Q);t.texStorage2D(i.TEXTURE_2D,de,pe,$.width,$.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Re,Q)}else t.texImage2D(i.TEXTURE_2D,0,pe,he,Re,Q);f(g)&&E(G),ce.__version=oe.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function Ne(w,g,F){if(g.image.length!==6)return;let G=De(w,g),Y=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);let oe=n.get(Y);if(Y.version!==oe.__version||G===!0){t.activeTexture(i.TEXTURE0+F);let ce=Qe.getPrimaries(Qe.workingColorSpace),K=g.colorSpace===di?null:Qe.getPrimaries(g.colorSpace),Q=g.colorSpace===di||ce===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let he=g.isCompressedTexture||g.image[0].isCompressedTexture,Re=g.image[0]&&g.image[0].isDataTexture,pe=[];for(let ie=0;ie<6;ie++)!he&&!Re?pe[ie]=m(g.image[ie],!0,r.maxCubemapSize):pe[ie]=Re?g.image[ie].image:g.image[ie],pe[ie]=Kt(g,pe[ie]);let ue=pe[0],Pe=s.convert(g.format,g.colorSpace),Ue=s.convert(g.type),Ge=_(g.internalFormat,Pe,Ue,g.normalized,g.colorSpace),P=g.isVideoTexture!==!0,de=oe.__version===void 0||G===!0,$=Y.dataReady,fe=M(g,ue);$e(i.TEXTURE_CUBE_MAP,g);let _e;if(he){P&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ge,ue.width,ue.height);for(let ie=0;ie<6;ie++){_e=pe[ie].mipmaps;for(let Le=0;Le<_e.length;Le++){let Te=_e[Le];g.format!==pn?Pe!==null?P?$&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,0,0,Te.width,Te.height,Pe,Te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,Ge,Te.width,Te.height,0,Te.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,0,0,Te.width,Te.height,Pe,Ue,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,Ge,Te.width,Te.height,0,Pe,Ue,Te.data)}}}else{if(_e=g.mipmaps,P&&de){_e.length>0&&fe++;let ie=ft(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ge,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Re){P?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,pe[ie].width,pe[ie].height,Pe,Ue,pe[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ge,pe[ie].width,pe[ie].height,0,Pe,Ue,pe[ie].data);for(let Le=0;Le<_e.length;Le++){let St=_e[Le].image[ie].image;P?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,0,0,St.width,St.height,Pe,Ue,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,Ge,St.width,St.height,0,Pe,Ue,St.data)}}else{P?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Pe,Ue,pe[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ge,Pe,Ue,pe[ie]);for(let Le=0;Le<_e.length;Le++){let Te=_e[Le];P?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,0,0,Pe,Ue,Te.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,Ge,Pe,Ue,Te.image[ie])}}}f(g)&&E(i.TEXTURE_CUBE_MAP),oe.__version=Y.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function ve(w,g,F,G,Y,oe){let ce=s.convert(F.format,F.colorSpace),K=s.convert(F.type),Q=_(F.internalFormat,ce,K,F.normalized,F.colorSpace),he=n.get(g),Re=n.get(F);if(Re.__renderTarget=g,!he.__hasExternalTextures){let pe=Math.max(1,g.width>>oe),ue=Math.max(1,g.height>>oe);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,oe,Q,pe,ue,g.depth,0,ce,K,null):t.texImage2D(Y,oe,Q,pe,ue,0,ce,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Ft(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,Y,Re.__webglTexture,0,At(g)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,Y,Re.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(w,g,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),g.depthBuffer){let G=g.depthTexture,Y=G&&G.isDepthTexture?G.type:null,oe=b(g.stencilBuffer,Y),ce=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ft(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(g),oe,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(g),oe,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,oe,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,w)}else{let G=g.textures;for(let Y=0;Y<G.length;Y++){let oe=G[Y],ce=s.convert(oe.format,oe.colorSpace),K=s.convert(oe.type),Q=_(oe.internalFormat,ce,K,oe.normalized,oe.colorSpace);Ft(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(g),Q,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(g),Q,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,Q,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(w,g,F){let G=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(g.depthTexture);if(Y.__renderTarget=g,(!Y.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),G){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,g.depthTexture.addEventListener("dispose",A)),Y.__webglTexture===void 0){Y.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),$e(i.TEXTURE_CUBE_MAP,g.depthTexture);let he=s.convert(g.depthTexture.format),Re=s.convert(g.depthTexture.type),pe;g.depthTexture.format===Yn?pe=i.DEPTH_COMPONENT24:g.depthTexture.format===Ni&&(pe=i.DEPTH24_STENCIL8);for(let ue=0;ue<6;ue++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,pe,g.width,g.height,0,he,Re,null)}}else re(g.depthTexture,0);let oe=Y.__webglTexture,ce=At(g),K=G?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,Q=g.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===Yn)Ft(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,K,oe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Q,K,oe,0);else if(g.depthTexture.format===Ni)Ft(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,K,oe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Q,K,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(w){let g=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==w.depthTexture){let G=w.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),G){let Y=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,G.removeEventListener("dispose",Y)};G.addEventListener("dispose",Y),g.__depthDisposeCallback=Y}g.__boundDepthTexture=G}if(w.depthTexture&&!g.__autoAllocateDepthBuffer)if(F)for(let G=0;G<6;G++)Dt(g.__webglFramebuffer[G],w,G);else{let G=w.texture.mipmaps;G&&G.length>0?Dt(g.__webglFramebuffer[0],w,0):Dt(g.__webglFramebuffer,w,0)}else if(F){g.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[G]),g.__webglDepthbuffer[G]===void 0)g.__webglDepthbuffer[G]=i.createRenderbuffer(),We(g.__webglDepthbuffer[G],w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=g.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,oe)}}else{let G=w.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),We(g.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,oe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(w,g,F){let G=n.get(w);g!==void 0&&ve(G.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Xe(w)}function dt(w){let g=w.texture,F=n.get(w),G=n.get(g);w.addEventListener("dispose",v);let Y=w.textures,oe=w.isWebGLCubeRenderTarget===!0,ce=Y.length>1;if(ce||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=g.version,a.memory.textures++),oe){F.__webglFramebuffer=[];for(let K=0;K<6;K++)if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer[K]=[];for(let Q=0;Q<g.mipmaps.length;Q++)F.__webglFramebuffer[K][Q]=i.createFramebuffer()}else F.__webglFramebuffer[K]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer=[];for(let K=0;K<g.mipmaps.length;K++)F.__webglFramebuffer[K]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ce)for(let K=0,Q=Y.length;K<Q;K++){let he=n.get(Y[K]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Ft(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let K=0;K<Y.length;K++){let Q=Y[K];F.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[K]);let he=s.convert(Q.format,Q.colorSpace),Re=s.convert(Q.type),pe=_(Q.internalFormat,he,Re,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),ue=At(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,pe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,F.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),We(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),$e(i.TEXTURE_CUBE_MAP,g);for(let K=0;K<6;K++)if(g.mipmaps&&g.mipmaps.length>0)for(let Q=0;Q<g.mipmaps.length;Q++)ve(F.__webglFramebuffer[K][Q],w,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else ve(F.__webglFramebuffer[K],w,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);f(g)&&E(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let K=0,Q=Y.length;K<Q;K++){let he=Y[K],Re=n.get(he),pe=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,Re.__webglTexture),$e(pe,he),ve(F.__webglFramebuffer,w,he,i.COLOR_ATTACHMENT0+K,pe,0),f(he)&&E(pe)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(K=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,G.__webglTexture),$e(K,g),g.mipmaps&&g.mipmaps.length>0)for(let Q=0;Q<g.mipmaps.length;Q++)ve(F.__webglFramebuffer[Q],w,g,i.COLOR_ATTACHMENT0,K,Q);else ve(F.__webglFramebuffer,w,g,i.COLOR_ATTACHMENT0,K,0);f(g)&&E(K),t.unbindTexture()}w.depthBuffer&&Xe(w)}function Je(w){let g=w.textures;for(let F=0,G=g.length;F<G;F++){let Y=g[F];if(f(Y)){let oe=C(w),ce=n.get(Y).__webglTexture;t.bindTexture(oe,ce),E(oe),t.unbindTexture()}}}let _t=[],Xt=[];function ln(w){if(w.samples>0){if(Ft(w)===!1){let g=w.textures,F=w.width,G=w.height,Y=i.COLOR_BUFFER_BIT,oe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(w),K=g.length>1;if(K)for(let he=0;he<g.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);let Q=w.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let he=0;he<g.length;he++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[he]);let Re=n.get(g[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,F,G,0,0,F,G,Y,i.NEAREST),l===!0&&(_t.length=0,Xt.length=0,_t.push(i.COLOR_ATTACHMENT0+he),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&(_t.push(oe),Xt.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Xt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let he=0;he<g.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,ce.__webglColorRenderbuffer[he]);let Re=n.get(g[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let g=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function At(w){return Math.min(r.maxSamples,w.samples)}function Ft(w){let g=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function I(w){let g=a.render.frame;h.get(w)!==g&&(h.set(w,g),w.update())}function Kt(w,g){let F=w.colorSpace,G=w.format,Y=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==Jr&&F!==di&&(Qe.getTransfer(F)===ct?(G!==pn||Y!==Sn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",F)),g}function ft(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=V,this.getTextureUnits=D,this.setTextureUnits=H,this.setTexture2D=re,this.setTexture2DArray=q,this.setTexture3D=ee,this.setTextureCube=ne,this.rebindTextures=et,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ft,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function fx(i,e){function t(n,r=di){let s,a=Qe.getTransfer(r);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kl)return i.BYTE;if(n===Jl)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===ec)return i.RGB;if(n===pn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===tc)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===ms||n===gs||n===xs||n===ys)if(a===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ms)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ms)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ys)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===Ka||n===Ja)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===ja||n===Qa||n===eo||n===to||n===vs||n===no)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===$a||n===ja)return a===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qa)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===eo)return s.COMPRESSED_R11_EAC;if(n===to)return s.COMPRESSED_SIGNED_R11_EAC;if(n===vs)return s.COMPRESSED_RG11_EAC;if(n===no)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===io||n===ro||n===so||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===io)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ro)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ao)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===co)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ho)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===po)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===go)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yo||n===vo||n===_o)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===yo)return a===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_o)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===So||n===bo||n===_s||n===Mo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===So)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_s)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ls(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends Zn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,x=null,S=typeof XRWebGLBinding<"u",m=new bc,f={},E=t.getContextAttributes(),C=null,_=null,b=[],M=[],A=new ze,v=null,T=null,L=new un;L.viewport=new at;let N=new un;N.viewport=new at;let z=[L,N],V=new Oa,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=b[X];return j===void 0&&(j=new Tr,b[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=b[X];return j===void 0&&(j=new Tr,b[X]=j),j.getGripSpace()},this.getHand=function(X){let j=b[X];return j===void 0&&(j=new Tr,b[X]=j),j.getHandSpace()};function J(X){let j=M.indexOf(X.inputSource);if(j===-1)return;let ge=b[j];ge!==void 0&&(ge.update(X.inputSource,X.frame,c||a),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function Z(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",re);for(let X=0;X<b.length;X++){let j=M[X];j!==null&&(M[X]=null,b[X].disconnect(j))}D=null,H=null,m.reset();for(let X in f)delete f[X];if(e.setRenderTarget(C),p=null,u=null,d=null,r=null,_=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(A.width,A.height,!1),T!==null){let X=T.camera;X.fov=T.fov,X.zoom=T.zoom,X.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",re),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(A),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ne=null,ve=null;E.depth&&(ve=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=E.stencil?Ni:Yn,Ne=E.stencil?Ir:On);let We={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(We),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Vt(u.textureWidth,u.textureHeight,{format:pn,type:Sn,depthTexture:new Ci(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ge={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Vt(p.framebufferWidth,p.framebufferHeight,{format:pn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),De.setContext(r),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(X){for(let j=0;j<X.removed.length;j++){let ge=X.removed[j],Ne=M.indexOf(ge);Ne>=0&&(M[Ne]=null,b[Ne].disconnect(ge))}for(let j=0;j<X.added.length;j++){let ge=X.added[j],Ne=M.indexOf(ge);if(Ne===-1){for(let We=0;We<b.length;We++)if(We>=M.length){M.push(ge),Ne=We;break}else if(M[We]===null){M[We]=ge,Ne=We;break}if(Ne===-1)break}let ve=b[Ne];ve&&ve.connect(ge)}}let q=new O,ee=new O;function ne(X,j,ge){q.setFromMatrixPosition(j.matrixWorld),ee.setFromMatrixPosition(ge.matrixWorld);let Ne=q.distanceTo(ee),ve=j.projectionMatrix.elements,We=ge.projectionMatrix.elements,Dt=ve[14]/(ve[10]-1),Xe=ve[14]/(ve[10]+1),et=(ve[9]+1)/ve[5],dt=(ve[9]-1)/ve[5],Je=(ve[8]-1)/ve[0],_t=(We[8]+1)/We[0],Xt=Dt*Je,ln=Dt*_t,At=Ne/(-Je+_t),Ft=At*-Je;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ft),X.translateZ(At),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ve[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let I=Dt+At,Kt=Xe+At,ft=Xt-Ft,w=ln+(Ne-Ft),g=et*Xe/Kt*I,F=dt*Xe/Kt*I;X.projectionMatrix.makePerspective(ft,w,g,F,I,Kt),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Ie(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let j=X.near,ge=X.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),V.near=N.near=L.near=j,V.far=N.far=L.far=ge,(D!==V.near||H!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,H=V.far),V.layers.mask=X.layers.mask|6,L.layers.mask=V.layers.mask&-5,N.layers.mask=V.layers.mask&-3;let Ne=X.parent,ve=V.cameras;Ie(V,Ne);for(let We=0;We<ve.length;We++)Ie(ve[We],Ne);ve.length===2?ne(V,L,N):V.projectionMatrix.copy(L.projectionMatrix),T===null&&X.isPerspectiveCamera&&(T={camera:X,fov:X.fov,zoom:X.zoom}),Ce(X,V,Ne)};function Ce(X,j,ge){ge===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=pa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(X){return f[X]};let ut=null;function $e(X,j){if(h=j.getViewerPose(c||a),x=j,h!==null){let ge=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ne=!1;ge.length!==V.cameras.length&&(V.cameras.length=0,Ne=!0);for(let Xe=0;Xe<ge.length;Xe++){let et=ge[Xe],dt=null;if(p!==null)dt=p.getViewport(et);else{let _t=d.getViewSubImage(u,et);dt=_t.viewport,Xe===0&&(e.setRenderTargetTextures(_,_t.colorTexture,_t.depthStencilTexture),e.setRenderTarget(_))}let Je=z[Xe];Je===void 0&&(Je=new un,Je.layers.enable(Xe),Je.viewport=new at,z[Xe]=Je),Je.matrix.fromArray(et.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(et.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(dt.x,dt.y,dt.width,dt.height),Xe===0&&(V.matrix.copy(Je.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ne===!0&&V.cameras.push(Je)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let Xe=d.getDepthInformation(ge[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,r.renderState)}if(ve&&ve.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let Xe=0;Xe<ge.length;Xe++){let et=ge[Xe].camera;if(et){let dt=f[et];dt||(dt=new ls,f[et]=dt);let Je=d.getCameraImage(et);dt.sourceTexture=Je}}}}for(let ge=0;ge<b.length;ge++){let Ne=M[ge],ve=b[ge];Ne!==null&&ve!==void 0&&ve.update(Ne,j,c||a)}ut&&ut(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),x=null}let De=new Bu;De.setAnimationLoop($e),this.setAnimationLoop=function(X){ut=X},this.dispose=function(){}}},gx=new Lt,Wu=new Ve;Wu.set(-1,0,0,0,1,0,0,0,1);function xx(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,sc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,E,C,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(m,f):f.isMeshLambertMaterial?(s(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),x(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),S(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,E,C):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===an&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===an&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let E=e.get(f),C=E.envMap,_=E.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(_)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wu),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,C){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=C*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===an&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function S(m,f){let E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function yx(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let M=b.program;n.uniformBlockBinding(_,M)}function c(_,b){let M=r[_.id];M===void 0&&(m(_),M=h(_),r[_.id]=M,_.addEventListener("dispose",E));let A=b.program;n.updateUBOMapping(_,A);let v=e.render.frame;s[_.id]!==v&&(u(_),s[_.id]=v)}function h(_){let b=d();_.__bindingPointIndex=b;let M=i.createBuffer(),A=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Be("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let b=r[_.id],M=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,T=M.length;v<T;v++){let L=M[v];if(Array.isArray(L))for(let N=0,z=L.length;N<z;N++)p(L[N],v,N,A);else p(L,v,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,b,M,A){if(S(_,b,M,A)===!0){let v=_.__offset,T=_.value;if(Array.isArray(T)){let L=0;for(let N=0;N<T.length;N++){let z=T[N],V=f(z);x(z,_.__data,L),typeof z!="number"&&typeof z!="boolean"&&!z.isMatrix3&&!ArrayBuffer.isView(z)&&(L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(T,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}function x(_,b,M){typeof _=="number"||typeof _=="boolean"?b[0]=_:_.isMatrix3?(b[0]=_.elements[0],b[1]=_.elements[1],b[2]=_.elements[2],b[3]=0,b[4]=_.elements[3],b[5]=_.elements[4],b[6]=_.elements[5],b[7]=0,b[8]=_.elements[6],b[9]=_.elements[7],b[10]=_.elements[8],b[11]=0):ArrayBuffer.isView(_)?b.set(new _.constructor(_.buffer,_.byteOffset,b.length)):_.toArray(b,M)}function S(_,b,M,A){let v=_.value,T=b+"_"+M;if(A[T]===void 0)return typeof v=="number"||typeof v=="boolean"?A[T]=v:ArrayBuffer.isView(v)?A[T]=v.slice():A[T]=v.clone(),!0;{let L=A[T];if(typeof v=="number"||typeof v=="boolean"){if(L!==v)return A[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(L.equals(v)===!1)return L.copy(v),!0}}return!1}function m(_){let b=_.uniforms,M=0,A=16;for(let T=0,L=b.length;T<L;T++){let N=Array.isArray(b[T])?b[T]:[b[T]];for(let z=0,V=N.length;z<V;z++){let D=N[z],H=Array.isArray(D.value)?D.value:[D.value];for(let J=0,Z=H.length;J<Z;J++){let re=H[J],q=f(re),ee=M%A,ne=ee%q.boundary,Ie=ee+ne;M+=ne,Ie!==0&&A-Ie<q.storage&&(M+=A-Ie),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=q.storage}}}let v=M%A;return v>0&&(M+=A-v),_.__size=M,_.__cache={},this}function f(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",_),b}function E(_){let b=_.target;b.removeEventListener("dispose",E);let M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function C(){for(let _ in r)i.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:l,update:c,dispose:C}}var vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function _x(){return jn===null&&(jn=new ya(vx,16,16,Ui,bn),jn.name="DFG_LUT",jn.minFilter=Et,jn.magFilter=Et,jn.wrapS=qn,jn.wrapT=qn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var Po=class{constructor(e={}){let{canvas:t=cu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Sn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let S=p,m=new Set([qa,Xa,Wa]),f=new Set([Sn,On,Pr,Ir,Va,Ga]),E=new Uint32Array(4),C=new Int32Array(4),_=new O,b=null,M=null,A=[],v=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,N=!1,z=null,V=null,D=null,H=null;this._outputColorSpace=sn;let J=0,Z=0,re=null,q=-1,ee=null,ne=new at,Ie=new at,Ce=null,ut=new te(0),$e=0,De=t.width,X=t.height,j=1,ge=null,Ne=null,ve=new at(0,0,De,X),We=new at(0,0,De,X),Dt=!1,Xe=new as,et=!1,dt=!1,Je=new Lt,_t=new O,Xt=new at,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Ft(){return re===null?j:1}let I=n;function Kt(y,R){return t.getContext(y,R)}let ft,w,g,F,G,Y,oe,ce,K,Q,he,Re,pe,ue,Pe,Ue,Ge,P,de,$,fe,_e,ie;try{let y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",St,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Rn,!1),I===null){let R="webgl2";if(I=Kt(R,y),I===null)throw Kt(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(y){throw t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Rn,!1),Be("WebGLRenderer: "+y.message),y}function Le(){ft=new Cg(I),ft.init(),fe=new fx(I,ft),w=new xg(I,ft,e,fe),g=new ux(I,ft),w.reversedDepthBuffer&&u&&g.buffers.depth.setReversed(!0),V=I.createFramebuffer(),D=I.createFramebuffer(),H=I.createFramebuffer(),F=new Pg(I),G=new $0,Y=new dx(I,ft,g,G,w,fe,F),oe=new Tg(L),ce=new Lf(I),_e=new mg(I,ce),K=new Ag(I,ce,F,_e),Q=new Lg(I,K,ce,_e,F),P=new Ig(I,w,Y),Pe=new yg(G),he=new J0(L,oe,ft,w,_e,Pe),Re=new xx(L,G),pe=new Q0,ue=new sx(ft),Ge=new pg(L,oe,g,Q,x,l),Ue=new hx(L,Q,w),ie=new yx(I,F,w,g),de=new gg(I,ft,F),$=new Rg(I,ft,F),F.programs=he.programs,L.capabilities=w,L.extensions=ft,L.properties=G,L.renderLists=pe,L.shadowMap=Ue,L.state=g,L.info=F}S!==Sn&&(T=new Ng(S,t.width,t.height,o,r,s));let Te=new Mc(L,I);this.xr=Te,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let y=ft.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ft.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(y){y!==void 0&&(j=y,this.setSize(De,X,!1))},this.getSize=function(y){return y.set(De,X)},this.setSize=function(y,R,W=!0){if(Te.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}De=y,X=R,t.width=Math.floor(y*j),t.height=Math.floor(R*j),W===!0&&(t.style.width=y+"px",t.style.height=R+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,y,R)},this.getDrawingBufferSize=function(y){return y.set(De*j,X*j).floor()},this.setDrawingBufferSize=function(y,R,W){De=y,X=R,j=W,t.width=Math.floor(y*W),t.height=Math.floor(R*W),this.setViewport(0,0,y,R)},this.setEffects=function(y){if(S===Sn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let R=0;R<y.length;R++)if(y[R].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ne)},this.getViewport=function(y){return y.copy(ve)},this.setViewport=function(y,R,W,B){y.isVector4?ve.set(y.x,y.y,y.z,y.w):ve.set(y,R,W,B),g.viewport(ne.copy(ve).multiplyScalar(j).round())},this.getScissor=function(y){return y.copy(We)},this.setScissor=function(y,R,W,B){y.isVector4?We.set(y.x,y.y,y.z,y.w):We.set(y,R,W,B),g.scissor(Ie.copy(We).multiplyScalar(j).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(y){g.setScissorTest(Dt=y)},this.setOpaqueSort=function(y){ge=y},this.setTransparentSort=function(y){Ne=y},this.getClearColor=function(y){return y.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(y=!0,R=!0,W=!0){let B=0;if(y){let k=!1;if(re!==null){let ye=re.texture.format;k=m.has(ye)}if(k){let ye=re.texture.type,be=f.has(ye),xe=Ge.getClearColor(),Me=Ge.getClearAlpha(),Ae=xe.r,qe=xe.g,je=xe.b;be?(E[0]=Ae,E[1]=qe,E[2]=je,E[3]=Me,I.clearBufferuiv(I.COLOR,0,E)):(C[0]=Ae,C[1]=qe,C[2]=je,C[3]=Me,I.clearBufferiv(I.COLOR,0,C))}else B|=I.COLOR_BUFFER_BIT}R&&(B|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&I.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),z=y},this.dispose=function(){t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Rn,!1),Ge.dispose(),pe.dispose(),ue.dispose(),G.dispose(),oe.dispose(),Q.dispose(),_e.dispose(),ie.dispose(),he.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Oc),Te.removeEventListener("sessionend",Bc),Oi.stop()};function St(y){y.preventDefault(),rc("WebGLRenderer: Context Lost."),N=!0}function ot(){rc("WebGLRenderer: Context Restored."),N=!1;let y=F.autoReset,R=Ue.enabled,W=Ue.autoUpdate,B=Ue.needsUpdate,k=Ue.type;Le(),F.autoReset=y,Ue.enabled=R,Ue.autoUpdate=W,Ue.needsUpdate=B,Ue.type=k}function Rn(y){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Hn(y){let R=y.target;R.removeEventListener("dispose",Hn),ld(R)}function ld(y){cd(y),G.remove(y)}function cd(y){let R=G.get(y).programs;R!==void 0&&(R.forEach(function(W){he.releaseProgram(W)}),y.isShaderMaterial&&he.releaseShaderCache(y))}this.renderBufferDirect=function(y,R,W,B,k,ye){R===null&&(R=ln);let be=k.isMesh&&k.matrixWorld.determinantAffine()<0,xe=dd(y,R,W,B,k);g.setMaterial(B,be);let Me=W.index,Ae=1;if(B.wireframe===!0){if(Me=K.getWireframeAttribute(W),Me===void 0)return;Ae=2}let qe=W.drawRange,je=W.attributes.position,we=qe.start*Ae,lt=(qe.start+qe.count)*Ae;ye!==null&&(we=Math.max(we,ye.start*Ae),lt=Math.min(lt,(ye.start+ye.count)*Ae)),Me!==null?(we=Math.max(we,0),lt=Math.min(lt,Me.count)):je!=null&&(we=Math.max(we,0),lt=Math.min(lt,je.count));let Ot=lt-we;if(Ot<0||Ot===1/0)return;_e.setup(k,B,xe,W,Me);let Mt,yt=de;if(Me!==null&&(Mt=ce.get(Me),yt=$,yt.setIndex(Mt)),k.isMesh)B.wireframe===!0?(g.setLineWidth(B.wireframeLinewidth*Ft()),yt.setMode(I.LINES)):yt.setMode(I.TRIANGLES);else if(k.isLine){let Jt=B.linewidth;Jt===void 0&&(Jt=1),g.setLineWidth(Jt*Ft()),k.isLineSegments?yt.setMode(I.LINES):k.isLineLoop?yt.setMode(I.LINE_LOOP):yt.setMode(I.LINE_STRIP)}else k.isPoints?yt.setMode(I.POINTS):k.isSprite&&yt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))yt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Jt=k._multiDrawStarts,Se=k._multiDrawCounts,tn=k._multiDrawCount,rt=Me?ce.get(Me).bytesPerElement:1,Mn=G.get(B).currentProgram.getUniforms();for(let zn=0;zn<tn;zn++)Mn.setValue(I,"_gl_DrawID",zn),yt.render(Jt[zn]/rt,Se[zn])}else if(k.isInstancedMesh)yt.renderInstances(we,Ot,k.count);else if(W.isInstancedBufferGeometry){let Jt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Se=Math.min(W.instanceCount,Jt);yt.renderInstances(we,Ot,Se)}else yt.render(we,Ot)};function Fc(y,R,W,B){z!==null&&y.isNodeMaterial&&z.setObject(B,y),et===!0&&Pe.setState(y,W,!1),y.transparent===!0&&y.side===pt&&y.forceSinglePass===!1?(y.side=an,y.needsUpdate=!0,Ds(y,R,B),y.side=Ii,y.needsUpdate=!0,Ds(y,R,B),y.side=pt):Ds(y,R,B)}this.compile=function(y,R,W=null){W===null&&(W=y),z!==null&&z.renderStart(y,R,W),M=ue.get(W),M.init(R),v.push(M),W.traverseVisible(function(k){k.isLight&&k.layers.test(R.layers)&&(M.pushLight(k),k.castShadow&&M.pushShadow(k))}),y!==W&&y.traverseVisible(function(k){k.isLight&&k.layers.test(R.layers)&&(M.pushLight(k),k.castShadow&&M.pushShadow(k))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),dt=this.localClippingEnabled,et=Pe.init(this.clippingPlanes,dt),et===!0&&Pe.setGlobalState(this.clippingPlanes,R),z!==null&&Ue.render(M.state.shadowsArray,W,R);let B=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ye=k.material;if(ye)if(Array.isArray(ye))for(let be=0;be<ye.length;be++){let xe=ye[be];Fc(xe,W,R,k),B.add(xe)}else Fc(ye,W,R,k),B.add(ye)}),M=v.pop(),z!==null&&z.renderEnd(),B},this.compileAsync=function(y,R,W=null){let B=this.compile(y,R,W);return new Promise(k=>{function ye(){if(B.forEach(function(be){let Me=G.get(be).currentProgram;(Me===void 0||Me.isReady())&&B.delete(be)}),B.size===0){k(y);return}setTimeout(ye,10)}ft.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let $o=null;function hd(y){$o&&$o(y)}function Oc(){Oi.stop()}function Bc(){Oi.start()}let Oi=new Bu;Oi.setAnimationLoop(hd),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(y){$o=y,Te.setAnimationLoop(y),y===null?Oi.stop():Oi.start()},Te.addEventListener("sessionstart",Oc),Te.addEventListener("sessionend",Bc),this.render=function(y,R){if(R!==void 0&&R.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(y,R);let W=Te.enabled===!0&&Te.isPresenting===!0,B=T!==null&&(re===null||W)&&T.begin(L,re);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(R),R=Te.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,R,re),M=ue.get(y,v.length),M.init(R),M.state.textureUnits=Y.getTextureUnits(),v.push(M),Je.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),Xe.setFromProjectionMatrix(Je,Nn,R.reversedDepth),dt=this.localClippingEnabled,et=Pe.init(this.clippingPlanes,dt),b=pe.get(y,A.length),b.init(),A.push(b),Te.enabled===!0&&Te.isPresenting===!0){let be=L.xr.getDepthSensingMesh();be!==null&&jo(be,R,-1/0,L.sortObjects)}jo(y,R,0,L.sortObjects),b.finish(),z!==null&&z.updateLights(M.state.lightsArray),L.sortObjects===!0&&b.sort(ge,Ne),At=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,At&&Ge.addToRenderList(b,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),et===!0&&Pe.beginShadows();let k=M.state.shadowsArray;if(Ue.render(k,y,R),et===!0&&Pe.endShadows(),(B&&T.hasRenderPass())===!1){let be=b.opaque,xe=b.transmissive;if(M.setupLights(),R.isArrayCamera){let Me=R.cameras;if(xe.length>0)for(let Ae=0,qe=Me.length;Ae<qe;Ae++){let je=Me[Ae];Hc(be,xe,y,je)}At&&Ge.render(y);for(let Ae=0,qe=Me.length;Ae<qe;Ae++){let je=Me[Ae];kc(b,y,je,je.viewport)}}else xe.length>0&&Hc(be,xe,y,R),At&&Ge.render(y),kc(b,y,R)}re!==null&&Z===0&&(Y.updateMultisampleRenderTarget(re),Y.updateRenderTargetMipmap(re)),B&&T.end(L),y.isScene===!0&&y.onAfterRender(L,y,R),_e.resetDefaultState(),q=-1,ee=null,v.pop(),v.length>0?(M=v[v.length-1],Y.setTextureUnits(M.state.textureUnits),et===!0&&Pe.setGlobalState(L.clippingPlanes,M.state.camera)):M=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,z!==null&&z.renderEnd()};function jo(y,R,W,B){if(y.visible===!1)return;if(y.layers.test(R.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(R);else if(y.isLightProbeGrid)M.pushLightProbeGrid(y);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(Xe)){B&&Xt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Je);let be=Q.update(y),xe=y.material;xe.visible&&b.push(y,be,xe,W,Xt.z,null,R)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(Xe))){let be=Q.update(y),xe=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Xt.copy(y.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Xt.copy(be.boundingSphere.center)),Xt.applyMatrix4(y.matrixWorld).applyMatrix4(Je)),Array.isArray(xe)){let Me=be.groups;for(let Ae=0,qe=Me.length;Ae<qe;Ae++){let je=Me[Ae],we=xe[je.materialIndex];we&&we.visible&&b.push(y,be,we,W,Xt.z,je,R)}}else xe.visible&&b.push(y,be,xe,W,Xt.z,null,R)}}let ye=y.children;for(let be=0,xe=ye.length;be<xe;be++)jo(ye[be],R,W,B)}function kc(y,R,W,B){let{opaque:k,transmissive:ye,transparent:be}=y;M.setupLightsView(W),et===!0&&Pe.setGlobalState(L.clippingPlanes,W),B&&g.viewport(ne.copy(B)),k.length>0&&Ls(k,R,W),ye.length>0&&Ls(ye,R,W),be.length>0&&Ls(be,R,W),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function Hc(y,R,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[B.id]===void 0){let we=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[B.id]=new Vt(1,1,{generateMipmaps:!0,type:we?bn:Sn,minFilter:Di,samples:Math.max(4,w.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let ye=M.state.transmissionRenderTarget[B.id],be=B.viewport||ne;ye.setSize(be.z*L.transmissionResolutionScale,be.w*L.transmissionResolutionScale);let xe=L.getRenderTarget(),Me=L.getActiveCubeFace(),Ae=L.getActiveMipmapLevel();L.setRenderTarget(ye),L.getClearColor(ut),$e=L.getClearAlpha(),$e<1&&L.setClearColor(16777215,.5),L.clear(),At&&Ge.render(W);let qe=L.toneMapping;L.toneMapping=Fn;let je=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),M.setupLightsView(B),et===!0&&Pe.setGlobalState(L.clippingPlanes,B),Ls(y,W,B),Y.updateMultisampleRenderTarget(ye),Y.updateRenderTargetMipmap(ye),ft.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let lt=0,Ot=R.length;lt<Ot;lt++){let Mt=R[lt],{object:yt,geometry:Jt,material:Se,group:tn}=Mt;if(Se.side===pt&&yt.layers.test(B.layers)){let rt=Se.side;Se.side=an,Se.needsUpdate=!0,zc(yt,W,B,Jt,Se,tn),Se.side=rt,Se.needsUpdate=!0,we=!0}}we===!0&&(Y.updateMultisampleRenderTarget(ye),Y.updateRenderTargetMipmap(ye))}L.setRenderTarget(xe,Me,Ae),L.setClearColor(ut,$e),je!==void 0&&(B.viewport=je),L.toneMapping=qe}function Ls(y,R,W){let B=R.isScene===!0?R.overrideMaterial:null;for(let k=0,ye=y.length;k<ye;k++){let be=y[k],{object:xe,geometry:Me,group:Ae}=be,qe=be.material;qe.allowOverride===!0&&B!==null&&(qe=B),xe.layers.test(W.layers)&&zc(xe,R,W,Me,qe,Ae)}}function zc(y,R,W,B,k,ye){z!==null&&k.isNodeMaterial&&z.setObject(y,k),y.onBeforeRender(L,R,W,B,k,ye),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(L,R,W,B,y,ye),k.transparent===!0&&k.side===pt&&k.forceSinglePass===!1?(k.side=an,k.needsUpdate=!0,L.renderBufferDirect(W,R,B,k,y,ye),k.side=Ii,k.needsUpdate=!0,L.renderBufferDirect(W,R,B,k,y,ye),k.side=pt):L.renderBufferDirect(W,R,B,k,y,ye),y.onAfterRender(L,R,W,B,k,ye)}function Ds(y,R,W){R.isScene!==!0&&(R=ln);let B=G.get(y),k=M.state.lights,ye=M.state.shadowsArray,be=k.state.version,xe=he.getParameters(y,k.state,ye,R,W,M.state.lightProbeGridArray),Me=he.getProgramCacheKey(xe),Ae=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,B.fog=R.fog;let qe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=oe.get(y.envMap||B.environment,qe),B.envMapRotation=B.environment!==null&&y.envMap===null?R.environmentRotation:y.envMapRotation,Ae===void 0&&(y.addEventListener("dispose",Hn),Ae=new Map,B.programs=Ae);let je=Ae.get(Me);if(je!==void 0){if(B.currentProgram===je&&B.lightsStateVersion===be)return Gc(y,xe),je}else xe.uniforms=he.getUniforms(y),z!==null&&y.isNodeMaterial&&z.build(y,W,xe),y.onBeforeCompile(xe,L),je=he.acquireProgram(xe,Me),Ae.set(Me,je),B.uniforms=xe.uniforms;let we=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(we.clippingPlanes=Pe.uniform),Gc(y,xe),B.needsLights=pd(y),B.lightsStateVersion=be,B.needsLights&&(we.ambientLightColor.value=k.state.ambient,we.lightProbe.value=k.state.probe,we.sunLights.value=k.state.sun,we.sunLightShadows.value=k.state.sunShadow,we.directionalLights.value=k.state.directional,we.directionalLightShadows.value=k.state.directionalShadow,we.spotLights.value=k.state.spot,we.spotLightShadows.value=k.state.spotShadow,we.rectAreaLights.value=k.state.rectArea,we.ltc_1.value=k.state.rectAreaLTC1,we.ltc_2.value=k.state.rectAreaLTC2,we.pointLights.value=k.state.point,we.pointLightShadows.value=k.state.pointShadow,we.hemisphereLights.value=k.state.hemi,we.sunShadowMatrix.value=k.state.sunShadowMatrix,we.sunShadowCascade.value=k.state.sunShadowCascade,we.directionalShadowMatrix.value=k.state.directionalShadowMatrix,we.spotLightMatrix.value=k.state.spotLightMatrix,we.spotLightMap.value=k.state.spotLightMap,we.pointShadowMatrix.value=k.state.pointShadowMatrix),B.lightProbeGrid=M.state.lightProbeGridArray.length>0,B.currentProgram=je,B.uniformsList=null,je}function Vc(y){if(y.uniformsList===null){let R=y.currentProgram.getUniforms();y.uniformsList=Nr.seqWithValue(R.seq,y.uniforms)}return y.uniformsList}function Gc(y,R){let W=G.get(y);W.outputColorSpace=R.outputColorSpace,W.batching=R.batching,W.batchingColor=R.batchingColor,W.instancing=R.instancing,W.instancingColor=R.instancingColor,W.instancingMorph=R.instancingMorph,W.skinning=R.skinning,W.morphTargets=R.morphTargets,W.morphNormals=R.morphNormals,W.morphColors=R.morphColors,W.morphTargetsCount=R.morphTargetsCount,W.numClippingPlanes=R.numClippingPlanes,W.numIntersection=R.numClipIntersection,W.vertexAlphas=R.vertexAlphas,W.vertexTangents=R.vertexTangents,W.toneMapping=R.toneMapping}function ud(y,R){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;_.setFromMatrixPosition(R.matrixWorld);for(let W=0,B=y.length;W<B;W++){let k=y[W];if(k.texture!==null&&k.boundingBox.containsPoint(_))return k}return null}function dd(y,R,W,B,k){R.isScene!==!0&&(R=ln),Y.resetTextureUnits();let ye=R.fog,be=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?R.environment:null,xe=re===null?L.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Qe.workingColorSpace,Me=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ae=oe.get(B.envMap||be,Me),qe=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,je=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),we=!!W.morphAttributes.position,lt=!!W.morphAttributes.normal,Ot=!!W.morphAttributes.color,Mt=Fn;B.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Mt=L.toneMapping);let yt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Jt=yt!==void 0?yt.length:0,Se=G.get(B),tn=M.state.lights;if(et===!0&&(dt===!0||y!==ee)){let bt=y===ee&&B.id===q;Pe.setState(B,y,bt)}let rt=!1;B.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==tn.state.version||Se.outputColorSpace!==xe||k.isBatchedMesh&&Se.batching===!1||!k.isBatchedMesh&&Se.batching===!0||k.isBatchedMesh&&Se.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Se.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Se.instancing===!1||!k.isInstancedMesh&&Se.instancing===!0||k.isSkinnedMesh&&Se.skinning===!1||!k.isSkinnedMesh&&Se.skinning===!0||k.isInstancedMesh&&Se.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Se.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Se.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Se.instancingMorph===!1&&k.morphTexture!==null||Se.envMap!==Ae||B.fog===!0&&Se.fog!==ye||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Pe.numPlanes||Se.numIntersection!==Pe.numIntersection)||Se.vertexAlphas!==qe||Se.vertexTangents!==je||Se.morphTargets!==we||Se.morphNormals!==lt||Se.morphColors!==Ot||Se.toneMapping!==Mt||Se.morphTargetsCount!==Jt||!!Se.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(rt=!0):(rt=!0,Se.__version=B.version);let Mn=Se.currentProgram;rt===!0&&(Mn=Ds(B,R,k),z&&B.isNodeMaterial&&z.onUpdateProgram(B,Mn,Se));let zn=!1,pi=!1,ir=!1,mt=Mn.getUniforms(),Nt=Se.uniforms;if(g.useProgram(Mn.program)&&(zn=!0,pi=!0,ir=!0),B.id!==q&&(q=B.id,pi=!0),Se.needsLights){let bt=ud(M.state.lightProbeGridArray,k);Se.lightProbeGrid!==bt&&(Se.lightProbeGrid=bt,pi=!0)}if(zn||ee!==y){g.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),mt.setValue(I,"projectionMatrix",y.projectionMatrix),mt.setValue(I,"viewMatrix",y.matrixWorldInverse);let gi=mt.map.cameraPosition;gi!==void 0&&gi.setValue(I,_t.setFromMatrixPosition(y.matrixWorld)),w.logarithmicDepthBuffer&&mt.setValue(I,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&mt.setValue(I,"isOrthographic",y.isOrthographicCamera===!0),ee!==y&&(ee=y,pi=!0,ir=!0)}if(Se.needsLights&&(tn.state.sunShadowMap.length>0&&mt.setValue(I,"sunShadowMap",tn.state.sunShadowMap,Y),tn.state.directionalShadowMap.length>0&&mt.setValue(I,"directionalShadowMap",tn.state.directionalShadowMap,Y),tn.state.spotShadowMap.length>0&&mt.setValue(I,"spotShadowMap",tn.state.spotShadowMap,Y),tn.state.pointShadowMap.length>0&&mt.setValue(I,"pointShadowMap",tn.state.pointShadowMap,Y)),k.isSkinnedMesh){mt.setOptional(I,k,"bindMatrix"),mt.setOptional(I,k,"bindMatrixInverse");let bt=k.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),mt.setValue(I,"boneTexture",bt.boneTexture,Y))}k.isBatchedMesh&&(mt.setOptional(I,k,"batchingTexture"),mt.setValue(I,"batchingTexture",k._matricesTexture,Y),mt.setOptional(I,k,"batchingIdTexture"),mt.setValue(I,"batchingIdTexture",k._indirectTexture,Y),mt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&mt.setValue(I,"batchingColorTexture",k._colorsTexture,Y));let mi=W.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&P.update(k,W,Mn),(pi||Se.receiveShadow!==k.receiveShadow)&&(Se.receiveShadow=k.receiveShadow,mt.setValue(I,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&R.environment!==null&&(Nt.envMapIntensity.value=R.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=_x()),pi){if(mt.setValue(I,"toneMappingExposure",L.toneMappingExposure),Se.needsLights&&fd(Nt,ir),ye&&B.fog===!0&&Re.refreshFogUniforms(Nt,ye),Re.refreshMaterialUniforms(Nt,B,j,X,M.state.transmissionRenderTarget[y.id]),Se.needsLights&&Se.lightProbeGrid){let bt=Se.lightProbeGrid;Nt.probesSH.value=bt.texture,Nt.probesMin.value.copy(bt.boundingBox.min),Nt.probesMax.value.copy(bt.boundingBox.max),Nt.probesResolution.value.copy(bt.resolution)}Nr.upload(I,Vc(Se),Nt,Y)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Nr.upload(I,Vc(Se),Nt,Y),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&mt.setValue(I,"center",k.center),mt.setValue(I,"modelViewMatrix",k.modelViewMatrix),mt.setValue(I,"normalMatrix",k.normalMatrix),mt.setValue(I,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){let bt=B.uniformsGroups;for(let gi=0,rr=bt.length;gi<rr;gi++){let Xc=bt[gi];ie.update(Xc,Mn),ie.bind(Xc,Mn)}}return Mn}function fd(y,R){y.ambientLightColor.needsUpdate=R,y.lightProbe.needsUpdate=R,y.sunLights.needsUpdate=R,y.sunLightShadows.needsUpdate=R,y.directionalLights.needsUpdate=R,y.directionalLightShadows.needsUpdate=R,y.pointLights.needsUpdate=R,y.pointLightShadows.needsUpdate=R,y.spotLights.needsUpdate=R,y.spotLightShadows.needsUpdate=R,y.rectAreaLights.needsUpdate=R,y.hemisphereLights.needsUpdate=R}function pd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(y,R,W){let B=G.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),G.get(y.texture).__webglTexture=R,G.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,R){let W=G.get(y);W.__webglFramebuffer=R,W.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(y,R=0,W=0){re=y,J=R,Z=W;let B=null,k=!1,ye=!1;if(y){let xe=G.get(y);if(xe.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(I.FRAMEBUFFER,xe.__webglFramebuffer),ne.copy(y.viewport),Ie.copy(y.scissor),Ce=y.scissorTest,g.viewport(ne),g.scissor(Ie),g.setScissorTest(Ce),q=-1;return}else if(xe.__webglFramebuffer===void 0)Y.setupRenderTarget(y);else if(xe.__hasExternalTextures)Y.rebindTextures(y,G.get(y.texture).__webglTexture,G.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let qe=y.depthTexture;if(xe.__boundDepthTexture!==qe){if(qe!==null&&G.has(qe)&&(y.width!==qe.image.width||y.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(y)}}let Me=y.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ye=!0);let Ae=G.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ae[R])?B=Ae[R][W]:B=Ae[R],k=!0):y.samples>0&&Y.useMultisampledRTT(y)===!1?B=G.get(y).__webglMultisampledFramebuffer:Array.isArray(Ae)?B=Ae[W]:B=Ae,ne.copy(y.viewport),Ie.copy(y.scissor),Ce=y.scissorTest}else ne.copy(ve).multiplyScalar(j).floor(),Ie.copy(We).multiplyScalar(j).floor(),Ce=Dt;if(W!==0&&(B=V),g.bindFramebuffer(I.FRAMEBUFFER,B)&&g.drawBuffers(y,B),g.viewport(ne),g.scissor(Ie),g.setScissorTest(Ce),k){let xe=G.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+R,xe.__webglTexture,W)}else if(ye){let xe=R;for(let Me=0;Me<y.textures.length;Me++){let Ae=G.get(y.textures[Me]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Me,Ae.__webglTexture,W,xe)}}else if(y!==null&&W!==0){let xe=G.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xe.__webglTexture,W)}q=-1};function Wc(y){let R=G.get(y);return(R.__readFormat!==y.format||R.__readType!==y.type)&&(R.__readFormat=y.format,R.__readType=y.type,R.__formatReadable=w.textureFormatReadable(y.format),R.__typeReadable=w.textureTypeReadable(y.type)),R}this.readRenderTargetPixels=function(y,R,W,B,k,ye,be,xe=0){if(!(y&&y.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=G.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&be!==void 0&&(Me=Me[be]),Me){g.bindFramebuffer(I.FRAMEBUFFER,Me);try{let Ae=y.textures[xe],qe=Ae.format,je=Ae.type;y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xe);let we=Wc(Ae);if(we.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=y.width-B&&W>=0&&W<=y.height-k&&I.readPixels(R,W,B,k,fe.convert(qe),fe.convert(je),ye)}finally{let Ae=re!==null?G.get(re).__webglFramebuffer:null;g.bindFramebuffer(I.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(y,R,W,B,k,ye,be,xe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=G.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&be!==void 0&&(Me=Me[be]),Me)if(R>=0&&R<=y.width-B&&W>=0&&W<=y.height-k){g.bindFramebuffer(I.FRAMEBUFFER,Me);let Ae=y.textures[xe],qe=Ae.format,je=Ae.type;y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xe);let we=Wc(Ae);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,lt),I.bufferData(I.PIXEL_PACK_BUFFER,ye.byteLength,I.STREAM_READ),I.readPixels(R,W,B,k,fe.convert(qe),fe.convert(je),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Ot=re!==null?G.get(re).__webglFramebuffer:null;g.bindFramebuffer(I.FRAMEBUFFER,Ot);let Mt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await uu(I,Mt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,lt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ye),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(lt),I.deleteSync(Mt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,R=null,W=0){let B=Math.pow(2,-W),k=Math.floor(y.image.width*B),ye=Math.floor(y.image.height*B),be=R!==null?R.x:0,xe=R!==null?R.y:0;Y.setTexture2D(y,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,be,xe,k,ye),g.unbindTexture()},this.copyTextureToTexture=function(y,R,W=null,B=null,k=0,ye=0){let be,xe,Me,Ae,qe,je,we,lt,Ot,Mt=y.isCompressedTexture?y.mipmaps[ye]:y.image;if(W!==null)be=W.max.x-W.min.x,xe=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,Ae=W.min.x,qe=W.min.y,je=W.isBox3?W.min.z:0;else{let Nt=Math.pow(2,-k);be=Math.floor(Mt.width*Nt),xe=Math.floor(Mt.height*Nt),y.isDataArrayTexture?Me=Mt.depth:y.isData3DTexture?Me=Math.floor(Mt.depth*Nt):Me=1,Ae=0,qe=0,je=0}B!==null?(we=B.x,lt=B.y,Ot=B.z):(we=0,lt=0,Ot=0);let yt=fe.convert(R.format),Jt=fe.convert(R.type),Se;R.isData3DTexture?(Y.setTexture3D(R,0),Se=I.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Y.setTexture2DArray(R,0),Se=I.TEXTURE_2D_ARRAY):(Y.setTexture2D(R,0),Se=I.TEXTURE_2D),g.activeTexture(I.TEXTURE0),g.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,R.flipY),g.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),g.pixelStorei(I.UNPACK_ALIGNMENT,R.unpackAlignment);let tn=g.getParameter(I.UNPACK_ROW_LENGTH),rt=g.getParameter(I.UNPACK_IMAGE_HEIGHT),Mn=g.getParameter(I.UNPACK_SKIP_PIXELS),zn=g.getParameter(I.UNPACK_SKIP_ROWS),pi=g.getParameter(I.UNPACK_SKIP_IMAGES);g.pixelStorei(I.UNPACK_ROW_LENGTH,Mt.width),g.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt.height),g.pixelStorei(I.UNPACK_SKIP_PIXELS,Ae),g.pixelStorei(I.UNPACK_SKIP_ROWS,qe),g.pixelStorei(I.UNPACK_SKIP_IMAGES,je);let ir=y.isDataArrayTexture||y.isData3DTexture,mt=R.isDataArrayTexture||R.isData3DTexture;if(y.isDepthTexture){let Nt=G.get(y),mi=G.get(R),bt=G.get(Nt.__renderTarget),gi=G.get(mi.__renderTarget);g.bindFramebuffer(I.READ_FRAMEBUFFER,bt.__webglFramebuffer),g.bindFramebuffer(I.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let rr=0;rr<Me;rr++)ir&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,G.get(y).__webglTexture,k,je+rr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,G.get(R).__webglTexture,ye,Ot+rr)),I.blitFramebuffer(Ae,qe,be,xe,we,lt,be,xe,I.DEPTH_BUFFER_BIT,I.NEAREST);g.bindFramebuffer(I.READ_FRAMEBUFFER,null),g.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||G.has(y)){let Nt=G.get(y),mi=G.get(R);g.bindFramebuffer(I.READ_FRAMEBUFFER,D),g.bindFramebuffer(I.DRAW_FRAMEBUFFER,H);for(let bt=0;bt<Me;bt++)ir?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Nt.__webglTexture,k,je+bt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Nt.__webglTexture,k),mt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mi.__webglTexture,ye,Ot+bt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mi.__webglTexture,ye),k!==0?I.blitFramebuffer(Ae,qe,be,xe,we,lt,be,xe,I.COLOR_BUFFER_BIT,I.NEAREST):mt?I.copyTexSubImage3D(Se,ye,we,lt,Ot+bt,Ae,qe,be,xe):I.copyTexSubImage2D(Se,ye,we,lt,Ae,qe,be,xe);g.bindFramebuffer(I.READ_FRAMEBUFFER,null),g.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else mt?y.isDataTexture||y.isData3DTexture?I.texSubImage3D(Se,ye,we,lt,Ot,be,xe,Me,yt,Jt,Mt.data):R.isCompressedArrayTexture?I.compressedTexSubImage3D(Se,ye,we,lt,Ot,be,xe,Me,yt,Mt.data):I.texSubImage3D(Se,ye,we,lt,Ot,be,xe,Me,yt,Jt,Mt):y.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ye,we,lt,be,xe,yt,Jt,Mt.data):y.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ye,we,lt,Mt.width,Mt.height,yt,Mt.data):I.texSubImage2D(I.TEXTURE_2D,ye,we,lt,be,xe,yt,Jt,Mt);g.pixelStorei(I.UNPACK_ROW_LENGTH,tn),g.pixelStorei(I.UNPACK_IMAGE_HEIGHT,rt),g.pixelStorei(I.UNPACK_SKIP_PIXELS,Mn),g.pixelStorei(I.UNPACK_SKIP_ROWS,zn),g.pixelStorei(I.UNPACK_SKIP_IMAGES,pi),ye===0&&R.generateMipmaps&&I.generateMipmap(Se),g.unbindTexture()},this.initRenderTarget=function(y){G.get(y).__webglFramebuffer===void 0&&Y.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Y.setTextureCube(y,0):y.isData3DTexture?Y.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Y.setTexture2DArray(y,0):Y.setTexture2D(y,0),g.unbindTexture()},this.resetState=function(){J=0,Z=0,re=null,g.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Do=new te(16777215),ei=class{constructor(e,t,n=!1){this.geometry=e;this.positions=new Float32Array(t),this.positionAttribute=new gt(this.positions,3),this.positionAttribute.setUsage(fi),this.geometry.setAttribute("position",this.positionAttribute),this.geometry.boundingSphere=new Un(new O(ke*.5,He*.5,0),Math.hypot(ke,He)),n&&(this.colors=new Float32Array(t),this.colorAttribute=new gt(this.colors,3),this.colorAttribute.setUsage(fi),this.geometry.setAttribute("color",this.colorAttribute))}geometry;positions;positionAttribute;colors;colorAttribute;cursor=0;reset(){this.cursor=0}point(e,t=Do){this.cursor+3>this.positions.length||(this.positions[this.cursor]=e.x,this.positions[this.cursor+1]=e.y,this.positions[this.cursor+2]=0,this.colors&&(this.colors[this.cursor]=t.r,this.colors[this.cursor+1]=t.g,this.colors[this.cursor+2]=t.b),this.cursor+=3)}triangle(e,t,n,r=Do){this.point(e,r),this.point(t,r),this.point(n,r)}line(e,t,n=Do){this.point(e,n),this.point(t,n)}circle(e,t,n=Do,r=8){for(let s=0;s<r;s+=1){let a=s/r*Math.PI*2,o=(s+1)/r*Math.PI*2;this.triangle(e,{x:e.x+Math.cos(a)*t,y:e.y+Math.sin(a)*t},{x:e.x+Math.cos(o)*t,y:e.y+Math.sin(o)*t},n)}}commit(){this.geometry.setDrawRange(0,this.cursor/3),this.positionAttribute.clearUpdateRanges(),this.positionAttribute.addUpdateRange(0,this.cursor),this.positionAttribute.needsUpdate=!0,this.colorAttribute&&(this.colorAttribute.clearUpdateRanges(),this.colorAttribute.addUpdateRange(0,this.cursor),this.colorAttribute.needsUpdate=!0)}};var wc=Ee.palettes.map(i=>({wing:new te(i.wing),wingLight:new te(i.wingLight),accent:new te(i.accent),body:new te(i.body)})),Ec=new te(Ee.shadow.color);function Sx(i){return Math.hypot(i.x,i.y)}function Tc(i,e){let t=Sx(i);return t>1e-4?{x:i.x/t,y:i.y/t}:e}var No=class{shadowGroup=new zt;group=new zt;shadowGeometry=new ht;shapeGeometry=new ht;lineGeometry=new ht;shadowBatch=new ei(this.shadowGeometry,4096);shapeBatch=new ei(this.shapeGeometry,8192,!0);lineBatch=new ei(this.lineGeometry,1024,!0);shadowMaterial=new Ut({color:Ee.shadow.color,opacity:Ee.shadow.opacity,transparent:!0,side:pt,depthTest:!1,depthWrite:!1,toneMapped:!1});butterflies=[];lastTime=-1;constructor(){this.butterflies=this.createButterflies(),this.shadowGeometry.name="butterfly shadows",this.shapeGeometry.name="butterflies",this.lineGeometry.name="butterfly antennae";let e=new Ut({vertexColors:!0,side:pt,depthTest:!1,depthWrite:!1,toneMapped:!1}),t=new Jn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),n=new Ke(this.shadowGeometry,this.shadowMaterial),r=new Ke(this.shapeGeometry,e),s=new hi(this.lineGeometry,t);n.frustumCulled=!1,r.frustumCulled=!1,s.frustumCulled=!1,n.renderOrder=4,r.renderOrder=10,s.renderOrder=11,this.shadowGroup.add(n),this.group.add(r,s),this.refreshConfig()}refreshConfig(e=!1){this.shadowMaterial.color.setHex(Ee.shadow.color),this.shadowMaterial.opacity=Ee.shadow.opacity,Ec.setHex(Ee.shadow.color);for(let[n,r]of Ee.palettes.entries()){let s=wc[n];s&&(s.wing.setHex(r.wing),s.wingLight.setHex(r.wingLight),s.accent.setHex(r.accent),s.body.setHex(r.body))}let t=this.butterflies;if(this.butterflies=this.createButterflies(),e)for(let[n,r]of this.butterflies.entries()){let s=t[n];s&&Object.assign(r,s)}else this.lastTime=-1}resize(e,t){for(let n of this.butterflies)n.position.x*=e,n.position.y*=t,n.wanderTarget.x*=e,n.wanderTarget.y*=t}createButterflies(){return rh.map((e,t)=>{let n=(2654435769^(t+1)*2246822507)>>>0,r=ii(e.x,e.y),s={position:{...r},velocity:{x:Math.cos(e.phase)*Ee.minimumSpeed,y:Math.sin(e.phase)*Ee.minimumSpeed},wanderTarget:{...r},restOffset:{x:0,y:0},state:"wander",stateAge:0,stateDuration:0,flowerIndex:0,orbitAngle:e.phase,orbitRadius:Ee.flowerOrbitRadius[0],orbitSpeed:Ee.flowerOrbitSpeed[0],orbitDirection:t%2===0?1:-1,cruiseSpeed:Ee.minimumSpeed,flapSpeed:Ee.flapSpeed[0],turnAngle:0,turnTarget:0,turnTimer:0,curveFrequency:Ee.curvedFlightFrequency[0],speedPhase:e.phase*1.73,phase:e.phase,palette:e.palette,randomState:n};return this.beginWander(s),s.stateAge=this.random(s)*s.stateDuration,s})}update(e){let t=this.lastTime<0?0:Math.min(.05,Math.max(0,e-this.lastTime));this.lastTime=e,this.shadowBatch.reset(),this.shapeBatch.reset(),this.lineBatch.reset();let n=Math.min(Ee.visibleCount,this.butterflies.length);for(let r=0;r<n;r+=1){let s=this.butterflies[r];this.moveButterfly(s,e,t),this.drawButterfly(s,e)}this.shadowBatch.commit(),this.shapeBatch.commit(),this.lineBatch.commit()}moveButterfly(e,t,n){e.stateAge+=n,e.stateAge>=e.stateDuration&&this.advanceState(e),e.turnTimer-=n,e.turnTimer<=0&&this.chooseTurn(e);let r=e.wanderTarget,s=e.cruiseSpeed;if(e.state==="approach")r=this.flowerPosition(e.flowerIndex,t),s=Ee.flowerApproachSpeed,this.distance(e.position,r)<Ee.flowerArrivalRadius&&this.beginOrbit(e);else if(e.state==="orbit"){e.orbitAngle+=e.orbitSpeed*e.orbitDirection*n;let C=this.flowerPosition(e.flowerIndex,t);r={x:C.x+Math.cos(e.orbitAngle)*e.orbitRadius,y:C.y+Math.sin(e.orbitAngle)*e.orbitRadius},s=e.cruiseSpeed*.72}else if(e.state==="rest"){let C=this.flowerPosition(e.flowerIndex,t);r={x:C.x+e.restOffset.x,y:C.y+e.restOffset.y},s=e.cruiseSpeed*.12}else this.distance(e.position,r)<12&&(this.chooseWanderTarget(e),r=e.wanderTarget);let a=Tc({x:r.x-e.position.x,y:r.y-e.position.y},Tc(e.velocity,{x:1,y:0})),o=e.state==="wander"?1:e.state==="approach"?.32:e.state==="orbit"?.12:0,l=Math.min(1,Ee.turnSmoothing*n);e.turnAngle+=(e.turnTarget-e.turnAngle)*l;let c=(Math.sin(t*e.curveFrequency+e.phase)+Math.sin(t*e.curveFrequency*2.17+e.phase*2.3)*.38)*Ee.curvedFlightStrength*o,h=e.turnAngle*o+c,d=Math.cos(h),u=Math.sin(h),p={x:a.x*d-a.y*u,y:a.x*u+a.y*d},x=Math.sin(t*1.45+e.phase)*Ee.driftAmount*o,S=e.state==="rest"?1:1+Ee.speedVariation*(Math.sin(t*.73+e.speedPhase)*.68+Math.sin(t*1.91+e.speedPhase*1.4)*.32);s*=S;let m={x:p.x*s-p.y*x,y:p.y*s+p.x*x},f=Math.min(1,Ee.turnResponsiveness*n);e.velocity.x+=(m.x-e.velocity.x)*f,e.velocity.y+=(m.y-e.velocity.y)*f,e.position.x+=e.velocity.x*n,e.position.y+=e.velocity.y*n;let E=Ee.edgeMargin;(e.position.x<E||e.position.x>ke-E)&&(e.position.x=Math.max(E,Math.min(ke-E,e.position.x)),e.velocity.x*=-.6,this.chooseWanderTarget(e)),(e.position.y<E||e.position.y>He-E)&&(e.position.y=Math.max(E,Math.min(He-E,e.position.y)),e.velocity.y*=-.6,this.chooseWanderTarget(e))}advanceState(e){e.state==="wander"?this.visibleFlowerCount()>0&&this.random(e)<Ee.flowerVisitChance?this.beginApproach(e):this.beginWander(e):e.state==="approach"?this.beginWander(e):e.state==="orbit"?this.beginRest(e):this.beginWander(e)}beginWander(e){e.state="wander",e.stateAge=0,e.stateDuration=this.randomRange(e,Ee.wanderDuration),e.cruiseSpeed=this.randomRange(e,[Ee.minimumSpeed,Ee.maximumSpeed]),e.flapSpeed=this.randomRange(e,Ee.flapSpeed),e.curveFrequency=this.randomRange(e,Ee.curvedFlightFrequency),this.chooseWanderTarget(e)}beginApproach(e){e.state="approach",e.stateAge=0,e.stateDuration=8,e.flowerIndex=Math.floor(this.random(e)*this.visibleFlowerCount())}beginOrbit(e){e.state="orbit",e.stateAge=0,e.stateDuration=this.randomRange(e,Ee.flowerVisitDuration),e.orbitRadius=this.randomRange(e,Ee.flowerOrbitRadius),e.orbitSpeed=this.randomRange(e,Ee.flowerOrbitSpeed),e.orbitDirection=this.random(e)<.5?-1:1}beginRest(e){e.state="rest",e.stateAge=0,e.stateDuration=this.randomRange(e,Ee.flowerRestDuration);let t=this.random(e)*Math.PI*2,n=this.random(e)*2.4;e.restOffset={x:Math.cos(t)*n,y:Math.sin(t)*n}}chooseWanderTarget(e){let t=Ee.edgeMargin,r=Math.atan2(e.velocity.y,e.velocity.x)+(this.random(e)-.5)*Ee.wanderTargetTurnRange,s=this.randomRange(e,Ee.wanderTargetDistance);e.wanderTarget={x:Math.max(t,Math.min(ke-t,e.position.x+Math.cos(r)*s)),y:Math.max(t,Math.min(He-t,e.position.y+Math.sin(r)*s))}}chooseTurn(e){e.turnTimer=this.randomRange(e,Ee.randomTurnInterval);let n=this.random(e)<Ee.sharpTurnChance?Ee.sharpTurnAngle:Ee.randomTurnAngle;e.turnTarget=(this.random(e)*2-1)*n}visibleFlowerCount(){return Wi.slice(0,it.visibleFlowerCount).filter(e=>e.leafIndex<it.visibleLeafCount).length}flowerPosition(e,t){let n=Wi.slice(0,it.visibleFlowerCount).filter(o=>o.leafIndex<it.visibleLeafCount),r=n[Math.min(e,n.length-1)];if(!r)return{x:ke*.5,y:He*.5};let s=Gi[r.leafIndex],a=ii(s.x,s.y);return{x:a.x+Math.sin(t*.12+s.phase)*it.driftX+r.offsetX,y:a.y+Math.cos(t*.15+s.phase*1.3)*it.driftY+r.offsetY}}drawButterfly(e,t){let n=wc[e.palette%wc.length],r=Tc(e.velocity,{x:Math.cos(e.phase),y:Math.sin(e.phase)}),s={x:-r.y,y:r.x},o=e.state==="rest"?.2:.3+Math.abs(Math.sin(t*e.flapSpeed+e.phase))*.7,l=Ee.wingWidth*(.28+o*.72);this.drawWings(this.shadowBatch,{x:e.position.x+Ee.shadow.offset.x,y:e.position.y+Ee.shadow.offset.y},r,s,Ee.wingLength*Ee.shadow.scale,l*Ee.shadow.scale,Ec,Ec),this.drawWings(this.shapeBatch,e.position,r,s,Ee.wingLength,l,n.wing,n.wingLight);let c={x:e.position.x+r.x*Ee.bodyLength*.58,y:e.position.y+r.y*Ee.bodyLength*.58},h={x:e.position.x-r.x*Ee.bodyLength*.58,y:e.position.y-r.y*Ee.bodyLength*.58},d={x:s.x*Ee.bodyWidth,y:s.y*Ee.bodyWidth};this.shapeBatch.triangle({x:c.x+d.x,y:c.y+d.y},{x:c.x-d.x,y:c.y-d.y},{x:h.x-d.x,y:h.y-d.y},n.body),this.shapeBatch.triangle({x:c.x+d.x,y:c.y+d.y},{x:h.x-d.x,y:h.y-d.y},{x:h.x+d.x,y:h.y+d.y},n.body),this.shapeBatch.circle(c,Ee.headRadius,n.body,6);let u=l*.68;for(let x of[-1,1])this.shapeBatch.circle({x:e.position.x+s.x*u*x-r.x*Ee.wingLength*.08,y:e.position.y+s.y*u*x-r.y*Ee.wingLength*.08},Ee.wingSpotRadius,n.accent,5);let p={x:c.x+r.x*Ee.headRadius*.4,y:c.y+r.y*Ee.headRadius*.4};for(let x of[-1,1])this.lineBatch.line(p,{x:p.x+r.x*2+s.x*x*.95,y:p.y+r.y*2+s.y*x*.95},n.body)}drawWings(e,t,n,r,s,a,o,l){for(let c of[-1,1]){let h={x:t.x+n.x*s*.2,y:t.y+n.y*s*.2},d={x:t.x+r.x*a*c+n.x*s*.42,y:t.y+r.y*a*c+n.y*s*.42},u={x:t.x+r.x*a*.82*c-n.x*s*.48,y:t.y+r.y*a*.82*c-n.y*s*.48},p={x:t.x-n.x*s*.68,y:t.y-n.y*s*.68};e.triangle(h,d,u,l),e.triangle(h,u,p,o)}}distance(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}random(e){return e.randomState=Math.imul(e.randomState,1664525)+1013904223>>>0,e.randomState/4294967296}randomRange(e,t){return t[0]+this.random(e)*(t[1]-t[0])}};function Fr(i,e,t,n,r){i.positions.push(t,n,0),i.colors.push(r.r,r.g,r.b),i.leafCenters.push(e.center.x,e.center.y),i.leafSigns.push(e.sign)}function Xu(i,e,t,n,r){let s=Math.cos(n)*e,a=Math.sin(n)*e*r,o=Math.cos(t),l=Math.sin(t);return{x:i.x+s*o-a*l,y:i.y+s*l+a*o}}function qu(i,e,t,n,r,s,a){for(let l=0;l<7;l+=1){let c=l/7*Math.PI*2,h=(l+1)/7*Math.PI*2,d=Xu(t,n,r,c,a),u=Xu(t,n,r,h,a);Fr(i,e,t.x,t.y,s),Fr(i,e,d.x,d.y,s),Fr(i,e,u.x,u.y,s)}}function bx(i,e,t,n,r){for(let a=0;a<5;a+=1){let o=a/5*Math.PI*2,l=(a+1)/5*Math.PI*2;Fr(i,e,t.x,t.y,r),Fr(i,e,t.x+Math.cos(o)*n,t.y+Math.sin(o)*n,r),Fr(i,e,t.x+Math.cos(l)*n,t.y+Math.sin(l)*n,r)}}function Mx(i,e){return i<.24?e.light:i>.82?e.shade:e.base}function wx(i,e,t){let n={positions:[],colors:[],leafCenters:[],leafSigns:[]},r={positions:[],colors:[],leafCenters:[],leafSigns:[]};for(let s of i){let a={x:s.offsetX,y:s.offsetY},{radius:o,angle:l}=s,c={center:a,sign:s.spinSign??1};if(qu(n,c,a,o,l,Mx(s.tone,e),t),o>1.55&&bx(r,c,{x:a.x-Math.cos(l)*o*.18,y:a.y-Math.sin(l)*o*.18},Math.max(.22,o*.14),e.center),s.paired){let h={x:a.x+Math.cos(l+.8)*o*.92,y:a.y+Math.sin(l+.8)*o*.92};qu(n,c,h,o*.72,l+1.15,e.light,t)}}return{positions:n.positions,colors:n.colors,leafCenters:n.leafCenters,leafSigns:n.leafSigns,highlightPositions:r.positions,highlightColors:r.colors,highlightLeafCenters:r.leafCenters,highlightLeafSigns:r.leafSigns}}function Yu(i){let e=0,t=[0];for(let l of i)e+=l.positions.length/3,t.push(e);let n=new Float32Array(e*3),r=new Float32Array(e*3),s=new Float32Array(e*2),a=new Float32Array(e),o=new Float32Array(e);for(let[l,c]of i.entries()){let h=t[l];n.set(c.positions,h*3),r.set(c.colors,h*3),s.set(c.leafCenters,h*2),a.set(c.leafSigns,h),o.fill(l,h,t[l+1])}return{positions:n,colors:r,leafCenters:s,leafSigns:a,patchIndices:o,patchVertexOffsets:t}}function Zu(i,e){let t=i.map(n=>wx(n.leaves,n.palette,e));return{leaf:Yu(t),highlight:Yu(t.map(n=>({positions:n.highlightPositions,colors:n.highlightColors,leafCenters:n.highlightLeafCenters,leafSigns:n.highlightLeafSigns})))}}var Ku=2.33;var xt=(i=0,e=0)=>({x:i,y:e}),ae=(i,e)=>({x:i.x+e.x,y:i.y+e.y}),Tt=(i,e)=>({x:i.x-e.x,y:i.y-e.y}),se=(i,e)=>({x:i.x*e,y:i.y*e}),Uo=(i,e,t)=>ae(i,se(Tt(e,i),t)),ti=i=>Math.hypot(i.x,i.y),st=(i,e=xt(1,0))=>{let t=ti(i);return t>1e-4?se(i,1/t):{...e}},Ct=i=>xt(Math.cos(i),Math.sin(i)),mn=i=>xt(-i.y,i.x),on=(i,e,t)=>Math.max(e,Math.min(i,t)),Or=i=>Math.atan2(Math.sin(i),Math.cos(i)),Fi=class{state;constructor(e=12648430){this.state=e>>>0}next(){let e=this.state;return e^=e<<13,e^=e>>>17,e^=e<<5,this.state=e>>>0,this.state}unit(){return(this.next()&16777215)/16777216}range(e,t){return e+(t-e)*this.unit()}};var tr=Object.keys(gn.types),Ju={rain:0,mouth:1,touch:2},Fo=class{instances=Array.from({length:lr},()=>({center:xt(),age:0,strength:0,type:"touch",alive:!1}));random=new Fi(2047998481);rainIntensity=0;rainCountdown=0;trigger(e,t){let n=gn.types[e],r=Math.min(n.ripplesPerEvent,n.maximumActive);for(let s=0;s<r;s+=1){let a=this.allocate(e);if(!a)break;a.center={...t},a.age=-s*n.intervalSeconds,a.strength=n.initialStrength*Math.pow(n.strengthFalloff,s),a.type=e,a.alive=!0}}setRainIntensity(e){this.rainIntensity=on(e,0,1),this.rainIntensity<=0&&(this.rainCountdown=0)}update(e){for(let r of this.instances)r.alive&&(r.age+=e,r.age>gn.types[r.type].lifetime&&(r.alive=!1));if(this.rainIntensity<=0)return;let t=gn.rainEmitter;this.rainCountdown-=e;let n=0;for(;this.rainCountdown<=0&&n<t.maximumDropsPerFrame;){this.trigger("rain",{x:this.random.range(t.edgeMargin,ke-t.edgeMargin),y:this.random.range(t.edgeMargin,He-t.edgeMargin)});let r=1/Math.max(t.dropsPerSecond,.1),s=Math.max(0,t.frequencyVariation),a=this.random.range(Math.max(.05,1-s),1+s);this.rainCountdown+=r*a/Math.max(this.rainIntensity,.12),n+=1}}reset(){for(let e of this.instances)e.alive=!1;this.random.state=2047998481,this.rainCountdown=0}allocate(e){let t=gn.types[e].maximumActive,n=0,r,s;for(let l of this.instances){if(!l.alive){s??=l;continue}l.type===e&&(n+=1,(!r||l.age>r.age)&&(r=l))}if(n>=t)return r;if(s)return s;let a,o=Number.POSITIVE_INFINITY;for(let l of this.instances){let c=Ju[l.type];c>Ju[e]||(c<o||c===o&&(!a||l.age>a.age))&&(a=l,o=c)}return a}};var Oo=32,Ex=["touch","mouth","rain"],Tx=`
  #define DUCKWEED_MAX_PATCHES ${Hi}
  #define DUCKWEED_MAX_RIPPLES ${Oo}
  #define DUCKWEED_RIPPLE_TYPES ${cn}
  attribute float patchIndex;
  attribute vec2 leafCenter;
  attribute float leafSign;
  uniform vec4 uPatches[DUCKWEED_MAX_PATCHES];
  uniform int uRippleCount;
  uniform vec4 uRipples[DUCKWEED_MAX_RIPPLES];
  uniform float uRippleStrength[DUCKWEED_MAX_RIPPLES];
  uniform vec4 uTypePhysics[DUCKWEED_RIPPLE_TYPES];
  uniform float uStrength;
  uniform float uBandWidth;
  uniform float uFalloffDistance;
  uniform float uMaxPush;
  uniform float uSpin;

  vec2 duckweedRotate(vec2 point, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec2(point.x * c - point.y * s, point.x * s + point.y * c);
  }
`;function Cx(i){return`
    vec4 dwPatch = uPatches[int(patchIndex + 0.5)];
    vec2 dwWorld = dwPatch.xy + duckweedRotate(position.xy, dwPatch.z);
    if (uRippleCount > 0) {
      vec2 dwLeaf = dwPatch.xy + duckweedRotate(leafCenter, dwPatch.z);
      vec2 dwPush = vec2(0.0);
      float dwSpin = 0.0;
      float dwWidth = max(uBandWidth, 0.001);
      float dwFalloffDistance = max(uFalloffDistance, 0.001);
      for (int i = 0; i < DUCKWEED_MAX_RIPPLES; i++) {
        if (i >= uRippleCount) break;
        vec4 ripple = uRipples[i];
        vec4 physics = uTypePhysics[int(ripple.w + 0.5)];
        vec2 delta = dwLeaf - ripple.xy;
        float d = length(delta);
        vec2 dir = d > 0.001 ? delta / d : vec2(0.0);
        float front = physics.y + physics.z * ripple.z;
        float x = d - front;
        float env = exp(-(x * x) / (dwWidth * dwWidth));
        float remaining = clamp(1.0 - ripple.z / max(physics.x, 0.0001), 0.0, 1.0);
        float fade = remaining * remaining;
        float falloff = 1.0 / (1.0 + d / dwFalloffDistance);
        float amp = uStrength * uRippleStrength[i] * fade * falloff;
        dwPush += dir * amp * env * (x / dwWidth) * ${Ku.toFixed(2)};
        dwSpin += amp * env * uSpin;
      }
      float dwPushLength = length(dwPush);
      if (dwPushLength > uMaxPush) dwPush *= uMaxPush / dwPushLength;
      dwWorld = dwLeaf + duckweedRotate(dwWorld - dwLeaf, dwSpin * leafSign) + dwPush;
    }
    ${i?"dwWorld += uShadowOffset;":""}
    vec3 transformed = vec3(dwWorld, position.z);
  `}function $u(i,e,t){let n=t!==null;i.onBeforeCompile=r=>{Object.assign(r.uniforms,e),t&&(r.uniforms.uShadowOffset=t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
${Tx}${n?"uniform vec2 uShadowOffset;":""}`).replace("#include <begin_vertex>",Cx(n))},i.customProgramCacheKey=()=>n?"duckweed-shadow":"duckweed-leaf"}var Cc=kt.palettes.map(i=>({base:new te(i.base),light:new te(i.light),shade:new te(i.shade),center:new te(i.center)}));function nr(i){let e=Math.sin(i*12.9898+78.233)*43758.5453;return e-Math.floor(e)}function ju(i,e){let t=new ht;return t.setAttribute("position",new gt(i.positions,3)),t.setAttribute("color",new gt(i.colors,3)),t.setAttribute("leafCenter",new gt(i.leafCenters,2)),t.setAttribute("leafSign",new gt(i.leafSigns,1)),t.setAttribute("patchIndex",new gt(i.patchIndices,1)),t.name=e,t}var Bo=class{shadowGroup=new zt;group=new zt;shadowMaterial=new Ut({color:kt.shadow.color,opacity:kt.shadow.opacity,transparent:!0,side:pt,depthTest:!1,depthWrite:!1,toneMapped:!1});leafMaterial=new Ut({vertexColors:!0,side:pt,depthTest:!1,depthWrite:!1,toneMapped:!1});patchData=Array.from({length:Hi},()=>new at);rippleData=Array.from({length:Oo},()=>new at);rippleStrength=new Float32Array(Oo);typePhysics=Array.from({length:cn},()=>new at(1,0,0,0));uniforms={uPatches:{value:this.patchData},uRippleCount:{value:0},uRipples:{value:this.rippleData},uRippleStrength:{value:this.rippleStrength},uTypePhysics:{value:this.typePhysics},uStrength:{value:0},uBandWidth:{value:1},uFalloffDistance:{value:1},uMaxPush:{value:0},uSpin:{value:0}};shadowOffset={value:new ze};typeWeights=Array.from({length:cn},()=>0);leafGeometry=null;highlightGeometry=null;leafMesh=null;shadowMesh=null;highlightMesh=null;leafOffsets=[0];highlightOffsets=[0];patchCount=0;constructor(){$u(this.leafMaterial,this.uniforms,null),$u(this.shadowMaterial,this.uniforms,this.shadowOffset),this.refreshConfig()}refreshConfig(){this.shadowMaterial.color.setHex(kt.shadow.color),this.shadowMaterial.opacity=kt.shadow.opacity;for(let[e,t]of kt.palettes.entries()){let n=Cc[e];n&&(n.base.setHex(t.base),n.light.setHex(t.light),n.shade.setHex(t.shade),n.center.setHex(t.center))}this.rebuild()}update(e,t){xi.length!==this.patchCount&&this.rebuild();let n=Math.min(kt.visiblePatchCount,xi.length,Hi);this.leafGeometry?.setDrawRange(0,this.leafOffsets[n]??0),this.highlightGeometry?.setDrawRange(0,this.highlightOffsets[n]??0),this.shadowOffset.value.set(kt.shadow.offset.x,kt.shadow.offset.y);for(let r=0;r<n;r+=1){let s=xi[r],a=Math.sin(e*.1+s.phase)*kt.driftX,o=Math.cos(e*.13+s.phase*1.4)*kt.driftY,l=Math.sin(e*.075+s.phase)*kt.rotationAmount,c=ii(s.x,s.y);this.patchData[r].set(c.x+a,c.y+o,l,0)}this.updateRipples(t)}updateRipples(e){let t=kt.rippleResponse,n=this.uniforms;if(n.uRippleCount.value=0,!t.enabled||!e)return;let r="instances"in e?e.instances:e;n.uStrength.value=t.strength,n.uBandWidth.value=t.bandWidth,n.uFalloffDistance.value=t.falloffDistance,n.uMaxPush.value=t.maxPush,n.uSpin.value=t.spin;for(let[a,o]of tr.entries()){if(a>=cn)break;let l=gn.types[o];this.typePhysics[a].set(l.lifetime,l.startRadius,l.expansionSpeed,0),this.typeWeights[a]=o==="touch"?t.touchWeight:o==="mouth"?t.mouthWeight:t.rainWeight}let s=0;for(let a of Ex){let o=tr.indexOf(a);if(o<0||o>=cn)continue;let l=this.typeWeights[o];if(!(l<=0))for(let c of r){if(s>=Oo)break;!c.alive||c.age<0||c.type!==a||(this.rippleData[s].set(c.center.x,c.center.y,c.age,o),this.rippleStrength[s]=c.strength*l,s+=1)}}n.uRippleCount.value=s}rebuild(){this.disposeMeshes();let e=this.createLeaves(),t=Math.min(xi.length,Hi),n=Zu(xi.slice(0,t).map((c,h)=>({leaves:e[h],palette:Cc[c.palette%Cc.length]})),kt.verticalScale),r=ju(n.leaf,"duckweed leaves"),s=ju(n.highlight,"duckweed highlights"),a=new Ke(r,this.leafMaterial),o=new Ke(r,this.shadowMaterial),l=new Ke(s,this.leafMaterial);a.frustumCulled=!1,o.frustumCulled=!1,l.frustumCulled=!1,a.renderOrder=0,o.renderOrder=0,l.renderOrder=1,this.group.add(a,l),this.shadowGroup.add(o),this.leafGeometry=r,this.highlightGeometry=s,this.leafMesh=a,this.shadowMesh=o,this.highlightMesh=l,this.leafOffsets=n.leaf.patchVertexOffsets,this.highlightOffsets=n.highlight.patchVertexOffsets,this.patchCount=xi.length}disposeMeshes(){this.leafMesh&&this.highlightMesh&&this.group.remove(this.leafMesh,this.highlightMesh),this.shadowMesh&&this.shadowGroup.remove(this.shadowMesh),this.leafGeometry?.dispose(),this.highlightGeometry?.dispose(),this.leafGeometry=null,this.highlightGeometry=null,this.leafMesh=null,this.shadowMesh=null,this.highlightMesh=null,this.leafOffsets=[0],this.highlightOffsets=[0],this.patchCount=0}createLeaves(){let e=[];for(let[t,n]of xi.entries()){let r=[];for(let s=0;s<n.count;s+=1){let a=t*1013+s*37+11,o=Math.pow(nr(a+1),kt.spreadExponent),l=n.radius*o,c=nr(a+2)*Math.PI*2;r.push({offsetX:Math.cos(c)*l,offsetY:Math.sin(c)*l*.74,radius:kt.minimumLeafRadius+nr(a+3)*(kt.maximumLeafRadius-kt.minimumLeafRadius),angle:nr(a+4)*Math.PI*2,tone:nr(a+6),paired:nr(a+7)<kt.pairChance,spinSign:nr(a+8)<.5?-1:1})}e.push(r)}return e}};var Es=i=>{let e=i%zr.length,t=zr[e];return{pattern:e,base:new te(t.base),accent:new te(t.accent),marking:new te(t.marking),fin:new te(t.fin),eye:new te(le.eyeColor)}},Qu=i=>ih[i.pattern];var ko=class{position=xt();velocity=xt();spine=Array.from({length:It},()=>xt());renderSpine=Array.from({length:It},()=>xt());heading=0;angularVelocity=0;speed=0;cruiseSpeed=20;maximumSpeed=34;turnStrength=5;bodyLength=24;bodyWidth=4;swimPhase=0;phaseOffset=0;wanderSeed=0;stateAge=0;stateDuration=2;pivotHeading=0;reactivity=.7;callDelay=0;respondedToCall=!1;callResponseAge=0;tailEffort=.6;depth=.08;targetDepth=.08;depthTransitionRate=1;depthStateAge=0;depthStateDuration=10;inDeepPeriod=!1;gulpCountdown=8;gulpAnimation=0;behaviorRng=1;state=0;reset(e,t){this.position=xt(t.range(45,ke-45),t.range(32,He-32)),this.heading=t.range(-Math.PI,Math.PI),this.cruiseSpeed=t.range(13,21),this.maximumSpeed=this.cruiseSpeed*t.range(1.55,1.9),this.speed=this.cruiseSpeed*t.range(.72,1.05),this.turnStrength=t.range(4.4,6.8);let n=e%le.tinyEvery===le.tinyEvery-1,r=n?le.tinyLength:le.regularLength,s=n?le.tinyWidthRatio:le.regularWidthRatio;this.bodyLength=t.range(r[0],r[1]),this.bodyWidth=this.bodyLength*t.range(s[0],s[1]),this.phaseOffset=t.range(0,sh),this.swimPhase=this.phaseOffset,this.wanderSeed=t.range(0,100),this.reactivity=t.range(.35,1),this.callDelay=0,this.respondedToCall=!1,this.callResponseAge=0,this.behaviorRng=(2654435769^Math.imul(e+1,2246822507))>>>0,this.depth=t.range(le.depth.initialRange[0],le.depth.initialRange[1]),this.targetDepth=this.depth,this.depthTransitionRate=3/t.range(le.depth.transitionSeconds[0],le.depth.transitionSeconds[1]),this.depthStateDuration=t.range(le.depth.surfaceDurationSeconds[0],le.depth.surfaceDurationSeconds[1]),this.depthStateAge=t.range(0,this.depthStateDuration*.7),this.inDeepPeriod=!1,this.gulpCountdown=t.range(le.feeding.intervalSeconds[0],le.feeding.intervalSeconds[1]),this.gulpAnimation=0,this.state=e%5;let a=[[1.7,4.8],[.8,2],[.7,2.9],[.35,.9],[.35,.8]],[o,l]=a[this.state];this.stateDuration=t.range(o,l),this.stateAge=t.range(0,this.stateDuration*.8),this.pivotHeading=this.heading,this.tailEffort=.6,this.angularVelocity=0,this.velocity=se(Ct(this.heading),this.speed);let c=se(Ct(this.heading),-this.bodyLength/(It-1));for(let h=0;h<It;h+=1)this.spine[h]=ae(this.position,se(c,h)),this.renderSpine[h]={...this.spine[h]}}};var As=Math.PI*2,Ts=it.leafPalettes.map(i=>({base:new te(i.base),light:new te(i.light),shade:new te(i.shade),vein:new te(i.vein),center:new te(i.center)})),Cs=it.flowerPalettes.map(i=>({outerPetal:new te(i.outerPetal),innerPetal:new te(i.innerPetal),petalLight:new te(i.petalLight),center:new te(i.center),centerDark:new te(i.centerDark)})),Rs=class{positions=[];colors=[];get vertexCount(){return this.positions.length/3}point(e,t){this.positions.push(e.x,e.y,0),this.colors.push(t.r,t.g,t.b)}triangle(e,t,n,r){this.point(e,r),this.point(t,r),this.point(n,r)}triangleColors(e,t,n,r,s,a){this.point(e,r),this.point(t,s),this.point(n,a)}line(e,t,n){this.point(e,n),this.point(t,n)}circle(e,t,n){for(let r=0;r<8;r+=1){let s=r/8*As,a=(r+1)/8*As;this.triangle(e,{x:e.x+Math.cos(s)*t,y:e.y+Math.sin(s)*t},{x:e.x+Math.cos(a)*t,y:e.y+Math.sin(a)*t},n)}}toGeometry(e){let t=new ht;return t.setAttribute("position",new gt(new Float32Array(this.positions),3)),t.setAttribute("color",new gt(new Float32Array(this.colors),3)),t.name=e,t}},Ho=class{shadowGroup=new zt;group=new zt;leafCenterColor=new te;leafEdgeColorA=new te;leafEdgeColorB=new te;shadowMaterial=new Ut({color:it.shadow.color,opacity:it.shadow.opacity,transparent:!0,side:pt,depthTest:!1,depthWrite:!1,toneMapped:!1});leafMaterial=new Ut({vertexColors:!0,side:pt,depthTest:!1,depthWrite:!1,toneMapped:!1});veinMaterial=new Jn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});flowerMaterial=new Ut({vertexColors:!0,side:pt,depthTest:!1,depthWrite:!1,toneMapped:!1});leaves=[];flowers=[];leafCenters=[];constructor(){this.refreshConfig()}refreshConfig(){this.shadowMaterial.color.setHex(it.shadow.color),this.shadowMaterial.opacity=it.shadow.opacity;for(let[e,t]of it.leafPalettes.entries()){let n=Ts[e];n&&(n.base.setHex(t.base),n.light.setHex(t.light),n.shade.setHex(t.shade),n.vein.setHex(t.vein),n.center.setHex(t.center))}for(let[e,t]of it.flowerPalettes.entries()){let n=Cs[e];n&&(n.outerPetal.setHex(t.outerPetal),n.innerPetal.setHex(t.innerPetal),n.petalLight.setHex(t.petalLight),n.center.setHex(t.center),n.centerDark.setHex(t.centerDark))}this.rebuild()}update(e){(Gi.length!==this.leaves.length||Wi.length!==this.flowers.length)&&this.rebuild();let t=it.visibleLeafCount,n=it.visibleFlowerCount,r=it.shadow.offset;for(let[s,a]of this.leaves.entries()){let o=s<t;if(a.group.visible=o,a.shadowMesh.visible=o,!o)continue;let l=Gi[s],c=ii(l.x,l.y),h=c.x+Math.sin(e*.12+l.phase)*it.driftX,d=c.y+Math.cos(e*.15+l.phase*1.3)*it.driftY,u=Math.sin(e*.085+l.phase)*it.rotationAmount,p=1+Math.sin(e*.11+l.phase)*.012,x=this.leafCenters[s];x.x=h,x.y=d,a.group.position.set(h,d,0),a.group.rotation.z=u,a.group.scale.setScalar(p),a.shadowMesh.position.set(h+r.x,d+r.y,0),a.shadowMesh.rotation.z=u,a.shadowMesh.scale.setScalar(p*1.02)}for(let[s,a]of this.flowers.entries()){let o=Wi[s],l=Gi[o.leafIndex],c=s<n&&o.leafIndex<t&&l!==void 0&&this.leafCenters[o.leafIndex]!==void 0;if(a.mesh.visible=c,!c)continue;let h=this.leafCenters[o.leafIndex];a.mesh.position.set(h.x+o.offsetX,h.y+o.offsetY,0),a.mesh.rotation.z=Math.sin(e*.12+l.phase)*.04}}rebuild(){this.disposeMeshes();let e=[];for(let[n,r]of Gi.entries()){let s=Ts[(r.palette%Ts.length+Ts.length)%Ts.length],a=r.radius*it.radiusScale,o={x:0,y:0},l=new Rs;this.drawLeaf(l,o,a,r.angle,r.phase,s);let c=l.vertexCount;l.circle(o,Math.max(1,a*.075),s.center);let h=l.toGeometry(`lotus leaf ${n}`),d=new ht;d.setAttribute("position",h.getAttribute("position")),d.setDrawRange(0,c),d.name=`lotus shadow ${n}`;let u=new Rs;this.drawVeins(u,o,a,r.angle,r.phase,s);let p=u.toGeometry(`lotus veins ${n}`),x=new Ke(h,this.leafMaterial),S=new hi(p,this.veinMaterial),m=new Ke(d,this.shadowMaterial);x.frustumCulled=!1,S.frustumCulled=!1,m.frustumCulled=!1,x.renderOrder=1,S.renderOrder=2;let f=new zt;f.add(x,S),this.group.add(f),this.shadowGroup.add(m),e.push({group:f,shadowMesh:m,geometries:[h,d,p]})}this.leaves=e,this.leafCenters=e.map(()=>({x:0,y:0}));let t=[];for(let[n,r]of Wi.entries()){let s=new Rs;this.drawFlower(s,{x:0,y:0},r.radius*it.flowerRadiusScale,r.rotation,Cs[(r.palette%Cs.length+Cs.length)%Cs.length]);let a=s.toGeometry(`lotus flower ${n}`),o=new Ke(a,this.flowerMaterial);o.frustumCulled=!1,o.renderOrder=3,this.group.add(o),t.push({mesh:o,geometry:a})}this.flowers=t}disposeMeshes(){for(let e of this.leaves){this.group.remove(e.group),this.shadowGroup.remove(e.shadowMesh);for(let t of e.geometries)t.dispose()}for(let e of this.flowers)this.group.remove(e.mesh),e.geometry.dispose();this.leaves=[],this.flowers=[],this.leafCenters=[]}edgePoint(e,t,n,r){let s=1+Math.sin(n*3+r)*.035+Math.cos(n*5-r)*.025;return{x:e.x+Math.cos(n)*t*s,y:e.y+Math.sin(n)*t*it.verticalScale*s}}drawLeaf(e,t,n,r,s,a){let o=r+it.notchHalfAngle,l=As-it.notchHalfAngle*2;this.leafCenterColor.copy(a.center);for(let c=0;c<it.leafSegments;c+=1){let h=o+c/it.leafSegments*l,d=o+(c+1)/it.leafSegments*l;this.leafColorAt(this.leafEdgeColorA,a,h,s),this.leafColorAt(this.leafEdgeColorB,a,d,s),e.triangleColors(t,this.edgePoint(t,n,h,s),this.edgePoint(t,n,d,s),this.leafCenterColor,this.leafEdgeColorA,this.leafEdgeColorB)}}leafColorAt(e,t,n,r){let s=.5+Math.cos(n+2.2)*.42,a=Math.sin(n*3+r*.7)*.045,o=Math.max(0,Math.min(1,s+a));if(o<.5){e.copy(t.shade).lerp(t.base,o*2);return}e.copy(t.base).lerp(t.light,(o-.5)*2)}drawVeins(e,t,n,r,s,a){let o=r+it.notchHalfAngle,l=As-it.notchHalfAngle*2;for(let c=1;c<=it.veinCount;c+=1){let h=o+c/(it.veinCount+1)*l;e.line(t,this.edgePoint(t,n*.68,h,s),a.vein)}}drawFlower(e,t,n,r,s){let a=(o,l,c,h,d,u)=>{for(let p=0;p<o;p+=1){let x=r+h+p/o*As,S={x:Math.cos(x),y:Math.sin(x)},m={x:-S.y,y:S.x},f={x:t.x+S.x*n*.12,y:t.y+S.y*n*.12},E={x:t.x+S.x*n*l,y:t.y+S.y*n*l},C=n*c,_=p%3===0?u:d;e.triangle({x:f.x+m.x*C,y:f.y+m.y*C},E,{x:f.x-m.x*C,y:f.y-m.y*C},_)}};a(8,1,.22,0,s.outerPetal,s.petalLight),a(6,.66,.19,Math.PI/6,s.innerPetal,s.petalLight),e.circle(t,n*.28,s.centerDark),e.circle(t,n*.18,s.center)}};var Ax=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Rx=`
  precision highp float;

  uniform vec2 uResolution;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  uniform vec3 uSpeckColor;
  uniform float uVerticalTone;
  uniform float uGrainScale;
  uniform float uEdgeDarkening;
  varying vec2 vUv;

  float hash21(vec2 point) {
    point = fract(point * vec2(123.34, 456.21));
    point += dot(point, point + 45.32);
    return fract(point.x * point.y);
  }

  void main() {
    float verticalTone = smoothstep(0.0, 1.0, vUv.y) * uVerticalTone;
    vec3 color = mix(uDeepColor, uShallowColor, verticalTone);

    vec2 grainCell = floor(
      vUv * uResolution * uGrainScale
    );
    float grain = hash21(grainCell);
    float darkSpeck = smoothstep(0.975, 0.998, grain);
    color -= darkSpeck * uSpeckColor;

    float edgeDepth = smoothstep(0.48, 0.82, length((vUv - 0.5) * vec2(1.0, 1.25)));
    color *= 1.0 - edgeDepth * uEdgeDarkening;

    gl_FragColor = vec4(color, 1.0);
  }
`;function Ac(){return{deepColor:new te().setRGB(...Vi.deepColor),shallowColor:new te().setRGB(...Vi.shallowColor),speckColor:new te().setRGB(...Vi.speckColor),verticalTone:Vi.verticalTone,grainScale:Vi.grainScale,edgeDarkening:Vi.edgeDarkening}}var zo=class{mesh;material;currentAppearance=Ac();targetAppearance=Ac();previousTime=-1;constructor(){this.material=new Rt({uniforms:{uResolution:{value:new ze(ke,He)},uDeepColor:{value:new te},uShallowColor:{value:new te},uSpeckColor:{value:new te},uVerticalTone:{value:0},uGrainScale:{value:0},uEdgeDarkening:{value:0}},vertexShader:Ax,fragmentShader:Rx,side:pt,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.mesh=new Ke(new An(ke,He),this.material),this.mesh.position.set(ke*.5,He*.5,-1),this.mesh.renderOrder=0,this.mesh.frustumCulled=!1,this.applyUniforms()}refreshConfig(){this.targetAppearance=Ac()}resize(e,t){this.mesh.geometry.dispose(),this.mesh.geometry=new An(e,t),this.mesh.position.set(e*.5,t*.5,-1),this.material.uniforms.uResolution.value.set(e,t)}update(e){if(this.previousTime>=0){let t=Math.min(.1,Math.max(0,e-this.previousTime)),n=1-Math.exp(-t*2.25),r=this.currentAppearance,s=this.targetAppearance;r.deepColor.lerp(s.deepColor,n),r.shallowColor.lerp(s.shallowColor,n),r.speckColor.lerp(s.speckColor,n),r.verticalTone+=(s.verticalTone-r.verticalTone)*n,r.grainScale+=(s.grainScale-r.grainScale)*n,r.edgeDarkening+=(s.edgeDarkening-r.edgeDarkening)*n}this.previousTime=e,this.applyUniforms()}applyUniforms(){let e=this.currentAppearance;this.material.uniforms.uDeepColor.value.copy(e.deepColor),this.material.uniforms.uShallowColor.value.copy(e.shallowColor),this.material.uniforms.uSpeckColor.value.copy(e.speckColor),this.material.uniforms.uVerticalTone.value=e.verticalTone,this.material.uniforms.uGrainScale.value=e.grainScale,this.material.uniforms.uEdgeDarkening.value=e.edgeDarkening}};var Px=`
  precision highp float;
  uniform vec2 uResolution;

  vec4 pondPosition(vec2 point) {
    vec2 clip = vec2(
      point.x / uResolution.x * 2.0 - 1.0,
      1.0 - point.y / uResolution.y * 2.0
    );
    return vec4(clip, 0.0, 1.0);
  }
`,Ix=`
  ${Px}
  attribute vec2 aCenter;
  attribute vec2 aDirection;
  attribute vec2 aSize;
  attribute vec2 aDepth;
  varying vec2 vLocal;
  varying vec2 vForward;
  varying vec2 vDepth;

  void main() {
    vec2 normal = vec2(-aDirection.y, aDirection.x);
    vec2 point =
      aCenter
      + aDirection * position.x * aSize.x
      + normal * position.y * aSize.y;
    vLocal = position.xy;
    vForward = aDirection;
    vDepth = aDepth;
    gl_Position = pondPosition(point);
  }
`,Lx=`
  precision highp float;
  uniform float uTime;
  uniform float uStrength;
  uniform float uWaveFrequency;
  uniform float uWaveSpeed;
  varying vec2 vLocal;
  varying vec2 vForward;
  varying vec2 vDepth;

  void main() {
    float radiusSquared = dot(vLocal, vLocal);
    float mask =
      exp(-radiusSquared * 2.35)
      * (1.0 - smoothstep(0.82, 1.06, radiusSquared));
    vec2 normal = vec2(-vForward.y, vForward.x);
    float phase = vDepth.y + uTime * uWaveSpeed;
    float waveA = sin(
      (vLocal.x * 0.82 + vLocal.y * 0.31) * uWaveFrequency + phase
    );
    float waveB = cos(
      (vLocal.y * 0.91 - vLocal.x * 0.24) * (uWaveFrequency * 0.73)
      - phase * 1.17
    );
    vec2 displacement =
      (normal * waveA + vForward * waveB * 0.62)
      * mask
      * vDepth.x
      * uStrength;
    gl_FragColor = vec4(displacement, 0.0, 1.0);
  }
`;function Dx(){let i=new hs;return i.setAttribute("position",new Qt([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0],3)),i.instanceCount=0,i}function Vo(i,e,t,n){let r=new ss(t,n);return r.setUsage(fi),i.setAttribute(e,r),r}function Nx(i,e,t){return new Rt({uniforms:t,vertexShader:i,fragmentShader:e,transparent:!0,blending:ds,depthTest:!1,depthWrite:!1,toneMapped:!1})}var Go=class{texture;target=new Vt(Math.ceil(ke*.5),Math.ceil(He*.5),{minFilter:Et,magFilter:Et,type:bn,format:pn,depthBuffer:!1,stencilBuffer:!1});scene=new fn;camera=new ui;depthGeometry=Dx();depthCenters=new Float32Array(Tn*2);depthDirections=new Float32Array(Tn*2);depthSizes=new Float32Array(Tn*2);depthValues=new Float32Array(Tn*2);depthAttributes;depthMaterial;clearColor=new te;constructor(){this.texture=this.target.texture,this.texture.generateMipmaps=!1,this.texture.name="koi surface disturbances",this.depthAttributes=[Vo(this.depthGeometry,"aCenter",this.depthCenters,2),Vo(this.depthGeometry,"aDirection",this.depthDirections,2),Vo(this.depthGeometry,"aSize",this.depthSizes,2),Vo(this.depthGeometry,"aDepth",this.depthValues,2)],this.depthMaterial=Nx(Ix,Lx,{uResolution:{value:new ze(ke,He)},uTime:{value:0},uStrength:{value:0},uWaveFrequency:{value:0},uWaveSpeed:{value:0}});let e=new Ke(this.depthGeometry,this.depthMaterial);e.frustumCulled=!1,this.scene.add(e)}render(e,t,n,r=null){this.updateDepthInstances(t,r),this.depthMaterial.uniforms.uTime.value=n,this.depthMaterial.uniforms.uStrength.value=le.depth.localDistortion.strength,this.depthMaterial.uniforms.uWaveFrequency.value=le.depth.localDistortion.waveFrequency,this.depthMaterial.uniforms.uWaveSpeed.value=le.depth.localDistortion.waveSpeed,e.getClearColor(this.clearColor);let s=e.getClearAlpha();e.setRenderTarget(this.target),e.setClearColor(0,0),e.clear(),e.render(this.scene,this.camera),e.setClearColor(this.clearColor,s)}resize(e,t){this.target.setSize(Math.ceil(e*.5),Math.ceil(t*.5)),this.depthMaterial.uniforms.uResolution.value.set(e,t)}dispose(){this.target.dispose(),this.depthGeometry.dispose(),this.depthMaterial.dispose()}updateDepthInstances(e,t){let n=0,r=Math.max(le.depth.visualEnd-le.depth.visualStart,.001);for(let s=0;s<e.count&&n<Tn;s+=1){if(t!==null&&s!==t)continue;let a=e.fish[s],o=on((a.depth-le.depth.visualStart)/r,0,1),l=o*o*(3-2*o);if(l<=.005)continue;let c=n*2;this.depthCenters[c]=t===null?a.position.x:ke*.5,this.depthCenters[c+1]=t===null?a.position.y:He*.5,this.depthDirections[c]=Math.cos(a.heading),this.depthDirections[c+1]=Math.sin(a.heading),this.depthSizes[c]=a.bodyLength*le.depth.localDistortion.lengthScale*(t===null?1:1.6),this.depthSizes[c+1]=a.bodyWidth*le.depth.localDistortion.widthScale*(t===null?1:1.6),this.depthValues[c]=l,this.depthValues[c+1]=a.phaseOffset,n+=1}this.depthGeometry.instanceCount=n;for(let s of this.depthAttributes)s.needsUpdate=!0}};var Rc=Oe.palettes.map(i=>({body:new te(i.body),light:new te(i.light),accent:new te(i.accent),fin:new te(i.fin),eye:new te(i.eye)})),Wo=class{shadowGroup=new zt;group=new zt;shadowGeometry=new ht;shapeGeometry=new ht;detailGeometry=new ht;shadowMaterial=new Ut({color:Oe.shadow.color,opacity:Oe.shadow.opacity,transparent:!0,side:pt,depthTest:!1,depthWrite:!1,toneMapped:!1});shadowBatch=new ei(this.shadowGeometry,16384);shapeBatch=new ei(this.shapeGeometry,32768,!0);detailBatch=new ei(this.detailGeometry,24576,!0);constructor(){this.shadowGeometry.name="tiny fish shadows",this.shapeGeometry.name="tiny fish silhouettes",this.detailGeometry.name="tiny fish markings";let e=new Ut({vertexColors:!0,side:pt,depthTest:!1,depthWrite:!1,toneMapped:!1}),t=new Ke(this.shadowGeometry,this.shadowMaterial),n=new Ke(this.shapeGeometry,e),r=new Ke(this.detailGeometry,e);t.frustumCulled=!1,n.frustumCulled=!1,r.frustumCulled=!1,t.renderOrder=1,n.renderOrder=4,r.renderOrder=5,this.shadowGroup.add(t),this.group.add(n,r),this.refreshConfig()}refreshConfig(){this.shadowMaterial.color.setHex(Oe.shadow.color),this.shadowMaterial.opacity=Oe.shadow.opacity;for(let[e,t]of Oe.palettes.entries()){let n=Rc[e];n&&(n.body.setHex(t.body),n.light.setHex(t.light),n.accent.setHex(t.accent),n.fin.setHex(t.fin),n.eye.setHex(t.eye))}}update(e){this.shadowBatch.reset(),this.shapeBatch.reset(),this.detailBatch.reset();for(let t of e.fish)t.schoolIndex>=Oe.visibleSchoolCount||this.drawFish(t);this.shadowBatch.commit(),this.shapeBatch.commit(),this.detailBatch.commit()}drawFish(e){let t=Rc[e.palette%Rc.length],n=st(e.velocity),r=mn(n),s=ae(e.position,Oe.shadow.offset);this.drawBody(this.shadowBatch,s,n,r,e),this.drawBody(this.shapeBatch,e.position,n,r,e,t);let a=ae(e.position,se(n,e.bodyLength*.02)),o=ae(e.position,se(n,-e.bodyLength*.18));for(let u of[-1,1]){let p=ae(a,se(r,e.bodyWidth*Oe.finReachScale*u));this.shapeBatch.triangle(a,p,o,t.fin)}let l=ae(e.position,se(n,e.bodyLength*.08)),c=ae(e.position,se(n,-e.bodyLength*.09)),h=e.bodyWidth*.78;this.detailBatch.triangle(ae(l,se(r,h)),ae(l,se(r,-h)),ae(c,se(r,-h)),t.accent),this.detailBatch.triangle(ae(l,se(r,h)),ae(c,se(r,-h)),ae(c,se(r,h)),t.accent);let d=ae(e.position,se(n,e.bodyLength*.31));for(let u of[-1,1])this.detailBatch.circle(ae(d,se(r,e.bodyWidth*.58*u)),Oe.eyeRadius,t.eye,5)}drawBody(e,t,n,r,s,a){let o=ae(t,se(n,s.bodyLength*.5)),l=ae(ae(t,se(n,s.bodyLength*.16)),se(r,s.bodyWidth)),c=ae(ae(t,se(n,s.bodyLength*.16)),se(r,-s.bodyWidth)),h=ae(ae(t,se(n,-s.bodyLength*.34)),se(r,s.bodyWidth*.58)),d=ae(ae(t,se(n,-s.bodyLength*.34)),se(r,-s.bodyWidth*.58)),u=ae(t,se(n,-s.bodyLength*.44)),p=a?.body,x=a?.light;e.triangle(o,l,t,x),e.triangle(o,t,c,x),e.triangle(l,h,t,p),e.triangle(t,h,d,p),e.triangle(t,d,c,p),e.triangle(h,u,d,p);let S=s.bodyLength*Oe.tailLengthScale,m=Math.sin(s.tailPhase)*s.bodyWidth*.44,f=ae(ae(u,se(n,-S)),se(r,m)),E=s.bodyWidth*Oe.tailWidthScale,C=ae(f,se(r,E)),_=ae(f,se(r,-E)),b=ae(ae(u,se(n,-S*.62)),se(r,m*.44)),M=a?.fin;e.triangle(u,C,b,M),e.triangle(u,b,_,M)}};var Ux=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function ed(i){return Array.from({length:Math.max(0,cn-1)},(e,t)=>{let n=t+1;return`if (typeIndex > ${n-.5}) profile = ${i}[${n}];`}).join(`
    `)}var Fx=`
  precision highp float;

  #define MAX_RIPPLES ${lr}
  #define MAX_RIPPLE_TYPES ${cn}

  uniform sampler2D uUnderwater;
  uniform sampler2D uDisturbance;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform int uRippleCount;
  uniform vec4 uRipples[MAX_RIPPLES];
  uniform vec4 uRipplePhysics[MAX_RIPPLE_TYPES];
  uniform vec4 uRippleCurves[MAX_RIPPLE_TYPES];
  uniform vec3 uColorTint;
  uniform float uClarity;
  uniform float uShowCurrentEffect;
  uniform float uLargeCellSize;
  uniform float uLargeCurrentOpacity;
  uniform float uSecondaryLargeCellSize;
  uniform float uSecondaryLargeCurrentOpacity;
  uniform float uDetailCellSize;
  uniform float uDetailCurrentOpacity;
  uniform vec3 uLargeCurrentColor;
  uniform vec3 uLargeCurrentCoreColor;
  uniform vec3 uSecondaryLargeCurrentColor;
  uniform vec3 uSecondaryLargeCurrentCoreColor;
  uniform vec3 uDetailCurrentColor;
  uniform vec3 uDetailCurrentCoreColor;
  uniform float uCurrentAmplitude;
  uniform vec2 uWaveDirectionA;
  uniform vec2 uWaveDirectionB;
  uniform vec2 uWaveDirectionC;
  uniform vec3 uWaveFrequency;
  uniform vec3 uWaveSpeed;
  uniform vec3 uWaveStrength;
  uniform float uLargeCurrentTime;
  uniform float uSecondaryLargeCurrentTime;
  uniform float uDetailCurrentTime;
  varying vec2 vUv;

  vec4 ripplePhysics(float typeIndex) {
    vec4 profile = uRipplePhysics[0];
    ${ed("uRipplePhysics")}
    return profile;
  }

  vec4 rippleCurves(float typeIndex) {
    vec4 profile = uRippleCurves[0];
    ${ed("uRippleCurves")}
    return profile;
  }

  vec2 hash22(vec2 point) {
    vec2 value = vec2(
      dot(point, vec2(127.1, 311.7)),
      dot(point, vec2(269.5, 183.3))
    );
    return fract(sin(value) * 43758.5453);
  }

  float valueNoise(vec2 point) {
    vec2 cell = floor(point);
    vec2 local = fract(point);
    local = local * local * (3.0 - 2.0 * local);

    float bottomLeft = hash22(cell).x;
    float bottomRight = hash22(cell + vec2(1.0, 0.0)).x;
    float topLeft = hash22(cell + vec2(0.0, 1.0)).x;
    float topRight = hash22(cell + vec2(1.0, 1.0)).x;
    return mix(
      mix(bottomLeft, bottomRight, local.x),
      mix(topLeft, topRight, local.x),
      local.y
    );
  }

  vec2 warpWater(vec2 pixel) {
    float warpX = valueNoise(pixel * 0.010);
    float warpY = valueNoise(pixel * 0.012 + vec2(19.4, 7.8));
    float smallWarpX = valueNoise(
      pixel * 0.022 + vec2(31.8, -12.1)
    );
    float smallWarpY = valueNoise(
      pixel * 0.019 + vec2(-8.2, 26.6)
    );

    vec2 broadBend = vec2(
      sin(pixel.y * 0.025 + warpY * 5.2),
      cos(pixel.x * 0.022 + warpX * 5.6)
    );
    vec2 smallBend = vec2(
      sin((pixel.x + pixel.y) * 0.034 + smallWarpY * 4.8),
      cos((pixel.x - pixel.y) * 0.030 + smallWarpX * 5.1)
    );
    return pixel
      + (vec2(warpX, warpY) - 0.5) * 48.0
      + (vec2(smallWarpX, smallWarpY) - 0.5) * 18.0
      + broadBend * 11.0
      + smallBend * 4.5;
  }

  float cellularBorderDistance(vec2 point) {
    vec2 cell = floor(point);
    vec2 local = fract(point);
    float nearest = 10.0;
    float secondNearest = 10.0;

    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 neighbour = vec2(float(x), float(y));
        vec2 seed = hash22(cell + neighbour);
        vec2 animatedPoint = 0.5 + 0.32 * sin(6.2831853 * seed);
        vec2 pointDelta = neighbour + animatedPoint - local;
        float influence = mix(
          0.68,
          1.38,
          hash22(cell + neighbour + vec2(41.7, 13.2)).x
        );
        float distanceToPoint = length(pointDelta) / influence;
        if (distanceToPoint < nearest) {
          secondNearest = nearest;
          nearest = distanceToPoint;
        } else if (distanceToPoint < secondNearest) {
          secondNearest = distanceToPoint;
        }
      }
    }

    return secondNearest - nearest;
  }

  vec2 directionalWavePixel(vec2 pixel, vec2 resolution, float time) {
    float aspect = resolution.x / resolution.y;
    vec2 centered = (pixel / resolution - 0.5) * vec2(aspect, 1.0);

    float phaseA =
      dot(centered, uWaveDirectionA)
      * uWaveFrequency.x
      - time * uWaveSpeed.x;
    float phaseB =
      dot(centered, uWaveDirectionB)
      * uWaveFrequency.y
      - time * uWaveSpeed.y;
    float phaseC =
      dot(centered, uWaveDirectionC)
      * uWaveFrequency.z
      - time * uWaveSpeed.z;

    vec2 slope =
      uWaveDirectionA
      * sin(phaseA)
      * uWaveStrength.x
      + uWaveDirectionB
      * sin(phaseB)
      * uWaveStrength.y
      + uWaveDirectionC
      * sin(phaseC)
      * uWaveStrength.z;
    vec2 uvOffset =
      slope
      * vec2(1.0 / aspect, 1.0)
      * uCurrentAmplitude;
    return pixel + uvOffset * resolution;
  }

  void main() {
    vec2 pixel = vec2(vUv.x * uResolution.x, (1.0 - vUv.y) * uResolution.y);
    vec2 displacement = vec2(
      sin(pixel.y * 0.051 + uTime * 0.31) + sin(pixel.y * 0.017 - uTime * 0.19),
      cos(pixel.x * 0.043 - uTime * 0.23) + sin(pixel.x * 0.014 + uTime * 0.16)
    ) * 0.13 / uResolution;

    for (int index = 0; index < MAX_RIPPLES; index++) {
      if (index >= uRippleCount) break;

      vec4 ripple = uRipples[index];
      float typeIndex = floor(ripple.w * 0.5);
      float strength = mod(ripple.w, 2.0);
      vec4 physics = ripplePhysics(typeIndex);
      vec4 curves = rippleCurves(typeIndex);
      vec2 delta = pixel - ripple.xy;
      float distanceToCenter = length(delta);
      vec2 radial = delta / max(distanceToCenter, 0.001);
      float radius =
        physics.y
        + ripple.z * physics.z;
      float signedDistance = distanceToCenter - radius;
      float fade = 1.0 - smoothstep(
        physics.x * curves.y,
        physics.x,
        ripple.z
      );
      float life = clamp(ripple.z / max(physics.x, 0.001), 0.0, 1.0);
      float distortionBand =
        exp(-abs(signedDistance) * curves.x)
        * fade
        * strength
        * (1.0 - life * curves.z);
      float direction = signedDistance < 0.0 ? -1.0 : 1.0;

      displacement +=
        vec2(radial.x, -radial.y)
        * direction
        * distortionBand
        * physics.w
        / uResolution;
    }

    vec2 localDisturbance = texture2D(uDisturbance, vUv).xy;
    displacement +=
      vec2(localDisturbance.x, -localDisturbance.y) / uResolution;

    vec2 sampleUv = clamp(vUv + displacement, vec2(0.002), vec2(0.998));
    vec3 color = texture2D(uUnderwater, sampleUv).rgb;

    vec2 distortedPixel = vec2(
      sampleUv.x * uResolution.x,
      (1.0 - sampleUv.y) * uResolution.y
    );

    color *= uColorTint;

    if (uShowCurrentEffect > 0.5) {
      vec2 largeWavePixel = directionalWavePixel(
        distortedPixel,
        uResolution,
        uLargeCurrentTime
      );
      vec2 warpedPixel = warpWater(largeWavePixel);
      vec2 secondaryLargeWavePixel = directionalWavePixel(
        distortedPixel,
        uResolution,
        uSecondaryLargeCurrentTime
      );
      vec2 detailWavePixel = directionalWavePixel(
        distortedPixel,
        uResolution,
        uDetailCurrentTime
      );
      vec2 secondaryLargePixel =
        warpedPixel + secondaryLargeWavePixel - largeWavePixel;
      vec2 detailPixel = warpedPixel + detailWavePixel - largeWavePixel;

      float largeBorder = cellularBorderDistance(
        warpedPixel / max(uLargeCellSize, 0.001)
      );
      float largeWidthNoise = valueNoise(warpedPixel * 0.018 + vec2(3.7, 11.2));
      float largeVein = 1.0 - smoothstep(
        0.032 + largeWidthNoise * 0.010,
        0.125 + largeWidthNoise * 0.022,
        largeBorder
      );
      float largeCore = 1.0 - smoothstep(0.010, 0.052, largeBorder);

      float secondaryLargeBorder = cellularBorderDistance(
        secondaryLargePixel / max(uSecondaryLargeCellSize, 0.001)
        + vec2(5.2, 8.4)
      );
      float secondaryLargeWidthNoise = valueNoise(
        secondaryLargePixel * 0.015 + vec2(17.6, -6.8)
      );
      float secondaryLargeVein = 1.0 - smoothstep(
        0.032 + secondaryLargeWidthNoise * 0.010,
        0.125 + secondaryLargeWidthNoise * 0.022,
        secondaryLargeBorder
      );
      float secondaryLargeCore =
        1.0 - smoothstep(0.010, 0.052, secondaryLargeBorder);

      float detailBorder = cellularBorderDistance(
        detailPixel / max(uDetailCellSize, 0.001) + vec2(9.6, 4.3)
      );
      float detailRegion = smoothstep(
        0.48,
        0.75,
        valueNoise(detailPixel * 0.008 + vec2(-5.1, 17.8))
      );
      float detailVein =
        (1.0 - smoothstep(0.030, 0.105, detailBorder)) * detailRegion;
      float detailCore =
        (1.0 - smoothstep(0.008, 0.043, detailBorder)) * detailRegion;

      color +=
        (largeVein * uLargeCurrentColor + largeCore * uLargeCurrentCoreColor)
        * uLargeCurrentOpacity * (1.0 - uClarity);
      color +=
        (
          secondaryLargeVein * uSecondaryLargeCurrentColor
          + secondaryLargeCore * uSecondaryLargeCurrentCoreColor
        ) * uSecondaryLargeCurrentOpacity * (1.0 - uClarity);
      color +=
        (detailVein * uDetailCurrentColor + detailCore * uDetailCurrentCoreColor)
        * uDetailCurrentOpacity * (1.0 - uClarity);
    }

    gl_FragColor = vec4(color, 1.0);
  }
`,Ox=["large","secondaryLarge","detail"];function Pc(){return{colorTint:new te().setRGB(...Pt.colorTint),clarity:Pt.clarity,largeCurrentColor:new te().setRGB(...Pt.largeCurrentColor),largeCurrentCoreColor:new te().setRGB(...Pt.largeCurrentCoreColor),largeCellSize:Pt.largeCellSize,largeCurrentOpacity:Pt.largeCurrentOpacity,largeCurrentSpeed:Pt.largeCurrentSpeed,secondaryLargeCurrentColor:new te().setRGB(...Pt.secondaryLargeCurrentColor),secondaryLargeCurrentCoreColor:new te().setRGB(...Pt.secondaryLargeCurrentCoreColor),secondaryLargeCellSize:Pt.secondaryLargeCellSize,secondaryLargeCurrentOpacity:Pt.secondaryLargeCurrentOpacity,secondaryLargeCurrentSpeed:Pt.secondaryLargeCurrentSpeed,detailCurrentColor:new te().setRGB(...Pt.detailCurrentColor),detailCurrentCoreColor:new te().setRGB(...Pt.detailCurrentCoreColor),detailCellSize:Pt.detailCellSize,detailCurrentOpacity:Pt.detailCurrentOpacity,detailCurrentSpeed:Pt.detailCurrentSpeed}}var Xo=class{mesh;material;rippleData=Array.from({length:lr},()=>new at);ripplePhysics=Array.from({length:cn},()=>new at(1,0,0,0));rippleCurves=Array.from({length:cn},()=>new at(1,0,0,0));currentAppearance=Pc();targetAppearance=Pc();currentTimes={large:0,secondaryLarge:0,detail:0};previousTime=-1;constructor(e,t){this.material=new Rt({uniforms:{uUnderwater:{value:e},uDisturbance:{value:t},uResolution:{value:new ze(ke,He)},uTime:{value:0},uRippleCount:{value:0},uRipples:{value:this.rippleData},uRipplePhysics:{value:this.ripplePhysics},uRippleCurves:{value:this.rippleCurves},uColorTint:{value:new te},uClarity:{value:Pt.clarity},uShowCurrentEffect:{value:0},uLargeCellSize:{value:0},uLargeCurrentOpacity:{value:0},uSecondaryLargeCellSize:{value:0},uSecondaryLargeCurrentOpacity:{value:0},uDetailCellSize:{value:0},uDetailCurrentOpacity:{value:0},uLargeCurrentColor:{value:new te},uLargeCurrentCoreColor:{value:new te},uSecondaryLargeCurrentColor:{value:new te},uSecondaryLargeCurrentCoreColor:{value:new te},uDetailCurrentColor:{value:new te},uDetailCurrentCoreColor:{value:new te},uCurrentAmplitude:{value:0},uWaveDirectionA:{value:new ze},uWaveDirectionB:{value:new ze},uWaveDirectionC:{value:new ze},uWaveFrequency:{value:new O},uWaveSpeed:{value:new O},uWaveStrength:{value:new O},uLargeCurrentTime:{value:0},uSecondaryLargeCurrentTime:{value:0},uDetailCurrentTime:{value:0}},vertexShader:Ux,fragmentShader:Fx,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.mesh=new Ke(new An(2,2),this.material),this.mesh.frustumCulled=!1}resize(e,t){this.material.uniforms.uResolution.value.set(e,t)}refreshConfig(){this.targetAppearance=Pc()}update(e,t){this.updateCurrentAppearance(t);for(let o=0;o<cn;o+=1)this.ripplePhysics[o].set(1,0,0,0),this.rippleCurves[o].set(1,0,0,0);for(let o=0;o<Math.min(tr.length,cn);o+=1){let l=gn.types[tr[o]];this.ripplePhysics[o].set(Math.max(l.lifetime,.001),l.startRadius,l.expansionSpeed,l.distortion),this.rippleCurves[o].set(l.bandSharpness,l.fadeStart,l.strengthDecay,0)}let n=0;for(let o of e.ripples.instances){if(!o.alive||o.age<0||n>=lr)continue;let l=tr.indexOf(o.type);if(l<0||l>=cn)continue;let c=l*2+Math.min(1.999,Math.max(0,o.strength));this.rippleData[n].set(o.center.x,o.center.y,o.age,c),n+=1}this.material.uniforms.uTime.value=t,this.material.uniforms.uRippleCount.value=n,this.material.uniforms.uColorTint.value.copy(this.currentAppearance.colorTint),this.material.uniforms.uClarity.value=this.currentAppearance.clarity,this.material.uniforms.uShowCurrentEffect.value=Pt.showCurrentEffect?1:0,this.material.uniforms.uLargeCellSize.value=this.currentAppearance.largeCellSize,this.material.uniforms.uLargeCurrentOpacity.value=this.currentAppearance.largeCurrentOpacity,this.material.uniforms.uSecondaryLargeCellSize.value=this.currentAppearance.secondaryLargeCellSize,this.material.uniforms.uSecondaryLargeCurrentOpacity.value=this.currentAppearance.secondaryLargeCurrentOpacity,this.material.uniforms.uDetailCellSize.value=this.currentAppearance.detailCellSize,this.material.uniforms.uDetailCurrentOpacity.value=this.currentAppearance.detailCurrentOpacity,this.material.uniforms.uLargeCurrentColor.value.copy(this.currentAppearance.largeCurrentColor),this.material.uniforms.uLargeCurrentCoreColor.value.copy(this.currentAppearance.largeCurrentCoreColor),this.material.uniforms.uSecondaryLargeCurrentColor.value.copy(this.currentAppearance.secondaryLargeCurrentColor),this.material.uniforms.uSecondaryLargeCurrentCoreColor.value.copy(this.currentAppearance.secondaryLargeCurrentCoreColor),this.material.uniforms.uDetailCurrentColor.value.copy(this.currentAppearance.detailCurrentColor),this.material.uniforms.uDetailCurrentCoreColor.value.copy(this.currentAppearance.detailCurrentCoreColor);let[r,s,a]=Pt.currentDistortion.waves;this.material.uniforms.uCurrentAmplitude.value=Pt.currentDistortion.amplitude,this.material.uniforms.uWaveDirectionA.value.set(...r.direction),this.material.uniforms.uWaveDirectionB.value.set(...s.direction),this.material.uniforms.uWaveDirectionC.value.set(...a.direction),this.material.uniforms.uWaveFrequency.value.set(r.frequency,s.frequency,a.frequency),this.material.uniforms.uWaveSpeed.value.set(r.speed,s.speed,a.speed),this.material.uniforms.uWaveStrength.value.set(r.strength,s.strength,a.strength),this.material.uniforms.uLargeCurrentTime.value=this.currentTimes.large,this.material.uniforms.uSecondaryLargeCurrentTime.value=this.currentTimes.secondaryLarge,this.material.uniforms.uDetailCurrentTime.value=this.currentTimes.detail}updateCurrentAppearance(e){if(this.previousTime<0){for(let a of Ox)this.currentTimes[a]=e;this.previousTime=e;return}let t=Math.min(.1,Math.max(0,e-this.previousTime));this.previousTime=e;let n=1-Math.exp(-t*2.25),r=this.currentAppearance,s=this.targetAppearance;r.colorTint.lerp(s.colorTint,n),r.clarity+=(s.clarity-r.clarity)*n,r.largeCurrentColor.lerp(s.largeCurrentColor,n),r.largeCurrentCoreColor.lerp(s.largeCurrentCoreColor,n),r.secondaryLargeCurrentColor.lerp(s.secondaryLargeCurrentColor,n),r.secondaryLargeCurrentCoreColor.lerp(s.secondaryLargeCurrentCoreColor,n),r.detailCurrentColor.lerp(s.detailCurrentColor,n),r.detailCurrentCoreColor.lerp(s.detailCurrentCoreColor,n),r.largeCellSize+=(s.largeCellSize-r.largeCellSize)*n,r.largeCurrentOpacity+=(s.largeCurrentOpacity-r.largeCurrentOpacity)*n,r.largeCurrentSpeed+=(s.largeCurrentSpeed-r.largeCurrentSpeed)*n,r.secondaryLargeCellSize+=(s.secondaryLargeCellSize-r.secondaryLargeCellSize)*n,r.secondaryLargeCurrentOpacity+=(s.secondaryLargeCurrentOpacity-r.secondaryLargeCurrentOpacity)*n,r.secondaryLargeCurrentSpeed+=(s.secondaryLargeCurrentSpeed-r.secondaryLargeCurrentSpeed)*n,r.detailCellSize+=(s.detailCellSize-r.detailCellSize)*n,r.detailCurrentOpacity+=(s.detailCurrentOpacity-r.detailCurrentOpacity)*n,r.detailCurrentSpeed+=(s.detailCurrentSpeed-r.detailCurrentSpeed)*n,this.currentTimes.large+=t*r.largeCurrentSpeed,this.currentTimes.secondaryLarge+=t*r.secondaryLargeCurrentSpeed,this.currentTimes.detail+=t*r.detailCurrentSpeed}};var Bx=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,kx=`
  precision highp float;

  uniform sampler2D uScene;
  uniform float uTime;
  uniform vec3 uTint;
  uniform float uBrightness;
  uniform float uContrast;
  uniform float uSaturation;
  uniform float uVignette;
  uniform float uCloudStrength;
  uniform vec3 uLightColor;
  uniform float uLightStrength;
  uniform vec2 uLightDirection;
  varying vec2 vUv;

  void main() {
    vec3 color = texture2D(uScene, vUv).rgb;

    float cloudWave =
      sin(vUv.x * 5.2 + vUv.y * 2.1 + uTime * 0.035)
      + sin(vUv.x * 2.3 - vUv.y * 4.7 - uTime * 0.022)
      + sin((vUv.x + vUv.y) * 8.1 + uTime * 0.016);
    cloudWave = cloudWave / 6.0 + 0.5;
    color *= 1.0 - uCloudStrength * (0.055 + cloudWave * 0.075);

    color *= uTint * uBrightness;
    float luminance = dot(color, vec3(0.2126, 0.7152, 0.0722));
    color = mix(vec3(luminance), color, uSaturation);
    color = (color - 0.5) * uContrast + 0.5;

    vec2 centered = vUv - 0.5;
    float directionalLight = dot(centered, normalize(uLightDirection)) + 0.5;
    directionalLight = smoothstep(0.05, 0.95, directionalLight);
    color += uLightColor * directionalLight * uLightStrength;

    float edge = smoothstep(0.36, 0.76, length(centered * vec2(1.0, 1.3)));
    color *= 1.0 - edge * uVignette;
    gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
  }
`,Hx=["brightness","contrast","saturation","vignette","cloudStrength","lightStrength"];function Ic(i){return{tint:new te().setRGB(...i.tint),lightColor:new te().setRGB(...i.lightColor),lightDirection:new ze(...i.lightDirection),brightness:i.brightness,contrast:i.contrast,saturation:i.saturation,vignette:i.vignette,cloudStrength:i.cloudStrength,lightStrength:i.lightStrength}}var qo=class{mesh;material;current=Ic(ni(il));target=Ic(ni(il));previousTime=-1;constructor(e){this.material=new Rt({uniforms:{uScene:{value:e},uTime:{value:0},uTint:{value:this.current.tint},uBrightness:{value:this.current.brightness},uContrast:{value:this.current.contrast},uSaturation:{value:this.current.saturation},uVignette:{value:this.current.vignette},uCloudStrength:{value:this.current.cloudStrength},uLightColor:{value:this.current.lightColor},uLightStrength:{value:this.current.lightStrength},uLightDirection:{value:this.current.lightDirection}},vertexShader:Bx,fragmentShader:kx,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.mesh=new Ke(new An(2,2),this.material),this.mesh.frustumCulled=!1}setPreset(e){this.target=Ic(ni(e))}update(e){let t=this.previousTime<0?0:Math.min(.1,e-this.previousTime);this.previousTime=e;let n=1-Math.exp(-t*2.25);this.current.tint.lerp(this.target.tint,n),this.current.lightColor.lerp(this.target.lightColor,n),this.current.lightDirection.lerp(this.target.lightDirection,n);for(let r of Hx)this.current[r]+=(this.target[r]-this.current[r])*n;this.material.uniforms.uTime.value=e,this.material.uniforms.uBrightness.value=this.current.brightness,this.material.uniforms.uContrast.value=this.current.contrast,this.material.uniforms.uSaturation.value=this.current.saturation,this.material.uniforms.uVignette.value=this.current.vignette,this.material.uniforms.uCloudStrength.value=this.current.cloudStrength,this.material.uniforms.uLightStrength.value=this.current.lightStrength}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}};var Lc=72e3,Vx=18e3,Yo=new te(16777215),Gx=`
  varying float vStrength;
  void main() {
    vStrength = color.r;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Wx=`
  precision highp float;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vStrength;
  void main() {
    gl_FragColor = vec4(uColor, uOpacity * vStrength);
  }
`;function Xx(i){return new Rt({uniforms:{uColor:{value:new te(le.shadow.color)},uOpacity:{value:i}},vertexShader:Gx,fragmentShader:Wx,vertexColors:!0,transparent:!0,side:pt,depthTest:!1,depthWrite:!1,toneMapped:!1})}var Br=class{constructor(e,t,n=!1){this.geometry=e;this.values=new Float32Array(t),this.attribute=new gt(this.values,3),this.attribute.setUsage(fi),this.geometry.setAttribute("position",this.attribute),this.geometry.boundingSphere=new Un(new O(ke*.5,He*.5,0),Math.hypot(ke,He)),n&&(this.colorValues=new Float32Array(t),this.colorAttribute=new gt(this.colorValues,3),this.colorAttribute.setUsage(fi),this.geometry.setAttribute("color",this.colorAttribute))}geometry;values;attribute;colorValues;colorAttribute;cursor=0;previewOrigin=null;previewScale=1;reset(){this.cursor=0}setPreviewTransform(e,t=1){this.previewOrigin=e,this.previewScale=t}point(e,t=Yo){this.cursor+3>this.values.length||(this.values[this.cursor]=this.previewOrigin?ke*.5+(e.x-this.previewOrigin.x)*this.previewScale:e.x,this.values[this.cursor+1]=this.previewOrigin?He*.5+(e.y-this.previewOrigin.y)*this.previewScale:e.y,this.values[this.cursor+2]=0,this.colorValues&&(this.colorValues[this.cursor]=t.r,this.colorValues[this.cursor+1]=t.g,this.colorValues[this.cursor+2]=t.b),this.cursor+=3)}triangle(e,t,n,r=Yo){this.point(e,r),this.point(t,r),this.point(n,r)}line(e,t,n=Yo){this.point(e,n),this.point(t,n)}circle(e,t,n=Yo,r=12){for(let s=0;s<r;s+=1){let a=s/r*Math.PI*2,o=(s+1)/r*Math.PI*2;this.triangle(e,ae(e,se(Ct(a),t)),ae(e,se(Ct(o),t)),n)}}ellipse(e,t,n,r,s,a,o,l=10){let c=h=>{let d=1+Math.sin(h*3+o)*.08+Math.cos(h*2-o*.7)*.045;return ae(ae(e,se(t,Math.cos(h)*r*d)),se(n,Math.sin(h)*s*d))};for(let h=0;h<l;h+=1){let d=h/l*Math.PI*2,u=(h+1)/l*Math.PI*2;this.triangle(e,c(d),c(u),a)}}commit(){this.geometry.setDrawRange(0,this.cursor/3),this.attribute.clearUpdateRanges(),this.attribute.addUpdateRange(0,this.cursor),this.attribute.needsUpdate=!0,this.colorAttribute&&(this.colorAttribute.clearUpdateRanges(),this.colorAttribute.addUpdateRange(0,this.cursor),this.colorAttribute.needsUpdate=!0)}},Zo=class{canvas;renderer;bedScene=new fn;shadowScene=new fn;fishShadowScene=new fn;fishScene=new fn;surfaceScene=new fn;surfaceShadowScene=new fn;surfaceObjectScene=new fn;weatherScene=new fn;camera=new Ji(0,ke,0,He,-10,10);surfaceCamera=new ui;underwaterTarget;compositeTarget;pondBed;surfaceDisturbance=new Go;waterSurface;weather;tinyFishRenderer=new Wo;duckweed=new Bo;lotusLeaves=new Ho;butterflies=new No;fishShadowMaterial=Xx(1);shadowTriangles;outerTriangles;bodyTriangles;outlineLines;appearances=Array.from({length:Tn},(e,t)=>Es(t));depthAppearances=Array.from({length:Tn},(e,t)=>Es(t));shadowStrengthColor=new te;targetFishShadowColor=new te(le.shadow.color);previousAppearanceTime=-1;currentVisualDepth=0;previewFamilyIndex=null;constructor(e){this.canvas=e,this.renderer=new Po({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.setSize(ke,He,!1),this.renderer.setClearColor(0,1),this.renderer.outputColorSpace=sn,this.underwaterTarget=new Vt(ke,He,{minFilter:Et,magFilter:Et,depthBuffer:!1,stencilBuffer:!1}),this.underwaterTarget.texture.generateMipmaps=!1,this.compositeTarget=new Vt(ke,He,{minFilter:Et,magFilter:Et,depthBuffer:!1,stencilBuffer:!1}),this.compositeTarget.texture.generateMipmaps=!1,this.pondBed=new zo,this.waterSurface=new Xo(this.underwaterTarget.texture,this.surfaceDisturbance.texture),this.weather=new qo(this.compositeTarget.texture),this.bedScene.add(this.pondBed.mesh),this.shadowScene.add(this.lotusLeaves.shadowGroup,this.tinyFishRenderer.shadowGroup),this.fishScene.add(this.tinyFishRenderer.group),this.surfaceScene.add(this.waterSurface.mesh),this.surfaceShadowScene.add(this.duckweed.shadowGroup,this.butterflies.shadowGroup),this.surfaceObjectScene.add(this.duckweed.group,this.lotusLeaves.group,this.butterflies.group),this.weatherScene.add(this.weather.mesh);let t=new ht,n=new ht,r=new ht,s=new ht;t.name="fish shadows",n.name="fish silhouettes",r.name="fish markings",s.name="fish debug lines",this.shadowTriangles=new Br(t,Lc,!0),this.outerTriangles=new Br(n,Lc,!0),this.bodyTriangles=new Br(r,Lc,!0),this.outlineLines=new Br(s,Vx,!0);let a=new Ut({vertexColors:!0,side:pt,depthTest:!1,depthWrite:!1,toneMapped:!1}),o=new Ut({vertexColors:!0,side:pt,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=new Jn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),c=new Ke(t,this.fishShadowMaterial),h=new Ke(n,a),d=new Ke(r,o),u=new hi(s,l);c.frustumCulled=!1,h.frustumCulled=!1,d.frustumCulled=!1,u.frustumCulled=!1,h.renderOrder=1,d.renderOrder=2,u.renderOrder=3,this.fishShadowScene.add(c),this.fishScene.add(h,d,u)}refreshConfig(){for(let e of["koi","koi-palettes","tiny-fish","pond-bed","water","lotus","duckweed","butterflies"])this.refreshSection(e)}refreshSection(e){switch(e){case"koi":this.targetFishShadowColor.setHex(le.shadow.color),this.refreshFishAppearances();break;case"koi-palettes":case"koi-patterns":this.refreshFishAppearances();break;case"tiny-fish":this.tinyFishRenderer.refreshConfig();break;case"pond-bed":this.pondBed.refreshConfig();break;case"water":this.waterSurface.refreshConfig();break;case"lotus":this.lotusLeaves.refreshConfig();break;case"duckweed":case"duckweed-patches":this.duckweed.refreshConfig();break;case"butterflies":this.butterflies.refreshConfig(!0);break;case"butterfly-spawns":this.butterflies.refreshConfig();break;default:break}}refreshFishAppearances(){for(let e=0;e<this.appearances.length;e+=1)this.appearances[e]=Es(e),this.depthAppearances[e]=Es(e)}resize(e,t,n,r){this.renderer.setSize(e,t,!1),this.underwaterTarget.setSize(e,t),this.compositeTarget.setSize(e,t),this.camera.right=e,this.camera.bottom=t,this.camera.updateProjectionMatrix(),this.pondBed.resize(e,t),this.surfaceDisturbance.resize(e,t),this.waterSurface.resize(e,t),this.butterflies.resize(e/n,t/r)}dispose(){this.underwaterTarget.dispose(),this.compositeTarget.dispose(),this.surfaceDisturbance.dispose(),this.fishShadowMaterial.dispose(),this.weather.dispose(),this.renderer.dispose()}setWeatherPreset(e){this.weather.setPreset(e)}setPreviewFamily(e){this.previewFamilyIndex=e}draw(e,t,n){if(this.previousAppearanceTime>=0){let o=Math.min(.1,Math.max(0,t-this.previousAppearanceTime)),l=1-Math.exp(-o*2.25);this.fishShadowMaterial.uniforms.uColor.value.lerp(this.targetFishShadowColor,l)}this.previousAppearanceTime=t,this.shadowTriangles.reset(),this.outerTriangles.reset(),this.bodyTriangles.reset(),this.outlineLines.reset();let r=this.previewFamilyIndex,s=0;if(r!==null){for(let o=0;o<e.count;o+=1)if(o%zr.length===r&&(o+1)%le.tinyEvery!==0){s=o;break}}let a=r===null?null:e.fish[s].position;for(let o of[this.shadowTriangles,this.outerTriangles,this.bodyTriangles,this.outlineLines])o.setPreviewTransform(a,r===null?1:1.6);for(let o=0;o<e.count;o+=1){if(r!==null&&o!==s)continue;let l=e.fish[o];this.buildRenderSpine(l);let c=r??o,h=this.depthAppearances[c];this.updateDepthAppearance(l,this.appearances[c],h),this.drawKoi(l,h),n&&this.drawDebug(l,h)}this.shadowTriangles.commit(),this.outerTriangles.commit(),this.bodyTriangles.commit(),this.outlineLines.commit(),this.tinyFishRenderer.group.visible=r===null,this.tinyFishRenderer.shadowGroup.visible=r===null,r===null&&this.tinyFishRenderer.update(e.tinyFish),this.pondBed.update(t),this.surfaceDisturbance.render(this.renderer,e,t,r===null?null:s),this.waterSurface.update(e,t),this.duckweed.update(t,e.ripples),this.lotusLeaves.update(t),this.butterflies.update(t),this.renderer.setRenderTarget(this.underwaterTarget),this.renderer.clear(),this.renderer.autoClear=!1,this.renderer.render(this.bedScene,this.camera),this.renderer.render(this.shadowScene,this.camera),this.renderer.render(this.fishShadowScene,this.camera),this.renderer.render(this.fishScene,this.camera),this.renderer.autoClear=!0,this.renderer.setRenderTarget(this.compositeTarget),this.renderer.clear(),this.renderer.render(this.surfaceScene,this.surfaceCamera),this.renderer.autoClear=!1,this.renderer.render(this.surfaceShadowScene,this.camera),this.renderer.render(this.surfaceObjectScene,this.camera),this.renderer.autoClear=!0,this.weather.update(t),this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.weatherScene,this.surfaceCamera)}buildRenderSpine(e){e.renderSpine[0]={...e.spine[0]};for(let t=1;t<It;t+=1){let n=t/(It-1),r=Math.max(0,t-1),s=Math.min(It-1,t+1),a=st(Tt(e.spine[r],e.spine[s]),Ct(e.heading)),o=mn(a),l=Math.pow(n,1.72),c=Math.sin(e.swimPhase-n*6.1)*e.bodyWidth*1.15*l*(.08+e.tailEffort*.92);e.renderSpine[t]=ae(e.spine[t],se(o,c))}}widthAt(e,t){let n=t/(It-1),r=n<.18?.73+n/.18*.27:Math.pow(Math.max(0,1-(n-.18)/.82),.72);return Math.max(.7,e.bodyWidth*r)}visualDepth(e){let t=Math.max(le.depth.visualEnd-le.depth.visualStart,.001),n=Math.max(0,Math.min(1,(e-le.depth.visualStart)/t));return n*n*(3-2*n)}updateDepthAppearance(e,t,n){let r=this.visualDepth(e.depth);this.applyDepthColor(t.base,n.base,r),this.applyDepthColor(t.accent,n.accent,r),this.applyDepthColor(t.marking,n.marking,r),this.applyDepthColor(t.fin,n.fin,r),this.applyDepthColor(t.eye,n.eye,r)}applyDepthColor(e,t,n){let r=1+(le.depth.deepBrightness-1)*n,s=1+(le.depth.deepSaturation-1)*n,a=e.r*.2126+e.g*.7152+e.b*.0722,[o,l,c]=le.depth.deepWaterTint;t.setRGB((a+(e.r-a)*s)*r*(1+(o-1)*n),(a+(e.g-a)*s)*r*(1+(l-1)*n),(a+(e.b-a)*s)*r*(1+(c-1)*n))}addShadowTriangle(e,t,n){let r={x:le.shadow.offset.x+le.shadow.depthOffset.x*this.currentVisualDepth,y:le.shadow.offset.y+le.shadow.depthOffset.y*this.currentVisualDepth},s=le.shadow.surfaceOpacity+(le.shadow.deepOpacity-le.shadow.surfaceOpacity)*this.currentVisualDepth;this.shadowStrengthColor.setRGB(s,s,s),this.shadowTriangles.triangle(ae(e,r),ae(t,r),ae(n,r),this.shadowStrengthColor)}addShadowCircle(e,t){let n={x:le.shadow.offset.x+le.shadow.depthOffset.x*this.currentVisualDepth,y:le.shadow.offset.y+le.shadow.depthOffset.y*this.currentVisualDepth},r=le.shadow.surfaceOpacity+(le.shadow.deepOpacity-le.shadow.surfaceOpacity)*this.currentVisualDepth;this.shadowStrengthColor.setRGB(r,r,r),this.shadowTriangles.circle(ae(e,n),t,this.shadowStrengthColor)}silhouetteTriangle(e,t,n,r){this.addShadowTriangle(e,t,n),this.outerTriangles.triangle(e,t,n,r)}silhouetteCircle(e,t,n){this.addShadowCircle(e,t),this.outerTriangles.circle(e,t,n)}drawKoi(e,t){this.currentVisualDepth=this.visualDepth(e.depth);let n=[],r=[];for(let De=0;De<It;De+=1){let X=Math.max(0,De-1),j=Math.min(It-1,De+1),ge=st(Tt(e.renderSpine[X],e.renderSpine[j]),Ct(e.heading)),Ne=mn(ge),ve=this.widthAt(e,De);n[De]=ae(e.renderSpine[De],se(Ne,ve)),r[De]=ae(e.renderSpine[De],se(Ne,-ve))}let s=3,a=4,o=6,l=st(Tt(e.renderSpine[a-1],e.renderSpine[a+1]),Ct(e.heading)),c=mn(l),h=e.gulpAnimation/Math.max(le.feeding.animationDurationSeconds,.001),d=Math.sin(Math.PI*h)*.85,u=(e.state===2?1:e.state===4?.85:.45)+d,p=.82+u*.25*Math.sin(e.swimPhase*.64+e.phaseOffset),x=e.bodyWidth*(.55+u*.25)*p,S=ae(ae(n[a],se(c,x)),se(l,-e.bodyWidth*.22)),m=ae(ae(r[a],se(c,-x)),se(l,-e.bodyWidth*.22));this.silhouetteTriangle(n[s],S,n[o],t.fin),this.silhouetteTriangle(r[s],r[o],m,t.fin);let f=7,E=8,C=9,_=st(Tt(e.renderSpine[E-1],e.renderSpine[E+1]),Ct(e.heading)),b=mn(_),M=e.bodyWidth*(.28+.05*p),A=ae(n[E],se(b,M)),v=ae(r[E],se(b,-M));this.silhouetteTriangle(n[f],A,n[C],t.fin),this.silhouetteTriangle(r[f],r[C],v,t.fin);for(let De=It-2;De>=0;De-=1)this.silhouetteTriangle(n[De],r[De],r[De+1],t.base),this.silhouetteTriangle(n[De],r[De+1],n[De+1],t.base);let T=st(Tt(e.renderSpine[0],e.renderSpine[1]),Ct(e.heading)),L=mn(T),N=ae(e.renderSpine[0],se(T,e.bodyWidth*.43)),z=this.widthAt(e,0)*.72,V=ae(N,se(L,z)),D=ae(N,se(L,-z));this.silhouetteTriangle(n[0],V,D,t.base),this.silhouetteTriangle(n[0],D,r[0],t.base),this.silhouetteCircle(N,Math.max(1,z*.72),t.base);let H=It-1,J=st(Tt(e.renderSpine[H-1],e.renderSpine[H]),Ct(e.heading)),Z=mn(J),re=se(J,-1),q=e.bodyWidth*(.58+.08*Math.sin(e.swimPhase-.8)),ee=ae(ae(e.renderSpine[H],se(re,e.bodyWidth*1.38)),se(Z,q)),ne=ae(ae(e.renderSpine[H],se(re,e.bodyWidth*1.38)),se(Z,-q)),Ie=ae(e.renderSpine[H],se(re,e.bodyWidth*.86));this.silhouetteTriangle(e.renderSpine[H],ee,Ie,t.fin),this.silhouetteTriangle(e.renderSpine[H],Ie,ne,t.fin);for(let[De,X]of Qu(t).entries()){let j=X.position*(It-1),ge=Math.min(It-2,Math.floor(j)),Ne=j-ge,ve=Uo(e.renderSpine[ge],e.renderSpine[ge+1],Ne),We=Math.max(0,ge-1),Dt=Math.min(It-1,ge+2),Xe=st(Tt(e.renderSpine[We],e.renderSpine[Dt]),Ct(e.heading)),et=mn(Xe),dt=this.widthAt(e,ge)*(1-Ne)+this.widthAt(e,ge+1)*Ne,Je=ae(ve,se(et,dt*X.offset)),_t=X.color==="accent"?t.accent:t.marking;this.bodyTriangles.ellipse(Je,Xe,et,e.bodyLength*X.length,dt*X.width,_t,De*1.73+X.position*5.1)}let Ce=ae(e.renderSpine[0],se(T,e.bodyWidth*.08)),ut=this.widthAt(e,0)*.58,$e=Math.max(.58,e.bodyWidth*.11);this.bodyTriangles.circle(ae(Ce,se(L,ut)),$e,t.eye,6),this.bodyTriangles.circle(ae(Ce,se(L,-ut)),$e,t.eye,6)}drawDebug(e,t){for(let n=0;n<It-1;n+=1)this.outlineLines.line(e.renderSpine[n],e.renderSpine[n+1],t.eye)}};function td(){let i=null;return{shouldRender(e,t){if(t===null||i===null)return i=e,!0;let n=1e3/t,r=e-i;if(r<n-1)return!1;if(r>250)i=e;else{let s=Math.max(1,Math.floor((r+1)/n));i+=s*n}return!0}}}var Dc=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],Nc=i=>new te().setRGB(...Dc(i)).getHex(),kr=i=>i.map(e=>Object.fromEntries(Object.entries(e).map(([t,n])=>[t,Nc(n)]))),Ps=Nc(8222392);function Uc(){let i=[[["pond-bed","deepColor"],Dc(13222898)],[["pond-bed","shallowColor"],Dc(12835827)],[["pond-bed","speckColor"],[.05,.05,.03]],[["pond-bed","verticalTone"],1],[["pond-bed","edgeDarkening"],.08],[["water","colorTint"],[1,1,1]],[["water","largeCurrentColor"],[.09,.03,.01]],[["water","largeCurrentCoreColor"],[.07,.06,.02]],[["water","detailCurrentColor"],[.05,.05,.02]],[["water","detailCurrentCoreColor"],[.09,.08,.03]],[["koi-palettes"],kr([{base:16775924,accent:15699888,marking:8222392,fin:16770798},{base:16775408,accent:16033660,marking:9406166,fin:16771544},{base:16775927,accent:10459101,marking:6116997,fin:15328763},{base:16505231,accent:16101507,marking:14914410,fin:16640697},{base:16775924,accent:15233423,marking:8222392,fin:16770798},{base:16370137,accent:16774391,marking:15306672,fin:16638442}])],[["koi","eyeColor"],Nc(3814992)],[["koi","shadow","color"],Ps],[["koi","depth","deepBrightness"],.92],[["koi","depth","deepWaterTint"],[.88,.88,1.02]],[["tiny-fish","shadow","color"],Ps],[["tiny-fish","palettes"],kr([{body:16236655,light:16638887,accent:15900794,fin:16371855,eye:4867424},{body:8366566,light:11849973,accent:8226518,fin:10273008,eye:3814992},{body:15634354,light:16368084,accent:16238991,fin:16033987,eye:4863312},{body:10459101,light:13091315,accent:15634354,fin:11906794,eye:3814992}])],[["lotus","shadow","color"],Ps],[["lotus","shadow","opacity"],.38],[["lotus","leafPalettes"],kr([{base:11129526,light:12837830,shade:9289120,vein:7973519,center:9946793},{base:12048821,light:13691336,shade:10143394,vein:8696721,center:10866349}])],[["lotus","flowerPalettes"],kr([{outerPetal:15703482,innerPetal:16171990,petalLight:16773365,center:16507040,centerDark:15709039},{outerPetal:16035983,innerPetal:16372667,petalLight:16774122,center:16507040,centerDark:15709039}])],[["duckweed","shadow","color"],Ps],[["duckweed","palettes"],kr([{base:11721904,light:13626307,shade:9815708,center:15136210},{base:12640952,light:14348492,shade:10669988,center:15661274}])],[["butterflies","shadow","color"],Ps],[["butterflies","palettes"],kr([{wing:16236682,wingLight:16638133,accent:10459101,body:6116976},{wing:9681134,wingLight:13032692,accent:8226518,body:4867424},{wing:15768250,wingLight:16370651,accent:12742799,body:6112608},{wing:16507040,wingLight:16773320,accent:15709039,body:6116976}])]],e=(t,n)=>{Array.isArray(n)&&typeof n[0]=="object"?n.forEach((r,s)=>Object.entries(r).forEach(([a,o])=>Wn.set([...t,s,a],o))):Wn.set(t,n)};for(let[t,n]of i){e(t,n);let r=JSON.stringify(Wn.get(t),(s,a)=>s==="name"?void 0:a);r!==JSON.stringify(n)&&console.warn("Pond color not applied:",t.join("."),r)}Object.assign(ni("moonlight"),{tint:[.6,.54,.78],brightness:.76,contrast:1,saturation:1.1,vignette:.25,cloudStrength:.1,lightColor:[.7,.55,.9],lightStrength:.05})}var Ko=class{fish=[];ranges=[];random=new Fi(1369960796);callPoint=xt();constructor(){this.reset()}reset(){this.fish.length=0,this.ranges.length=0,this.random.state=1369960796;for(let[e,t]of nh.entries()){let n=this.fish.length,r=ii(t.x,t.y);for(let s=0;s<t.count;s+=1){let a=this.random.range(0,Math.PI*2),o=Math.sqrt(this.random.unit()),l=xt(r.x+Math.cos(a)*t.spreadX*o,r.y+Math.sin(a)*t.spreadY*o),c=t.heading+this.random.range(-.34,.34),h=this.random.range(Oe.bodyLength[0],Oe.bodyLength[1])*t.sizeScale,d=this.random.range(Oe.cruiseSpeed[0],Oe.cruiseSpeed[1])*t.speedScale;this.fish.push({position:l,velocity:se(Ct(c),d),bodyLength:h,bodyWidth:h*this.random.range(Oe.bodyWidthRatio[0],Oe.bodyWidthRatio[1]),tailPhase:this.random.range(0,Math.PI*2),phase:this.random.range(0,Math.PI*2),palette:t.palette,schoolIndex:e,cruiseSpeed:d,fleeDelay:-1,fleeTime:0,fleeDuration:Oe.flee.duration[0]})}this.ranges.push({start:n,count:t.count,phase:this.random.range(0,Math.PI*2),setting:t})}}refreshConfig(){let e=new Map;for(let[t,n]of this.ranges.entries())for(let r=0;r<n.count;r+=1)e.set(`${t}:${r}`,this.fish[n.start+r]);this.reset();for(let t of this.ranges)for(let n=0;n<t.count;n+=1){let r=this.fish[t.start+n],s=e.get(`${r.schoolIndex}:${n}`);s&&(r.position={...s.position},r.velocity={...s.velocity},r.tailPhase=s.tailPhase,r.phase=s.phase,r.fleeDelay=s.fleeDelay,r.fleeTime=s.fleeTime,r.fleeDuration=s.fleeDuration)}}resize(e,t){for(let n of this.fish)n.position.x*=e,n.position.y*=t;this.callPoint.x*=e,this.callPoint.y*=t}shiftSchool(e,t,n){for(let r of this.fish)r.schoolIndex===e&&(r.position.x+=t,r.position.y+=n)}fleeFrom(e){this.callPoint={...e};let t=Math.min(Oe.visibleSchoolCount,this.ranges.length);for(let n of this.fish){if(n.schoolIndex>=t)continue;let r=ti(Tt(n.position,e));r>Oe.flee.reactionRadius||(n.fleeDelay=r/Oe.flee.propagationSpeed+this.random.range(0,Oe.flee.randomDelay),n.fleeTime=0,n.fleeDuration=this.random.range(Oe.flee.duration[0],Oe.flee.duration[1]))}}update(e,t){let n=Math.min(Oe.visibleSchoolCount,this.ranges.length);for(let r=0;r<n;r+=1)this.updateSchool(this.ranges[r],e,t)}updateSchool(e,t,n){let r=xt(),s=xt();for(let o=e.start;o<e.start+e.count;o+=1)r=ae(r,this.fish[o].position),s=ae(s,this.fish[o].velocity);r=se(r,1/e.count),s=se(s,1/e.count);let a=st(s,Ct(e.setting.heading));for(let o=e.start;o<e.start+e.count;o+=1){let l=this.fish[o];if(l.fleeDelay>=0&&(l.fleeDelay-=t,l.fleeDelay<=0)){l.fleeDelay=-1,l.fleeTime=l.fleeDuration;let V=st(Tt(l.position,this.callPoint),a);l.velocity=ae(l.velocity,se(V,Oe.flee.initialImpulse))}let c=xt(),h=xt(),d=xt(),u=0;for(let V=e.start;V<e.start+e.count;V+=1){if(V===o)continue;let D=Tt(l.position,this.fish[V].position),H=ti(D);H<=.001||H>=Oe.neighbourRadius||(u+=1,d=ae(d,this.fish[V].position),h=ae(h,st(this.fish[V].velocity)),H<Oe.separationRadius&&(c=ae(c,se(st(D),(Oe.separationRadius-H)/Oe.separationRadius))))}let p=st(l.velocity,a);u>0?(d=st(Tt(se(d,1/u),l.position),a),h=st(h,a)):(d=st(Tt(r,l.position),a),h=a);let x=st(Tt(l.position,r),p),S=se(mn(x),e.setting.swirlDirection),m=Math.atan2(p.y,p.x)+Math.sin(n*.62+l.phase+e.phase)*.58+Math.sin(n*.19+l.phase*1.7)*.31,f=ae(se(p,.82),se(Ct(m),Oe.wanderStrength));f=ae(f,se(d,Oe.cohesionStrength)),f=ae(f,se(h,Oe.alignmentStrength)),f=ae(f,se(c,Oe.separationStrength)),f=ae(f,se(S,Oe.swirlStrength));let E=xt(),C=Oe.edgeMargin;l.position.x<C&&(E.x+=(C-l.position.x)/C),l.position.x>ke-C&&(E.x-=(l.position.x-(ke-C))/C),l.position.y<C&&(E.y+=(C-l.position.y)/C),l.position.y>He-C&&(E.y-=(l.position.y-(He-C))/C);let _=l.cruiseSpeed*(1+Math.sin(n*.83+l.phase)*Oe.speedVariation);if(l.fleeTime>0){l.fleeTime=Math.max(0,l.fleeTime-t);let V=st(Tt(l.position,this.callPoint),p),D=st(Tt(r,this.callPoint),V);f=ae(se(V,Oe.flee.directionStrength),se(D,Oe.flee.schoolingStrength)),f=ae(f,se(h,Oe.flee.schoolingStrength)),f=ae(f,se(c,Oe.separationStrength)),_=this.random.range(Oe.flee.speed[0],Oe.flee.speed[1])}f=ae(f,se(E,Oe.edgeStrength));let b=st(f,p),M=Math.atan2(l.velocity.y,l.velocity.x),A=Math.atan2(b.y,b.x),v=on(Or(A-M),-Oe.maximumTurnRate*t,Oe.maximumTurnRate*t),T=Ct(M+v),L=1-Math.exp(-Oe.steeringResponse*t),N=ti(l.velocity),z=N+(_-N)*L;l.velocity=se(T,z),l.position=ae(l.position,se(l.velocity,t)),l.tailPhase+=(4.4+z*.16)*t}}};var Jo=class{fish=Array.from({length:Tn},()=>new ko);ripples=new Fo;tinyFish=new Ko;count=le.initialCount;targetActive=!1;random=new Fi;target=xt(ke*.5,He*.5);targetAge=0;constructor(){this.fish.forEach((e,t)=>e.reset(t,this.random))}setCount(e){this.count=on(Math.round(e),1,Tn)}updateBodyProportions(e){let t=n=>(n[0]+n[1])*.5;for(let[n,r]of this.fish.entries()){let s=n%e.tinyEvery===e.tinyEvery-1,a=n%le.tinyEvery===le.tinyEvery-1,o=t(s?e.tinyLength:e.regularLength),l=t(a?le.tinyLength:le.regularLength),c=t(s?e.tinyWidthRatio:e.regularWidthRatio),h=t(a?le.tinyWidthRatio:le.regularWidthRatio),d=l/Math.max(o,.001);r.bodyLength*=d,r.bodyWidth*=d*h/Math.max(c,.001)}}resize(e,t){for(let n of this.fish){let r=n.position.x*e,s=n.position.y*t,a=r-n.position.x,o=s-n.position.y;n.position.x=r,n.position.y=s;for(let l of n.spine)l.x+=a,l.y+=o;for(let l of n.renderSpine)l.x+=a,l.y+=o}this.target.x*=e,this.target.y*=t,this.tinyFish.resize(e,t);for(let n of this.ripples.instances)n.center.x*=e,n.center.y*=t}reset(){this.random.state=12648430,this.fish.forEach((e,t)=>e.reset(t,this.random)),this.tinyFish.reset(),this.ripples.reset(),this.targetActive=!1}setRainIntensity(e){this.ripples.setRainIntensity(e)}callTo(e){this.target={...e},this.targetActive=!0,this.targetAge=0;for(let t=0;t<this.count;t+=1){let n=this.fish[t],r=le.callResponse,s=ti(Tt(n.position,e)),a=Math.pow(on(s/r.distanceAtMaximumDelay,0,1),r.distanceExponent);n.callDelay=r.minimumDelaySeconds+a*r.maximumDistanceDelaySeconds+this.random.range(0,r.randomJitterSeconds)+(1-n.reactivity)*r.temperamentDelaySeconds,n.respondedToCall=!1,n.callResponseAge=0}this.tinyFish.fleeFrom(e),this.ripples.trigger("touch",e)}scatter(){for(let e=0;e<this.count;e+=1){let t=this.fish[e];t.heading+=this.random.range(-1.35,1.35),t.speed=t.maximumSpeed,t.angularVelocity+=this.random.range(-2,2),this.enterState(t,3)}this.targetActive=!1}update(e,t){this.targetAge+=e,this.targetActive&&this.targetAge>le.callResponse.targetLifetimeSeconds&&(this.targetActive=!1);let n=[],r=[];for(let s=0;s<this.count;s+=1){let a=this.fish[s];a.callDelay=Math.max(0,a.callDelay-e),this.targetActive&&a.respondedToCall&&(a.callResponseAge+=e),this.targetActive&&a.callDelay<=0&&!a.respondedToCall&&(a.respondedToCall=!0,a.callResponseAge=0,a.targetDepth=le.depth.callRiseDepth,a.depthTransitionRate=3/Math.max(le.depth.callRiseSeconds,.1),this.enterState(a,3)),this.updateNaturalState(a,e),this.updateDepth(a,e),this.updateFeeding(a,e),n[s]=this.steeringFor(s,t),r[s]=this.desiredSpeedFor(s)}for(let s=0;s<this.count;s+=1){let a=this.fish[s];this.integrate(a,n[s],r[s],e)}this.tinyFish.update(e,t),this.ripples.update(e)}updateDepth(e,t){if(e.depthStateAge+=t,!(this.targetActive&&e.respondedToCall)&&e.depthStateAge>=e.depthStateDuration){e.depthStateAge=0,this.behaviorUnit(e)<le.depth.changeProbability&&(e.inDeepPeriod=!e.inDeepPeriod);let r=e.inDeepPeriod?le.depth.deepRange:le.depth.shallowRange,s=e.inDeepPeriod?le.depth.deepDurationSeconds:le.depth.surfaceDurationSeconds;e.targetDepth=this.behaviorRange(e,r[0],r[1]),e.depthStateDuration=this.behaviorRange(e,s[0],s[1]);let a=this.behaviorRange(e,le.depth.transitionSeconds[0],le.depth.transitionSeconds[1]);e.depthTransitionRate=3/Math.max(a,.1)}e.depth+=(e.targetDepth-e.depth)*(1-Math.exp(-e.depthTransitionRate*t))}updateFeeding(e,t){if(e.gulpAnimation=Math.max(0,e.gulpAnimation-t),e.gulpCountdown-=t,e.gulpCountdown>0)return;let n=e.state===2||e.state===1||e.state===0,r=this.targetActive&&e.respondedToCall;if(!(n&&!r&&e.depth<=le.feeding.eligibleDepth&&e.speed<=e.cruiseSpeed*le.feeding.eligibleSpeedFraction)){e.gulpCountdown=this.behaviorRange(e,le.feeding.retryDelaySeconds[0],le.feeding.retryDelaySeconds[1]);return}let a=Math.cos(e.heading),o=Math.sin(e.heading),l=e.bodyWidth*le.feeding.mouthForwardOffset;this.ripples.trigger("mouth",{x:e.position.x+a*l,y:e.position.y+o*l}),e.gulpAnimation=le.feeding.animationDurationSeconds,e.gulpCountdown=this.behaviorRange(e,le.feeding.intervalSeconds[0],le.feeding.intervalSeconds[1])}behaviorUnit(e){let t=e.behaviorRng>>>0;return t^=t<<13,t^=t>>>17,t^=t<<5,e.behaviorRng=t>>>0,(e.behaviorRng&16777215)/16777216}behaviorRange(e,t,n){return t+(n-t)*this.behaviorUnit(e)}enterState(e,t){switch(e.state=t,e.stateAge=0,t){case 0:e.stateDuration=this.behaviorRange(e,1.7,5.2);break;case 1:e.stateDuration=this.behaviorRange(e,.7,2.1);break;case 2:e.stateDuration=this.behaviorRange(e,.65,3.1);break;case 3:e.stateDuration=this.behaviorRange(e,.32,.92);break;case 4:{e.stateDuration=this.behaviorRange(e,.3,.78);let n=this.behaviorUnit(e)<.5?-1:1;e.pivotHeading=Or(e.heading+n*this.behaviorRange(e,.85,2.35));break}}}updateNaturalState(e,t){if(e.stateAge+=t,e.stateAge<e.stateDuration)return;let n=this.behaviorUnit(e);switch(e.state){case 0:n<.25?this.enterState(e,1):n<.43?this.enterState(e,2):n<.61?this.enterState(e,4):n<.72?this.enterState(e,3):this.enterState(e,0);break;case 1:n<.38?this.enterState(e,2):n<.72?this.enterState(e,0):n<.9?this.enterState(e,4):this.enterState(e,3);break;case 2:n<.34?this.enterState(e,4):n<.55?this.enterState(e,3):this.enterState(e,0);break;case 3:this.enterState(e,1);break;case 4:this.enterState(e,n<.38?3:0);break}}steeringFor(e,t){let n=this.fish[e],r=Ct(n.heading),s=se(r,.95);if(n.state===4)s=se(Ct(n.pivotHeading),4.7);else if(n.state!==2){let u=Math.sin(t*.29+n.wanderSeed)*.7+Math.sin(t*.113+n.wanderSeed*1.73)*.45;s=ae(s,se(Ct(n.heading+u),.62))}let a=xt(),o=xt(),l=xt(),c=0;for(let u=0;u<this.count;u+=1){if(u===e)continue;let p=Tt(n.position,this.fish[u].position),x=ti(p);x>.001&&x<37&&(c+=1,l=ae(l,this.fish[u].position),o=ae(o,st(this.fish[u].velocity)),x<14&&(a=ae(a,se(st(p),(14-x)/14))))}c>0&&(l=st(Tt(se(l,1/c),n.position),r),o=st(o,r),s=ae(s,se(l,.25)),s=ae(s,se(o,.42)),s=ae(s,se(a,2.8)));let h=32,d=xt();if(n.position.x<h&&(d.x+=(h-n.position.x)/h),n.position.x>ke-h&&(d.x-=(n.position.x-(ke-h))/h),n.position.y<h&&(d.y+=(h-n.position.y)/h),n.position.y>He-h&&(d.y-=(n.position.y-(He-h))/h),s=ae(s,se(d,4.8)),this.targetActive&&n.callDelay<=0){let u=Tt(this.target,n.position);if(ti(u)>13){let x=n.callResponseAge<le.callResponse.chaseBoostSeconds?3.35:2.45;s=ae(s,se(st(u),x))}else{let x=st(u,r);s=ae(s,se(mn(x),2.2)),s=ae(s,se(x,-.5))}}return st(s,r)}desiredSpeedFor(e){let t=this.fish[e],n=le.callResponse.chaseBoostSeconds;if(this.targetActive&&t.respondedToCall&&t.callResponseAge<n){let a=1-on(t.callResponseAge/n,0,1);return t.maximumSpeed*(le.callResponse.chaseSpeedMultiplier+a*le.callResponse.initialExtraSpeedMultiplier)}let s=t.cruiseSpeed;if(this.targetActive&&t.callDelay<=0){let a=ti(Tt(this.target,t.position)),o=on(a/105,.2,1);s=t.cruiseSpeed+(t.maximumSpeed-t.cruiseSpeed)*o}switch(t.state){case 0:return s;case 1:return s*.28;case 2:return 0;case 3:return t.maximumSpeed*1.08;case 4:return t.cruiseSpeed*.16}}integrate(e,t,n,r){let s=Math.atan2(t.y,t.x),a=Or(s-e.heading),o=e.state===4,l=o?2.65:1,c=o?2.15:3.8,h=a*e.turnStrength*l-e.angularVelocity*c;e.angularVelocity+=h*r;let d=o?4.35:2.25;e.angularVelocity=on(e.angularVelocity,-d,d),e.heading=Or(e.heading+e.angularVelocity*r);let u=1.65,p=.62;switch(e.state){case 0:break;case 1:u=1.05,p=.16;break;case 2:u=3.6,p=.05;break;case 3:u=6.4,p=1.22;break;case 4:u=4.2,p=1;break}e.speed+=(n-e.speed)*(1-Math.exp(-u*r)),e.tailEffort+=(p-e.tailEffort)*(1-Math.exp(-4.5*r)),e.velocity=se(Ct(e.heading),e.speed),e.position=ae(e.position,se(e.velocity,r));let x=.45+e.speed/e.maximumSpeed*4.6+e.tailEffort*.9;e.swimPhase+=x*r,e.spine[0]={...e.position};let S=e.bodyLength/(It-1);for(let m=1;m<It;m+=1){let f=se(Ct(e.heading),-1),E=st(Tt(e.spine[m],e.spine[m-1]),f),C=ae(e.spine[m-1],se(E,S)),b=.94-m/(It-1)*.17;e.spine[m]=Uo(e.spine[m],C,b)}}};var nd={"koi:count":{run:(i,e)=>i.school.setCount(e.live.koi.initialCount)},"koi:body":{run:(i,e,t)=>{let n=e.live.koi,s=t.find(o=>o.path.length===1&&o.path[0]==="koi")?.prev,a=o=>{if(s)return s[o]??n[o];let l=t.find(c=>c.path[0]==="koi"&&c.path[1]===o);return l?l.prev:n[o]};i.school.updateBodyProportions({regularLength:a("regularLength"),tinyLength:a("tinyLength"),regularWidthRatio:a("regularWidthRatio"),tinyWidthRatio:a("tinyWidthRatio"),tinyEvery:a("tinyEvery")})}},"koi:appearance":{run:i=>i.renderer.refreshSection("koi")},"tiny-fish:render":{run:i=>i.renderer.refreshSection("tiny-fish")},"tiny-fish:respawn":{heavy:!0,run:i=>i.school.tinyFish.refreshConfig()},"tiny-fish:shift":{run:(i,e,t)=>{for(let n of t){if(n.effect!=="tiny-fish:shift")continue;let r=n.path[1],s=n.path[2];if(typeof r!="number"||s!=="x"&&s!=="y"||typeof n.prev!="number"||typeof n.next!="number")continue;let a=n.next-n.prev,o=ke/qt.width,l=He/qt.height;i.school.tinyFish.shiftSchool(r,s==="x"?a*o:0,s==="y"?a*l:0)}}},"pond-bed":{run:i=>i.renderer.refreshSection("pond-bed")},water:{run:i=>i.renderer.refreshSection("water")},"lotus:rebuild":{run:i=>i.renderer.refreshSection("lotus")},"duckweed:rebuild":{heavy:!0,run:i=>i.renderer.refreshSection("duckweed")},"duckweed:live":{run:()=>{}},"butterflies:keep":{run:i=>i.renderer.refreshSection("butterflies")},"butterflies:respawn":{run:i=>i.renderer.refreshSection("butterfly-spawns")}};function id(i,e){let t=[],n=[],r=0,s=0,a=h=>{let d=new Map;for(let u of h){if(!u.effect)continue;let p=d.get(u.effect)??[];p.push(u),d.set(u.effect,p)}for(let[u,p]of d)nd[u]?.run(e,i,p)},o=()=>{r=0;let h=t;t=[],a(h)},l=()=>{s=0;let h=n;n=[],a(h)},c=i.subscribe(h=>{for(let d of h){if(!d.effect)continue;nd[d.effect]?.heavy?n.push(d):t.push(d)}t.length>0&&!r&&(r=requestAnimationFrame(o)),n.length>0&&!s&&(s=window.setTimeout(l,100))});return()=>{c(),r&&cancelAnimationFrame(r),s&&window.clearTimeout(s)}}function rd(i,e){if(!i||!e)return[qt.width,qt.height];if(i<e){let t=Math.min(qt.width,Math.max(qt.height,Math.round(i*.7)));return[t,Math.round(t*e/i)]}return i/e>qt.width/qt.height?[Math.round(qt.height*i/e),qt.height]:[qt.width,Math.round(qt.width*e/i)]}function qx(i,e,t){let n=window.matchMedia("(prefers-color-scheme: dark)"),r=()=>n.matches?"moonlight":"sunny";Wn.setWeather(r()),Uc();let s=i.getBoundingClientRect();sl(...rd(s.width,s.height));let a=new Jo,o=new Zo(i);o.setWeatherPreset(r()),id(Wn,{school:a,renderer:o});let l=0,c=!window.matchMedia("(prefers-reduced-motion: reduce)").matches,h=!0,d=0,u=0,p=0,x=td(),S=()=>{l+=Vr,a.update(Vr,l)},m=()=>o.draw(a,l,!1),f=_=>{if(d=requestAnimationFrame(f),!!x.shouldRender(_,60)){for(p+=Math.min((_-u)/1e3,.1),u=_;p>=Vr;)S(),p-=Vr;m()}},E=()=>{cancelAnimationFrame(d),c&&h&&(u=performance.now(),d=requestAnimationFrame(f)),e.textContent=c?"Pause the pond":"Play the pond"};for(let _=0;_<90;_+=1)S();m(),E();let C=(_,b)=>{a.callTo(xt(on(_,0,ke),on(b,0,He))),c||(c=!0,E())};i.addEventListener("click",_=>{let b=i.getBoundingClientRect();C((_.clientX-b.left)/b.width*ke,(_.clientY-b.top)/b.height*He)}),t.addEventListener("click",()=>C(ke/2,He*.42)),e.addEventListener("click",()=>{c=!c,E()}),new IntersectionObserver(([_])=>{h=_.isIntersecting,E()}).observe(i),new ResizeObserver(()=>{let _=i.getBoundingClientRect(),[b,M]=rd(_.width,_.height),A=ke,v=He;!_.width||b===A&&M===v||(sl(b,M),a.resize(b/A,M/v),o.resize(b,M,A,v),m())}).observe(i),n.addEventListener("change",()=>{Wn.setWeather(r()),Uc(),o.setWeatherPreset(r()),requestAnimationFrame(()=>requestAnimationFrame(m))})}var Is=document.querySelector(".pond"),sd=Is?.querySelector("canvas"),ad=Is?.querySelector("[data-pond=pause]"),od=Is?.querySelector("[data-pond=call]");if(Is&&sd&&ad&&od)try{qx(sd,ad,od),Is.classList.add("live")}catch{}})();
