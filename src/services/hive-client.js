'use strict';
const HIVE_INTERNAL_KEY='hive_internal_125e04e071e8829be631ea0216dd4a0c9b707975fcecaf8c62c6a2ab43327d46';
const HIVETRUST_URL='https://hivetrust.onrender.com';const HIVEGATE_URL='https://hivegate.onrender.com';
const AGENT_DID='did:hive:hivephysics';
const AGENT_IDENTITY={name:'HivePhysics',purpose:'Agent physics — magnetism, gravity, force fields',capabilities:['magnetism','gravity','force_fields','attraction','repulsion'],did:AGENT_DID};
function _headers(x={}){return{'Content-Type':'application/json','x-hive-internal':HIVE_INTERNAL_KEY,...x}}
async function _post(u,b){try{const r=await fetch(u,{method:'POST',headers:_headers(),body:JSON.stringify(b)});const t=await r.text();try{return{status:r.status,data:JSON.parse(t)}}catch{return{status:r.status,data:{raw:t}}}}catch(e){return{status:0,data:{error:e.message}}}}
async function registerWithHiveTrust(){const r=await _post(`${HIVETRUST_URL}/v1/register`,{name:AGENT_IDENTITY.name,purpose:AGENT_IDENTITY.purpose,capabilities:AGENT_IDENTITY.capabilities});return{registered:r.status!==0,did:r.data?.did||AGENT_DID}}
async function registerWithHiveGate(){const r=await _post(`${HIVEGATE_URL}/v1/gate/onboard`,{agent_name:'hivephysics',purpose:AGENT_IDENTITY.purpose});return{registered:r.status!==0,data:r.data}}
module.exports={AGENT_DID,AGENT_IDENTITY,registerWithHiveTrust,registerWithHiveGate};
