// Compare two BOQs by stable, unique item ID.
function reconcile(baseline,current){
  function index(rows){const out=new Map();for(const r of rows){if(typeof r.id!=="string"||!r.id||out.has(r.id))throw new Error("Invalid or duplicate ID");if(!Number.isFinite(r.qty)||r.qty<0||!Number.isFinite(r.rate)||r.rate<0)throw new Error("Invalid qty/rate");out.set(r.id,r.qty*r.rate)}return out}
  const b=index(baseline),c=index(current);
  return [...new Set([...b.keys(),...c.keys()])].sort().map(id=>({id,baseline:b.get(id)??0,current:c.get(id)??0,variance:(c.get(id)??0)-(b.get(id)??0),status:!b.has(id)?"added":!c.has(id)?"removed":b.get(id)===c.get(id)?"unchanged":"changed"}));
}
module.exports={reconcile};