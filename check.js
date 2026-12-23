
let expression="";
const $=id=>document.getElementById(id);

function add(value){
 expression+=value;
 $("expression").textContent=expression;
 $("result").textContent="…";
}
function clearAll(){
 expression="";
 $("expression").textContent="";
 $("result").textContent="۰";
}
function backspace(){
 expression=expression.slice(0,-1);
 $("expression").textContent=expression;
 $("result").textContent="۰";
}
function calculate(){
 if(!expression.trim())return;
 try{
  let tokens=expression.replace(/×/g,"*").replace(/÷/g,"/").replace(/√/g,"sqrt");
  if(!/^[0-9+\-*/().\ssqrt]+$/.test(tokens))throw Error();
  tokens=tokens.match(/sqrt|[0-9]+(?:\.[0-9]+)?|[()+\-*/]/g)||[];
  let pos=0;
  function primary(){
   let t=tokens[pos++];
   if(t==="sqrt"){
    let v=primary();
    if(v<0)throw Error();
    return Math.sqrt(v);
   }
   if(t==="("){
    let v=addExpr();
    if(tokens[pos++]!==")")throw Error();
    return v;
   }
   if(t==="-" )return -primary();
   if(t==="+")return primary();
   if(!t||!/^(\d+\.?\d*|\.\d+)$/.test(t))throw Error();
   return Number(t);
  }
  function mul(){
   let v=primary();
   while(tokens[pos]==="*"||tokens[pos]==="/"){
    let op=tokens[pos++], b=primary();
    if(op==="/"&&b===0)throw Error("تقسیم بر صفر مجاز نیست");
    v=op==="*"?v*b:v/b;
   }
   return v;
  }
  function addExpr(){
   let v=mul();
   while(tokens[pos]==="+"||tokens[pos]==="-"){
    let op=tokens[pos++],b=mul();
    v=op==="+"?v+b:v-b;
   }
   return v;
  }
  let result=addExpr();
  if(pos!==tokens.length||!Number.isFinite(result))throw Error();
  result=Number(result.toPrecision(12));
  $("result").textContent=String(result);
  $("historyList").innerHTML="<div>"+expression+" = "+result+"</div>"+$("historyList").innerHTML;
  expression=String(result);
 }catch(e){
  $("result").textContent=e.message==="تقسیم بر صفر مجاز نیست"?"تقسیم بر صفر!":"عبارت نامعتبر";
 }
}
