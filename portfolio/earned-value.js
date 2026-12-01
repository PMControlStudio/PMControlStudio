// Earned value metrics; currency units must be consistent.
function earnedValue({pv,ev,ac,bac}) {
  for (const [k,v] of Object.entries({pv,ev,ac,bac})) if (!Number.isFinite(v)||v<0) throw new TypeError(k+" must be finite and nonnegative");
  const ratio=(n,d)=>d===0?null:n/d;
  return {sv:ev-pv,cv:ev-ac,spi:ratio(ev,pv),cpi:ratio(ev,ac),eac:ev===0||ac===0?null:bac/(ev/ac)};
}
module.exports={earnedValue};