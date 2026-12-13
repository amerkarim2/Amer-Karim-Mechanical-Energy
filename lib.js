(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.EnergyLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
const G=9.8;
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function energies(mass,speed,height){
  const M=num(mass,'الكتلة'),V=num(speed,'السرعة'),H=num(height,'الارتفاع');
  if(M<=0)throw Error('الكتلة يجب أن تكون أكبر من صفر.');
  if(V<0)throw Error('السرعة لا تكون سالبة.');
  if(H<0)throw Error('الارتفاع لا يكون سالبًا.');
  const ke=0.5*M*V*V,pe=M*G*H,fallSpeed=Math.sqrt(V*V+2*G*H);
  return {ke,pe,total:ke+pe,fallSpeed};
}
function slope(mass,height,angle,mu){
  const M=num(mass,'الكتلة'),H=num(height,'الارتفاع'),A=num(angle,'زاوية المستوى'),F=num(mu,'معامل الاحتكاك');
  if(M<=0)throw Error('الكتلة يجب أن تكون أكبر من صفر.');
  if(H<=0)throw Error('الارتفاع يجب أن يكون أكبر من صفر.');
  if(A<=0||A>=90)throw Error('زاوية المستوى تكون بين صفر و90 درجة، دون الطرفين.');
  if(F<0)throw Error('معامل الاحتكاك لا يكون سالبًا.');
  const rad=A*Math.PI/180,length=H/Math.sin(rad),friction=F*M*G*Math.cos(rad)*length,start=M*G*H,left=start-friction;
  return {length,friction,start,left,speed:left>0?Math.sqrt(2*left/M):0,stops:left<=0};
}
function throwUp(speed,height){
  const V=num(speed,'السرعة الابتدائية'),H=num(height,'الارتفاع');
  if(V<=0)throw Error('السرعة الابتدائية يجب أن تكون أكبر من صفر.');
  if(H<0)throw Error('الارتفاع لا يكون سالبًا.');
  const maxHeight=V*V/(2*G),left=V*V-2*G*H;
  if(left<0)throw Error('لا يصل الجسم إلى هذا الارتفاع بهذه السرعة.');
  return {maxHeight,speed:Math.sqrt(left),left};
}
return {energies,slope,throwUp,fmt,G};
}));
