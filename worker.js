/* Runs the MiniLM model off the main thread, so typing and animations never freeze */
self.window=self;
importScripts('vocab.js','bert.js','ort.wasm.min.js');
ort.env.wasm.numThreads=1;
ort.env.wasm.wasmPaths=new URL('./',location.href).href;
const ready=ort.InferenceSession.create('model.onnx').then(s=>{postMessage({ready:true});return s});
ready.catch(e=>postMessage({ready:false,error:String(e.message||e)}));
onmessage=async({data:{id,q}})=>{
  try{
    const session=await ready,ids=bertIds(q),n=ids.length,T=a=>new ort.Tensor('int64',BigInt64Array.from(a,BigInt),[1,n]);
    const all={input_ids:T(ids),attention_mask:T(Array(n).fill(1)),token_type_ids:T(Array(n).fill(0))};
    const h=(await session.run(Object.fromEntries(session.inputNames.map(k=>[k,all[k]]))))[session.outputNames[0]].data;
    const v=new Float32Array(384);for(let i=0;i<n;i++)for(let k=0;k<384;k++)v[k]+=h[i*384+k];
    const len=Math.hypot(...v);postMessage({id,v:v.map(x=>x/len)});
  }catch(e){postMessage({id,error:String(e.message||e)})}
};
