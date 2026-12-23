/* BERT WordPiece tokenizer for all-MiniLM-L6-v2 (lowercase, strip accents, split punctuation, max 256) */
let VOC=null;
function bertIds(text){
  VOC??=new Map(window.VOCAB.split('\n').map((w,i)=>[w,i]));
  const s=text.replace(/[\t\n\r]/g,' ').replace(/[\0\uFFFD]|\p{C}/gu,'').replace(/\p{Zs}/gu,' ')
    .replace(/[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/g,' $& ')
    .normalize('NFD').replace(/\p{Mn}/gu,'').toLowerCase()
    .replace(/[!-\/:-@\[-`{-~]|\p{P}/gu,' $& ');
  const ids=[101];
  for(const w of s.split(/\s+/)){
    if(!w)continue;
    const ch=[...w];
    if(ch.length>100){ids.push(100);continue}
    const out=[];let a=0;
    while(a<ch.length){
      let b=ch.length,id;
      for(;b>a;b--){id=VOC.get((a?'##':'')+ch.slice(a,b).join(''));if(id!==undefined)break}
      if(id===undefined)break;
      out.push(id);a=b;
    }
    a<ch.length?ids.push(100):ids.push(...out);
    if(ids.length>255)break;
  }
  return[...ids.slice(0,255),102];
}
