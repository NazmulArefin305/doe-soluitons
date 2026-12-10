(function(){
var st0=document.createElement('style');st0.textContent='.stp{margin-bottom:18px}.stp h2{display:flex;align-items:center;gap:10px;font-size:18px}.stp h2 span{flex:none;width:28px;height:28px;border-radius:50%;background:#147d92;color:#fff;display:grid;place-items:center;font-size:14px}.stp p{margin:10px 0}.stp-ctl{display:flex;flex-wrap:wrap;gap:12px;align-items:center}.stp-ctl small{font-weight:400;opacity:.9}.cal{border-left:4px solid #147d92;background:#e8f3f6;padding:12px 16px;border-radius:0 6px 6px 0;margin-top:14px}.cal.warn{border-color:#d97706;background:#fdf0db}.cal.ok{border-color:#1f7a4d;background:#e4f3ea}.cal p{margin:0;font-size:15px}.cal b.lbl{display:block;font-size:12px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:4px}.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}.pn{font-size:12.5px;color:#5b6773}.sec-btn{display:flex;flex-wrap:wrap;gap:14px;align-items:center}h3{font-size:16px;color:#134e63;margin:22px 0 4px}';document.head.appendChild(st0);
var $=function(id){return document.getElementById(id)};
function parse(){
  var lines=$('rawdata').textContent.trim().split(/\r?\n/),hdr=lines[0].split(','),rows=lines.slice(1).map(function(l){return l.split(',')});
  var ia=hdr.indexOf('grid_strength_MVA'),ib=hdr.indexOf('filter'),iy=hdr.indexOf('THDG_percent');
  var A=[],B=[];rows.forEach(function(r){var a=r[ia],b=r[ib];if(A.indexOf(a)<0)A.push(a);if(B.indexOf(b)<0)B.push(b)});
  A.sort(function(x,y){return x-y});
  var y=A.map(function(){return B.map(function(){return NaN})});
  rows.forEach(function(r){y[A.indexOf(r[ia])][B.indexOf(r[ib])]=parseFloat(r[iy])});
  return {A:A,B:B,y:y};
}
/* regularised incomplete beta, for the F p-value */
function lg(x){var c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.1208650973866179e-2,-0.5395239384953e-5],j,y=x,t=x+5.5,s=1.000000000190015;t-=(x+.5)*Math.log(t);for(j=0;j<6;j++)s+=c[j]/++y;return -t+Math.log(2.5066282746310005*s/x)}
function bcf(a,b,x){var m,m2,aa,c=1,d=1-(a+b)*x/(a+1),h,del;if(Math.abs(d)<1e-300)d=1e-300;d=1/d;h=d;for(m=1;m<=300;m++){m2=2*m;aa=m*(b-m)*x/((a+m2-1)*(a+m2));d=1+aa*d;if(Math.abs(d)<1e-300)d=1e-300;c=1+aa/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;h*=d*c;aa=-(a+m)*(a+b+m)*x/((a+m2)*(a+m2+1));d=1+aa*d;if(Math.abs(d)<1e-300)d=1e-300;c=1+aa/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;del=d*c;h*=del;if(Math.abs(del-1)<3e-16)break}return h}
function ib(x,a,b){if(x<=0)return 0;if(x>=1)return 1;var bt=Math.exp(lg(a+b)-lg(a)-lg(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?bt*bcf(a,b,x)/a:1-bt*bcf(b,a,1-x)/b}
function pF(F,d1,d2){return ib(d2/(d2+d1*F),d2/2,d1/2)}
function anova(y){
  var a=y.length,b=y[0].length,n=a*b,g=0,i,j;
  y.forEach(function(r){r.forEach(function(v){g+=v})});g/=n;
  var r=y.map(function(row){return row.reduce(function(s,v){return s+v},0)/b});
  var c=y[0].map(function(_,j){return y.reduce(function(s,row){return s+row[j]},0)/a});
  var SA=0,SB=0,ST=0,xs=0,ra=0,cb=0;
  r.forEach(function(v){SA+=b*(v-g)*(v-g);ra+=(v-g)*(v-g)});
  c.forEach(function(v){SB+=a*(v-g)*(v-g);cb+=(v-g)*(v-g)});
  for(i=0;i<a;i++)for(j=0;j<b;j++){ST+=Math.pow(y[i][j]-g,2);xs+=y[i][j]*(r[i]-g)*(c[j]-g)}
  var SAB=ST-SA-SB,SN=xs*xs/(ra*cb),rem=SAB-SN,dfA=a-1,dfB=b-1,dfAB=dfA*dfB,dfR=dfAB-1,F=SN/(rem/dfR);
  return {g:g,r:r,c:c,xs:xs,ra:ra,cb:cb,a:a,b:b,SA:SA,SB:SB,SAB:SAB,ST:ST,SN:SN,rem:rem,dfA:dfA,dfB:dfB,dfAB:dfAB,dfR:dfR,F:F,p:pF(F,1,dfR),dfT:n-1};
}
function f(x,d){d=d==null?4:d;return Number(x).toFixed(d)}
function pc(x,T){return (100*x/T).toFixed(1)+'%'}
function pv(p){return p<1e-4?p.toExponential(2):p.toFixed(4)}
function tbl(h,rows,foot){return '<table class="tbl"><thead><tr>'+h.map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr></thead><tbody class="num">'+rows.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+x+'</td>'}).join('')+'</tr>'}).join('')+'</tbody>'+(foot?'<tfoot><tr>'+foot.map(function(x){return '<td>'+x+'</td>'}).join('')+'</tr></tfoot>':'')+'</table>'}
function anovaTbl(R){
  var T=R.ST;
  return tbl(['Source','SS','df','% of total SS'],[
   ['A &mdash; grid strength',f(R.SA),R.dfA,pc(R.SA,T)],
   ['B &mdash; filter',f(R.SB),R.dfB,pc(R.SB,T)],
   ['AB interaction (residual)',f(R.SAB),R.dfAB,pc(R.SAB,T)],
   ['&nbsp;&nbsp;&nbsp;Tukey non-additivity',f(R.SN),1,pc(R.SN,T)],
   ['&nbsp;&nbsp;&nbsp;Remainder',f(R.rem),R.dfR,pc(R.rem,T)]
  ],['Total',f(R.ST),R.dfT,''])
  +'<p>Tukey non-additivity: <span class="num">SS_N = '+f(R.SN)+'</span> on 1&nbsp;df, remainder <span class="num">'+f(R.rem)+'</span> on '+R.dfR+'&nbsp;df; F = <span class="num">'+R.F.toFixed(1)+'</span>, p = <span class="num">'+pv(R.p)+'</span> (see the caveat in section&nbsp;7: read these as a description of form, not as a significance level).</p>';
}
function chart(D,Y,title,unit){
  var W=420,H=290,L=52,Rr=16,T=34,Bm=52,pw=W-L-Rr,ph=H-T-Bm,all=[];
  Y.forEach(function(r){r.forEach(function(v){all.push(v)})});
  var lo=Math.min.apply(null,all),hi=Math.max.apply(null,all),pad=(hi-lo)*.08;lo-=pad;hi+=pad;
  var step=Math.pow(10,Math.floor(Math.log10((hi-lo)/4))),m=(hi-lo)/4/step;step*=m>7?10:m>3.5?5:m>1.5?2:1;
  var t0=Math.ceil(lo/step)*step,ticks=[];for(var v=t0;v<=hi+1e-9;v+=step)ticks.push(v);
  var X=function(i){return L+pw*(i+.5)/D.A.length},Yp=function(v){return T+ph*(1-(v-lo)/(hi-lo))};
  var cols=['#d97706','#147d92'],s='<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+title+'"><rect x="'+L+'" y="'+T+'" width="'+pw+'" height="'+ph+'" fill="none" stroke="#d5dbe0"/>';
  s+='<text x="'+L+'" y="20" font-size="13" font-weight="600" fill="#134e63">'+title+'</text>';
  ticks.forEach(function(v){s+='<line x1="'+L+'" x2="'+(L+pw)+'" y1="'+Yp(v)+'" y2="'+Yp(v)+'" stroke="#eef1f3"/><text x="'+(L-6)+'" y="'+(Yp(v)+4)+'" font-size="11" text-anchor="end" fill="#5b6773">'+(+v.toFixed(3))+'</text>'});
  D.A.forEach(function(a,i){s+='<text x="'+X(i)+'" y="'+(T+ph+17)+'" font-size="11" text-anchor="middle" fill="#5b6773">'+a+'</text>'});
  s+='<text x="'+(L+pw/2)+'" y="'+(H-10)+'" font-size="12" text-anchor="middle" fill="#5b6773">Grid strength (MVA)</text>';
  s+='<text transform="translate(13 '+(T+ph/2)+') rotate(-90)" font-size="12" text-anchor="middle" fill="#5b6773">'+unit+'</text>';
  D.B.forEach(function(b,j){
    var pts=D.A.map(function(_,i){return X(i)+','+Yp(Y[i][j])}).join(' ');
    s+='<polyline points="'+pts+'" fill="none" stroke="'+cols[j]+'" stroke-width="2.4"/>';
    D.A.forEach(function(_,i){s+='<circle cx="'+X(i)+'" cy="'+Yp(Y[i][j])+'" r="4" fill="'+cols[j]+'"/>'});
  });
  return s+'</svg>';
}

function sc(n,t,body){return '<div class="card stp"><h2><span>'+n+'</span>'+t+'</h2>'+body+'</div>'}
function dataTbl(D,Y,d,showMeans){
  var R=anovaMeans(Y),rows=D.A.map(function(a,i){return [a].concat(Y[i].map(function(v){return f(v,d)})).concat(showMeans?[f(R.r[i],d)]:[])});
  return tbl(['Grid strength (MVA)',D.B[0],D.B[1]].concat(showMeans?['row mean']:[]),rows,showMeans?['column mean',f(R.c[0],d),f(R.c[1],d),f(R.g,d)+' (grand)']:null)
}
function anovaMeans(Y){var a=Y.length,b=Y[0].length,g=0;Y.forEach(function(r){r.forEach(function(v){g+=v})});g/=a*b;return {g:g,r:Y.map(function(r){return r.reduce(function(s,v){return s+v},0)/b}),c:Y[0].map(function(_,j){return Y.reduce(function(s,r){return s+r[j]},0)/a})}}
function ssSteps(R,Y,D,u){
  var d=Math.abs(R.g)<1?4:3;
  var devA=R.r.map(function(v){return (v-R.g)}),devB=R.c.map(function(v){return (v-R.g)});
  var sq=function(a){return a.map(function(v){return f(v*v,4)}).join(' + ')};
  return '<p>Grand mean <span class="num">ȳ.. = '+f(R.g,4)+'</span>. Deviations of the row means (A) and column means (B) from it:</p>'
   +tbl(['','ȳ<sub>i.</sub> &minus; ȳ..','square'],D.A.map(function(a,i){return ['A = '+a,f(devA[i],4),f(devA[i]*devA[i],4)]}).concat(D.B.map(function(b,j){return ['B = '+b,f(devB[j],4),f(devB[j]*devB[j],4)]})))
   +'<p><span class="num">SS_T = &Sigma;(y &minus; ȳ..)&sup2; = '+f(R.ST)+'</span> on '+R.dfT+' df.<br>'
   +'<span class="num">SS_A = b &middot; &Sigma;(ȳ<sub>i.</sub> &minus; ȳ..)&sup2; = '+R.b+' &times; ('+sq(devA)+') = '+f(R.SA)+'</span> on '+R.dfA+' df.<br>'
   +'<span class="num">SS_B = a &middot; &Sigma;(ȳ<sub>.j</sub> &minus; ȳ..)&sup2; = '+R.a+' &times; ('+sq(devB)+') = '+f(R.SB)+'</span> on '+R.dfB+' df.<br>'
   +'<span class="num">SS_AB = SS_T &minus; SS_A &minus; SS_B = '+f(R.ST)+' &minus; '+f(R.SA)+' &minus; '+f(R.SB)+' = '+f(R.SAB)+'</span> on '+R.dfAB+' df.</p>'
   +'<p class="pn">With one observation per cell, SS_AB cannot be separated from error: it is the interaction and the residual at once.</p>';
}
function tukeySteps(R,Y,D){
  var devA=R.r.map(function(v){return v-R.g}),devB=R.c.map(function(v){return v-R.g});
  return '<p>Tukey&rsquo;s model for non-additivity is y<sub>ij</sub> = &mu; + &tau;<sub>i</sub> + &beta;<sub>j</sub> + &gamma;&tau;<sub>i</sub>&beta;<sub>j</sub> + &epsilon;<sub>ij</sub>: the interaction is a single product term, so it costs one degree of freedom.</p>'
   +'<p><span class="num">SS_N = [ &Sigma;&Sigma; y<sub>ij</sub>(ȳ<sub>i.</sub> &minus; ȳ..)(ȳ<sub>.j</sub> &minus; ȳ..) ]&sup2; / [ &Sigma;(ȳ<sub>i.</sub> &minus; ȳ..)&sup2; &middot; &Sigma;(ȳ<sub>.j</sub> &minus; ȳ..)&sup2; ]</span></p>'
   +'<p>Numerator sum = <span class="num">'+f(R.xs,5)+'</span>, &Sigma;(ȳ<sub>i.</sub> &minus; ȳ..)&sup2; = <span class="num">'+f(R.ra,5)+'</span>, &Sigma;(ȳ<sub>.j</sub> &minus; ȳ..)&sup2; = <span class="num">'+f(R.cb,5)+'</span>, so '
   +'<span class="num">SS_N = '+f(R.xs*R.xs,5)+' / '+f(R.ra*R.cb,5)+' = '+f(R.SN)+'</span> on 1&nbsp;df.</p>'
   +'<p>Remainder (error): <span class="num">SS_rem = SS_AB &minus; SS_N = '+f(R.SAB)+' &minus; '+f(R.SN)+' = '+f(R.rem)+'</span> on '+R.dfR+'&nbsp;df. '
   +'<span class="num">F = SS_N / (SS_rem/'+R.dfR+') = '+R.F.toFixed(1)+'</span>, p = <span class="num">'+pv(R.p)+'</span>.</p>'
   +tbl(['Source','SS','df','% of total SS'],[
     ['A &mdash; grid strength',f(R.SA),R.dfA,pc(R.SA,R.ST)],['B &mdash; filter',f(R.SB),R.dfB,pc(R.SB,R.ST)],
     ['Tukey non-additivity (AB)',f(R.SN),1,pc(R.SN,R.ST)],['Remainder (error)',f(R.rem),R.dfR,pc(R.rem,R.ST)]],['Total',f(R.ST),R.dfT,'']);
}
function buildSteps(){
  var D=parse(),y=D.y,ly=y.map(function(r){return r.map(Math.log)}),R=anova(y),Rl=anova(ly),n=D.A.length*D.B.length;
  var col=function(j){var c=y.map(function(r){return r[j]});return Math.max.apply(null,c)-Math.min.apply(null,c)};
  var S=[];
  S.push(['Hypotheses and model',
   '<p>Response y = THDG (%), factor A = grid strength ('+D.A.length+' levels), factor B = filter ('+D.B.length+' levels), N = '+n+', one observation per cell.</p>'
   +'<p class="num">H0 (A): all grid-strength means are equal &nbsp;|&nbsp; H0 (B): the two filter means are equal &nbsp;|&nbsp; H0 (AB): no interaction</p>'
   +'<p>Model: y<sub>ij</sub> = &mu; + &tau;<sub>i</sub> + &beta;<sub>j</sub> + (&tau;&beta;)<sub>ij</sub> + &epsilon;<sub>ij</sub>. With a single observation per cell the usual interaction F test is impossible: fitting (&tau;&beta;)<sub>ij</sub> uses all '+R.dfAB+' remaining degrees of freedom and leaves none for error. That is why Tukey&rsquo;s one-degree-of-freedom test is needed (step 5).</p>']);
  S.push(['Data and cell means',dataTbl(D,y,3,true)
   +'<p class="pn">Ratio of the two filter columns, per grid strength: '+D.A.map(function(a,i){return a+' MVA &rarr; '+(y[i][0]/y[i][1]).toFixed(1)+'&times;'}).join(' &middot; ')+'. Spread across grid strength: '+D.B[0]+' '+f(col(0),3)+' pp, '+D.B[1]+' '+f(col(1),3)+' pp.</p>']);
  S.push(['Sums of squares',ssSteps(R,y,D)]);
  S.push(['ANOVA on the raw scale',
   tbl(['Source','SS','df','MS','% of total SS'],[
     ['A &mdash; grid strength',f(R.SA),R.dfA,f(R.SA/R.dfA),pc(R.SA,R.ST)],['B &mdash; filter',f(R.SB),R.dfB,f(R.SB/R.dfB),pc(R.SB,R.ST)],
     ['AB (interaction = residual)',f(R.SAB),R.dfAB,f(R.SAB/R.dfAB),pc(R.SAB,R.ST)]],['Total',f(R.ST),R.dfT,'',''])
   +'<p>No F ratios can be formed for A or B, because the only available error term is the interaction itself. What the table does say is how the variation is shared: '+pc(R.SA,R.ST)+' grid strength, '+pc(R.SB,R.ST)+' filter, '+pc(R.SAB,R.ST)+' interaction. The interaction is as large as either main effect.</p>']);
  S.push(["Tukey's test for non-additivity (raw scale)",tukeySteps(R,y,D)
   +'<div class="cal warn"><b class="lbl">Read with care</b><p>The data come from a deterministic simulation, so the remainder is round-off and F is enormous. Use Tukey&rsquo;s test to establish the <em>form</em> of the interaction ('+(100*R.SN/R.SAB).toFixed(2)+'% of it is the single product term), not to claim a significance level.</p></div>']);
  S.push(['Repeat on the log scale',
   '<p>Some interactions are artifacts of the measurement scale and vanish after a transform (removable interactions). Taking y&prime; = ln(THDG):</p>'
   +dataTbl(D,ly,3,true)+'<p class="pn">Sums of squares: SS_A = '+f(Rl.SA)+', SS_B = '+f(Rl.SB)+', SS_T = '+f(Rl.ST)+', SS_AB = '+f(Rl.SAB)+'.</p>'+tukeySteps(Rl,ly,D)
   +'<div class="cal ok"><b class="lbl">Interaction survives the transform</b><p>Tukey&rsquo;s component is still '+(100*Rl.SN/Rl.SAB).toFixed(2)+'% of the interaction on the log scale (raw: '+(100*R.SN/R.SAB).toFixed(2)+'%). The interaction is structural, not a scale artifact.</p></div>']);
  S.push(['Interaction plots','<p class="pn">Non-parallel lines are the interaction. Orange = '+D.B[0]+', teal = '+D.B[1]+'.</p><div class="two">'+chart(D,y,'Raw scale','THDG (%)')+chart(D,ly,'Log scale','ln THDG')+'</div>'
   +'<p>Without the filter the response swings with grid strength; with the filter the line is almost flat. The lines are far from parallel on both scales.</p>']);
  S.push(['Decision and engineering reading',
   '<div class="cal ok"><b class="lbl">Conclusion</b><p>The filter lowers distortion (factor B), and it also makes distortion nearly independent of grid strength (the AB interaction). The interaction is the finding: '+D.B[1]+' cells stay between '+Math.min.apply(null,y.map(function(r){return r[1]}))+' and '+Math.max.apply(null,y.map(function(r){return r[1]}))+'&nbsp;%, while '+D.B[0]+' ranges from '+Math.min.apply(null,y.map(function(r){return r[0]}))+' to '+Math.max.apply(null,y.map(function(r){return r[0]}))+'&nbsp;%. Report the decomposition shares and cell means; do not quote the p-values as sampling evidence.</p></div>']);
  return S;
}
var STEPS=null,k=0,shown=false;
function render(){
  var an=$('analysis');an.innerHTML=STEPS.slice(0,k).map(function(st,i){return sc(i+1,st[0],st[1])}).join('')
   +'<div class="card stp-ctl">'+(k<STEPS.length?'<button type="button" id="nxt">Next step &rarr; <small>('+(k+1)+' of '+STEPS.length+': '+STEPS[k][0]+')</small></button> <button type="button" class="o" id="all">Show all steps</button>':'<span class="pn">All '+STEPS.length+' steps shown.</span>')+'</div>';
  $('after').hidden=k<STEPS.length;
  var nx=$('nxt');if(nx)nx.onclick=function(){k++;render();var c=an.querySelectorAll('.stp');c[c.length-1].scrollIntoView({behavior:'smooth',block:'start'})};
  var al=$('all');if(al)al.onclick=function(){k=STEPS.length;render();an.querySelectorAll('.stp')[1].scrollIntoView({behavior:'smooth',block:'start'})};
}
function toggle(){
  var an=$('analysis'),b=$('runbtn');
  if(!shown){STEPS=buildSteps();k=1;an.hidden=false;shown=true;render();b.textContent='Hide the analysis';$('runnote').textContent='Computed from the data in section 3, one step at a time.';an.scrollIntoView({behavior:'smooth',block:'start'})}
  else{an.hidden=true;$('after').hidden=true;shown=false;b.textContent='Show the analysis';$('runnote').textContent=''}
}
$('runbtn').addEventListener('click',toggle);
$('topbtn').addEventListener('click',function(e){e.preventDefault();$('analysis-sec').scrollIntoView({behavior:'smooth'});if(!shown)toggle()});
})();
