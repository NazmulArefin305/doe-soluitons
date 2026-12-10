(function(){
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
  return {a:a,b:b,SA:SA,SB:SB,SAB:SAB,ST:ST,SN:SN,rem:rem,dfA:dfA,dfB:dfB,dfAB:dfAB,dfR:dfR,F:F,p:pF(F,1,dfR),dfT:n-1};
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
function build(){
  var D=parse(),y=D.y,ly=y.map(function(r){return r.map(Math.log)}),R=anova(y),Rl=anova(ly);
  var cm=D.A.map(function(a,i){return [a,f(y[i][0],3),f(y[i][1],3),(y[i][0]/y[i][1]).toFixed(1)+'&times;']});
  var col=function(j){var c=y.map(function(r){return r[j]});return Math.max.apply(null,c)-Math.min.apply(null,c)};
  var h='<section><h3 style="margin-top:0">Cell means (THDG, %)</h3><div class="card">'
   +tbl(['Grid strength (MVA)',D.B[0],D.B[1],'ratio'],cm,['spread across strength',f(col(0),3)+' pp',f(col(1),3)+' pp',''])
   +'<h3>ANOVA &mdash; raw scale</h3>'+anovaTbl(R)
   +'<h3>ANOVA &mdash; log scale (natural log of THDG)</h3>'+anovaTbl(Rl)
   +'<div class="note"><p><strong>The interaction survives the transform.</strong> Tukey&rsquo;s component accounts for '+(100*R.SN/R.SAB).toFixed(2)+'% of the interaction on the raw scale and still '+(100*Rl.SN/Rl.SAB).toFixed(2)+'% on the log scale. It is structural, not an artifact of measuring distortion in per cent.</p></div>'
   +'<h3>Interaction plots</h3><p class="pn">Non-parallel lines are the interaction. Orange = '+D.B[0]+', teal = '+D.B[1]+'.</p><div class="two">'
   +chart(D,y,'Raw scale','THDG (%)')+chart(D,ly,'Log scale','ln THDG')+'</div></div></section>';
  return h;
}
var shown=false;
function toggle(){
  var an=$('analysis'),af=$('after'),b=$('runbtn');
  if(!shown){an.innerHTML=build();an.hidden=false;af.hidden=false;shown=true;b.textContent='Hide the analysis';$('runnote').textContent='Computed from the data in section 3.';an.scrollIntoView({behavior:'smooth',block:'start'})}
  else{an.hidden=true;af.hidden=true;shown=false;b.textContent='Show the analysis';$('runnote').textContent=''}
}
$('runbtn').addEventListener('click',toggle);
$('topbtn').addEventListener('click',function(e){e.preventDefault();$('analysis-sec').scrollIntoView({behavior:'smooth'});if(!shown)toggle()});
})();
