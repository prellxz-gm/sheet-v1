import fs from 'node:fs';
const D='#DIV/0!',V='#VALUE!',R='#REF!',N='#NAME?',A='#N/A',U='#NUM!',C='#CIRC!',E=v=>typeof v=='string'&&v[0]=='#',_=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(%)?$/,F=x=>isFinite(x)?x:U,q=v=>{if(E(v))throw v;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;const m=_.exec(v.trim());if(!m)throw V;return m[2]?+m[1]/100:+m[1];},w=v=>{if(E(v))throw v;return typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));},o=v=>{if(E(v))throw v;if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return!1;return{true:!0,false:!1}[v.toLowerCase()]??(()=>{throw V})();},rk=v=>'nsb'.indexOf((typeof v)[0]),z=(v,t)=>v===null?{number:0,string:''}[typeof t]??!1:v,cp=(o,a,b)=>{a=z(a,b);b=z(b,a);const c=cm(a,b);return(c===0?['=','<=','>=']:c<0?['<','<=','<>']:['>','>=','<>']).includes(o);},cm=(a,b)=>{const x=rk(a),y=rk(b);if(x-y)return x-y;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);},mn=Math.min,mx=Math.max;
let S,J,M,FM,W,Q;
function u(c,r){const k=String.fromCharCode(64+c)+r;if(FM.has(k))return e(k);return M.get(k)??null;}
function e(k){
if(W.has(k))return C;
if(k in Q)return Q[k];
const s0=S,j0=J;S=FM.get(k);J=0;
let v;try{v=G(Y(0));}catch(er){v=E(er)?er:V;}
S=s0;J=j0;Q[k]=v;return v;}
const j=()=>{while(S[J]<=' ')J++;return S[J];},G=v=>{if(Array.isArray(v))v=v[0]==='r'?u(v[1],v[2]):V;if(E(v))throw v;return v;},sk=()=>{let n=0;for(;;){const c=S[J];if(c==null||(c===','||c===')')&&!n)return;if(c==='(')n++;else if(c===')')n--;J++;}},se=()=>{for(;;){sk();if(S[J]===')'){J++;return;}if(S[J]!==',')return;J++;}},RR=/\$?[A-Z]\$?\d+/y,rf=()=>{RR.lastIndex=J;const m=RR.exec(S);if(!m)return null;J+=m[0].length;const t=m[0].replaceAll('$','');return[t.charCodeAt(0)-64,+t.slice(1)];},B=o=>o==='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o==='&'?2:1,X=/\d+(\.\d+)?|"((?:""|[^"])*)"|[A-Za-z]+/y;
function bin(o,l,r){r=G(r);if(o==='&')return w(l)+w(r);if(B(o)===1)return cp(o,l,r);const a=q(l),b=q(r);if(o==='+')return F(a+b);if(o==='-')return F(a-b);if(o==='*')return F(a*b);if(o==='/')return b===0?D:F(a/b);return a===0&&b===0?U:a===0&&b<0?D:F(Math.pow(a,b));}
function Y(m){let l=P();for(;;){const c=j(),t=S[J]+S[J+1],o=t==='<='||t==='>='||t==='<>'?t:'<>=&+-*/^'.includes(c)?c:null;if(!o||B(o)<m)break;J+=o.length;l=bin(o,G(l),Y(B(o)+1));}return l;}
function P(){const c=j();let n;
if(c==='-'||c==='+'){J++;return c==='-'?-q(G(P())):q(G(P()));}
if(c>='0'&&c<='9'){X.lastIndex=J;const m=X.exec(S);n=+m[0];J+=m[0].length;}
else if(c==='"'){X.lastIndex=J;const m=X.exec(S);n=m[2].replaceAll('""','"');J+=m[0].length;}
else if(c==='('){J++;n=Y(0);J++;}
else{const r=rf();
if(r){if(j()===':'){J++;const t=rf();n=['g',mn(r[0],t[0]),mn(r[1],t[1]),mx(r[0],t[0]),mx(r[1],t[1])];}else n=['r',r[0],r[1]];}
else{X.lastIndex=J;const mm=X.exec(S),w=mm?mm[0].toUpperCase():'';J+=w.length;
if(w==='TRUE')n=!0;else if(w==='FALSE')n=!1;
else if(j()==='('){J++;
if(w==='IF'){const b=o(G(Y(0)));if(j()===')')throw V;J++;if(b){n=Y(0);se();}else if(sk(),j()===')'){J++;n=!1;}else{J++;n=Y(0);se();}}
else{const a=[];for(;j()!==')';){a.push(Y(0));if(j()===',')J++;}J++;n=fn(w,a);}
}else throw N;}}
while(j()==='%'){J++;n=F(q(G(n))/100);}
return n;}
function rc(n){const a=[],t=n[0]==='r',r2=t?n[2]:n[4],c2=t?n[1]:n[3];for(let r=n[2];r<=r2;r++)for(let c=n[1];c<=c2;c++)a.push(u(c,r));return[r2-n[2]+1,c2-n[1]+1,a];}
function lk(v,l,t){const vt=typeof v;let last=-1;for(const[i,cl]of l.entries()){if(cl===null||E(cl)||typeof cl!==vt)continue;const c=cm(cl,v);if(t===0){if(c===0)return i;}else{if(c*t>0)break;last=i;}}return t===0?-1:last;}
function ag(args,f){let s=0,c=0,lo=Infinity,hi=-Infinity,tx='';const m=f==='CONCAT'?2:f==='COUNT'?1:0;for(const a of args){const R=Array.isArray(a);for(const v of(R?rc(a)[2]:[a])){if(m===2)tx+=w(v);else if(m===1){if(typeof v==='number'||(!R&&(typeof v==='boolean'||(typeof v==='string'&&_.test(v.trim())))))c++;}else{if(E(v))return v;const n=R?(typeof v==='number'?v:NaN):q(v);if(n!==n)continue;s+=n;c++;lo=mn(lo,n);hi=mx(hi,n);}}}return{SUM:F(s),AVERAGE:c?F(s/c):D,MIN:c?lo:0,MAX:c?hi:0,COUNT:c,CONCAT:tx}[f];}
function fn(nm,a){const g=i=>G(a[i]),T=i=>Math.trunc(q(g(i)));
switch(nm){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':case 'COUNT':case 'CONCAT':return ag(a,nm);
case 'VLOOKUP':{const v=g(0),t=a[1],cn=T(2);let ap=!0;if(a.length===4)ap=o(g(3));if(cn<1)throw V;const[h,w,L]=rc(t);if(cn>w)throw R;const p=lk(v,L.filter((_,i)=>i%w===0),ap?1:0);if(p<0)return A;return L[p*w+cn-1];}
case 'INDEX':{const t=a[0],[h,w,L]=rc(t);let rn=T(1),cn=a.length===2?1:T(2);if(a.length===2&&h===1&&w>1){cn=rn;rn=1;}if(rn<1||cn<1)throw V;if(rn>h||cn>w)throw R;return L[(rn-1)*w+cn-1];}
case 'MATCH':{const v=g(0),[h,w,L]=rc(a[1]);if(h>1&&w>1)return A;const p=lk(v,L,a.length===3?Math.sign(T(2)):1);return p<0?A:p+1;}
case 'LEFT':case 'RIGHT':{const s=w(g(0)),m=a.length===2?T(1):1;if(m<0)throw V;return nm==='LEFT'?s.slice(0,m):m>=s.length?s:s.slice(s.length-m);}
case 'LEN':return w(g(0)).length;
case 'DATE':{if(T(0)<1900||T(0)>9999)throw U;const sr=(Date.UTC(T(0),T(1)-1,T(2))-H)/864e5;if(!isFinite(sr)||sr<61||sr>2958465)throw U;return sr;}
case 'YEAR':case 'MONTH':case 'DAY':{const f=Math.floor(q(g(0)));if(f<61||f>2958465)throw U;const dt=new Date(H+f*864e5);return nm==='YEAR'?dt.getUTCFullYear():nm==='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate();}
default:throw N;}}
const fm=v=>E(v)?v:v===null?'0':typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v),{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env,H=Date.UTC(1899,11,30);
for(const id of fs.readdirSync(I)){
M=new Map();FM=new Map();
for(const line of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(Boolean)){const[ref,cc]=line.split('\t');if(cc[0]==='=')FM.set(ref,cc.slice(1));else M.set(ref,cc[0]==="'"?cc.slice(1):{TRUE:!0,FALSE:!1}[cc]??(cc!==''&&!isNaN(+cc)?+cc:cc));}
const pm=s=>{s=s.replaceAll('$','');return[s.charCodeAt(0)-64,+s.slice(1)];},adj=new Map();
for(const[k,f]of FM){const s=[];for(const m of f.match(/\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?/g)||[]){const p=m.split(':'),a=pm(p[0]),b=p[1]?pm(p[1]):a;for(let r=mn(a[1],b[1]);r<=mx(a[1],b[1]);r++)for(let c=mn(a[0],b[0]);c<=mx(a[0],b[0]);c++){const kk=String.fromCharCode(64+c)+r;if(FM.has(kk))s.push(kk);}}adj.set(k,s);}
W=new Set();
for(const k of FM.keys()){const seen=new Set([k]),st=[...adj.get(k)];let hit=!1;while(st.length){const cur=st.pop();if(cur===k){hit=!0;break;}if(seen.has(cur))continue;seen.add(cur);st.push(...adj.get(cur));}if(hit)W.add(k);}
Q={};
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',[...FM].map(([k])=>k+'\t'+fm(e(k))+'\n').join(''));}
