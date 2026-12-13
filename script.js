
(function(){"use strict";
var KEY="tousi029-dataviz";
var SAMPLES={sales:"Month,Sales\nJan,42000\nFeb,38500\nMar,51000\nApr,47800\nMay,56300\nJun,61900\nJul,58400\nAug,64200",
marks:"Subject,Marks\nMaths,86\nPhysics,78\nChemistry,81\nEnglish,92\nComputer,95",
expenses:"Category,Rupees\nRent,8000\nFood,6500\nTravel,2400\nMobile,499\nStudy,1500\nOther,1100"};
var COLORS=["#ff6b4a","#2b7bbb","#ffb020","#1e9e6a","#7a4a9e","#e04a7a","#4a9e9e","#8a6d3b","#3b5bdb","#c2255c","#2f9e44","#e8590c"];
var data=[],chartType="bar";
var $=function(id){return document.getElementById(id)};
function msg(t){$("msg").textContent=t||""}
function parseCSV(text){var lines=text.split(/\r?\n/),out=[],errors=[];
 lines.forEach(function(line,idx){var t=line.trim();if(!t)return;
  var parts=t.split(",");if(parts.length<2){errors.push("Line "+(idx+1)+": needs label,value");return}
  var label=parts[0].trim().replace(/^"|"$/g,""),raw=parts[1].trim().replace(/[₹$%\s]/g,"");
  var val=Number(raw);
  if(isNaN(val)){if(out.length===0&&errors.length===0)return; // header row
   errors.push("Line "+(idx+1)+": '"+parts[1].trim()+"' is not a number");return}
  if(!label){errors.push("Line "+(idx+1)+": label is empty");return}
  out.push({label:label,value:val})});
 return{data:out,errors:errors}}
function stats(d){var vals=d.map(function(x){return x.value}).slice().sort(function(a,b){return a-b});
 var n=vals.length,sum=vals.reduce(function(a,b){return a+b},0),mean=sum/n;
 var median=n%2?vals[(n-1)/2]:(vals[n/2-1]+vals[n/2])/2;
 var sd=Math.sqrt(vals.reduce(function(a,v){return a+(v-mean)*(v-mean)},0)/n);
 return{n:n,sum:sum,mean:mean,median:median,min:vals[0],max:vals[n-1],sd:sd}}
function num(v){return Math.abs(v)>=1000?Math.round(v).toLocaleString("en-IN"):(Math.round(v*100)/100).toString()}
function visualize(){var r=parseCSV($("csv").value);
 if(r.errors.length){msg(r.errors.slice(0,3).join(" · ")+(r.errors.length>3?" …":""));data=[];render();return false}
 if(r.data.length<2){msg("Add at least 2 rows of label,value data.");data=[];render();return false}
 data=r.data;msg("Charting "+data.length+" rows.");
 try{localStorage.setItem(KEY,$("csv").value)}catch(e){}
 render();return true}
function view(){var d=data.slice();if($("sortChk").checked)d.sort(function(a,b){return b.value-a.value});return d}
function render(){["Bar","Line","Pie"].forEach(function(t){var b=$("tab"+t);
  b.className=chartType===t.toLowerCase()?"on":"alt"});
 var d=view(),tw=$("tableWrap");
 if(!d.length){tw.innerHTML='<p class="empty">No data yet. Paste CSV or load a sample.</p>';
  ["sCount","sSum","sMean","sMedian","sMinMax","sStd"].forEach(function(id){$(id).textContent="—"});
  $("legend").innerHTML="";$("chartAlt").textContent="";draw(d);return}
 var st=stats(d);
 $("sCount").textContent=st.n;$("sSum").textContent=num(st.sum);$("sMean").textContent=num(st.mean);
 $("sMedian").textContent=num(st.median);$("sMinMax").textContent=num(st.min)+" / "+num(st.max);
 $("sStd").textContent=num(st.sd);
 var total=st.sum;
 tw.innerHTML="";var table=document.createElement("table");
 table.innerHTML="<tr><th>Label</th><th>Value</th><th>Share</th></tr>";
 d.forEach(function(x){var tr=document.createElement("tr");
  [x.label,num(x.value),total?(x.value/total*100).toFixed(1)+"%":"—"].forEach(function(c){
   var td=document.createElement("td");td.textContent=c;tr.appendChild(td)});table.appendChild(tr)});
 tw.appendChild(table);
 $("legend").innerHTML="";d.forEach(function(x,i){var s=document.createElement("span");
  var sw=document.createElement("span");sw.className="sw";sw.style.background=COLORS[i%COLORS.length];
  s.appendChild(sw);s.appendChild(document.createTextNode(x.label));$("legend").appendChild(s)});
 $("chartAlt").textContent=chartType+" chart: "+d.map(function(x){return x.label+" "+num(x.value)}).join(", ")+".";
 if(chartType==="pie"&&d.some(function(x){return x.value<0}))
  msg("Pie charts cannot show negative values — switch to bar or line.");
 draw(d)}
function draw(d){var cv=$("chart"),ctx=cv.getContext&&cv.getContext("2d");if(!ctx)return;
 var W=cv.width,H=cv.height;ctx.clearRect(0,0,W,H);ctx.font="13px Arial";
 if(!d.length){ctx.fillStyle="#5a7180";ctx.fillText("No data to chart",W/2-60,H/2);return}
 if(chartType==="pie"){var total=d.reduce(function(a,x){return a+Math.max(0,x.value)},0);
  if(total<=0){ctx.fillStyle="#5a7180";ctx.fillText("Pie needs positive values",W/2-80,H/2);return}
  var ang=-Math.PI/2,cx=W/2,cy=H/2,R=Math.min(W,H)/2-46;
  d.forEach(function(x,i){var slice=Math.max(0,x.value)/total*Math.PI*2;
   ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,ang,ang+slice);ctx.closePath();
   ctx.fillStyle=COLORS[i%COLORS.length];ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.stroke();
   var mid=ang+slice/2,lx=cx+Math.cos(mid)*(R+24),ly=cy+Math.sin(mid)*(R+24);
   ctx.fillStyle="#16283c";ctx.fillText((x.value/total*100).toFixed(0)+"%",lx-12,ly);ang+=slice});return}
 var vals=d.map(function(x){return x.value});
 var max=Math.max.apply(null,vals.concat([0])),min=Math.min.apply(null,vals.concat([0]));
 if(max===min)max=min+1;
 var padL=64,padB=44,padT=26,plotW=W-padL-24,plotH=H-padT-padB;
 function Y(v){return padT+plotH-(v-min)/(max-min)*plotH}
 ctx.strokeStyle="#c9d6e2";ctx.fillStyle="#5a7180";
 for(var g=0;g<=4;g++){var gv=min+(max-min)*g/4,y=Y(gv);
  ctx.beginPath();ctx.moveTo(padL,y);ctx.lineTo(W-24,y);ctx.stroke();ctx.fillText(num(gv),6,y+4)}
 ctx.strokeStyle="#16283c";ctx.beginPath();ctx.moveTo(padL,Y(0));ctx.lineTo(W-24,Y(0));ctx.stroke();
 var step=plotW/d.length;
 if(chartType==="bar"){d.forEach(function(x,i){var bw=Math.min(64,step*.62),x0=padL+i*step+(step-bw)/2;
   ctx.fillStyle=COLORS[i%COLORS.length];
   ctx.fillRect(x0,Math.min(Y(x.value),Y(0)),bw,Math.abs(Y(x.value)-Y(0)));
   ctx.fillStyle="#16283c";ctx.fillText(num(x.value),x0,Y(x.value)+(x.value>=0?-6:16));
   ctx.fillText(x.label.slice(0,9),x0,H-16)})}
 else{ctx.strokeStyle="#2b7bbb";ctx.lineWidth=3;ctx.beginPath();
  d.forEach(function(x,i){var x0=padL+i*step+step/2;i?ctx.lineTo(x0,Y(x.value)):ctx.moveTo(x0,Y(x.value))});
  ctx.stroke();ctx.lineWidth=1;
  d.forEach(function(x,i){var x0=padL+i*step+step/2;
   ctx.beginPath();ctx.arc(x0,Y(x.value),5,0,7);ctx.fillStyle=COLORS[i%COLORS.length];ctx.fill();
   ctx.fillStyle="#16283c";ctx.fillText(num(x.value),x0-12,Y(x.value)-10);ctx.fillText(x.label.slice(0,9),x0-14,H-16)})}}
$("drawBtn").onclick=visualize;
$("sample").onchange=function(){if(this.value){$("csv").value=SAMPLES[this.value];visualize()}};
$("clearBtn").onclick=function(){$("csv").value="";data=[];msg("Cleared.");try{localStorage.removeItem(KEY)}catch(e){}render()};
$("sortChk").onchange=render;
["Bar","Line","Pie"].forEach(function(t){$("tab"+t).onclick=function(){chartType=t.toLowerCase();render()}});
var saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
$("csv").value=saved||SAMPLES.sales;visualize();
window.APP={parseCSV:parseCSV,stats:stats,data:function(){return data},visualize:visualize,setChart:function(t){chartType=t;render()}};
})();
