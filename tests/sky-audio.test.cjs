const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {test}=require('node:test');
const html=fs.readFileSync('index.html','utf8');
const code=html.slice(html.indexOf('const worlds='),html.indexOf('function waveFile'));
const context=vm.createContext({Math,AudioBuffer:class {},setTimeout,console});
vm.runInContext(code+';globalThis.api={noteSample,timbres,scaleMidi,freq};',context);
const {noteSample,timbres,scaleMidi,freq}=context.api;
const engine={samples:new Map(),c:{createBuffer:(channels,length,sampleRate)=>{const samples=new Float32Array(length);return{length,sampleRate,getChannelData:()=>samples}}}};

test('cached instruments retain their original waveform for every Sky pitch',()=>{
 for(let w=0;w<3;w++)for(let pitch=0;pitch<13;pitch++){
  const actual=noteSample(engine,w,pitch),samples=actual.getChannelData(0),expected=new Float32Array(samples.length);
  const frequency=freq(scaleMidi(w,pitch)),rate=24000;
  for(const [ratio,level,attack,length,shape] of timbres[w]){
   const peak=.27*(1-pitch*.024)*level,a=Math.round(attack*rate),d=Math.round(length*rate),tail=Math.round(.02*rate);
   const decay=(.00002/peak)**(1/(d-a));let phase=0,envelope=peak;
   for(let i=0;i<d+tail;i++){
    const wave=shape==='triangle'?1-4*Math.abs((phase+.25)%1-.5):Math.sin(2*Math.PI*phase);
    expected[i]+=wave*(i<a?peak*i/a:i<d?envelope:.00002*(1-(i-d)/tail));
    if(i>=a&&i<d)envelope*=decay;
    phase+=frequency*ratio/rate;if(phase>=1)phase-=1;
   }
  }
  let error=0;for(let i=0;i<samples.length;i++){assert(Number.isFinite(samples[i]));error=Math.max(error,Math.abs(samples[i]-expected[i]))}
  assert(error<1e-6,`world ${w}, pitch ${pitch}, waveform error ${error}`);
  assert.equal(noteSample(engine,w,pitch),actual,'repeat strikes reuse the buffer');
 }
});

test('all shipped player scripts parse',()=>{
 for(const file of ['index.html','Moonwake.html','to-the-stars.html']){
  const text=fs.readFileSync(file,'utf8');
  for(const match of text.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)){
   if(match[0].startsWith('<script id="score"'))continue;
   new vm.Script(match[1],{filename:file});
  }
 }
});

test('web, standalone, and postcard ship the same Sky audio lifecycle',()=>{
 const spans=[['const freq=','function waveFile'],['function audio()','const beatMotion='],['function schedule()','function showPart'],['function preview(n)','// A drawn'],['function tickPlayback()',"window.addEventListener('pagehide',pause);"]];
 const normalized=html.replace(/\r\n/g,'\n');
 for(const file of ['Moonwake.html','to-the-stars.html']){
  const variant=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n');
  for(const [start,end] of spans)assert.equal(variant.slice(variant.indexOf(start),variant.indexOf(end)),normalized.slice(normalized.indexOf(start),normalized.indexOf(end)),file+' '+start);
 }
});
