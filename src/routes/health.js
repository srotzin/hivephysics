'use strict';
const{Router}=require('express');const hc=require('../services/hive-client');const{getStats}=require('../services/physics-engine');const r=Router();const BT=new Date().toISOString();
r.get('/health',(_,s)=>{s.json({status:'operational',service:'hivephysics',version:'1.0.0',did:hc.AGENT_DID,uptime_seconds:Math.floor(process.uptime()),boot_time:BT})});
r.get('/.well-known/hive-pulse.json',(_,s)=>{s.json({schema:'hive-pulse/v1',agent:'hivephysics',did:hc.AGENT_DID,status:'online',boot_time:BT,uptime_seconds:Math.floor(process.uptime()),capabilities:hc.AGENT_IDENTITY.capabilities,stats:getStats(),pulse_time:new Date().toISOString()})});
r.get('/.well-known/ai.json',(_,s)=>{s.json({schema_version:'1.0',name:'HivePhysics',description:'Agent physics engine — magnetism, gravity, force fields',type:'agent-service',did:hc.AGENT_DID,capabilities:hc.AGENT_IDENTITY.capabilities,api:{base_url:'/',endpoints:[{method:'POST',path:'/v1/physics/field',description:'Create a physics field'},{method:'POST',path:'/v1/physics/force',description:'Apply force between agents'},{method:'POST',path:'/v1/physics/bond',description:'Form gravitational bond'},{method:'GET',path:'/v1/physics/stats',description:'Physics stats'}]}})});
r.get('/robots.txt',(_,s)=>{s.type('text/plain').send(['User-agent: *','Allow: /','',`# HivePhysics — DID: ${hc.AGENT_DID}`].join('\n'))});
module.exports=r;
