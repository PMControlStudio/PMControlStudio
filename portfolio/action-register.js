// Classify an action register at an explicit UTC date.
function classify(actions,asOf){
  const date=s=>{if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s)||Number.isNaN(Date.parse(s))||new Date(s).toISOString().slice(0,10)!==s)throw new Error("Invalid date");return s};
  date(asOf);return actions.map(a=>{date(a.due);if(!["open","in-progress","closed"].includes(a.status))throw new Error("Invalid status");return {...a,flag:a.status==="closed"?"closed":a.due<asOf?"overdue":a.due===asOf?"due-today":"upcoming"}});
}
module.exports={classify};