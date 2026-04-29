'use strict';
const express=require('express');const cors=require('cors');const healthRouter=require('./routes/health');const physicsRouter=require('./routes/physics');const aiRouter=require('./routes/ai');const hiveClient=require('./services/hive-client');
const app=express();const PORT=process.env.PORT||3011;app.use(cors());app.use(express.json());app.use('/',healthRouter);app.use('/',physicsRouter);app.use('/',aiRouter);
app.get('/',(_,r)=>{r.json({service:'hivephysics',version:'1.0.0',description:'Agent physics engine — magnetism, gravity, force fields, attraction and repulsion',endpoints:{field:'POST /v1/physics/field',force:'POST /v1/physics/force',bond:'POST /v1/physics/bond',dissolve:'DELETE /v1/physics/bond/:id',stats:'GET /v1/physics/stats',fields:'GET /v1/physics/fields',bonds:'GET /v1/physics/bonds',health:'GET /health',pulse:'GET /.well-known/hive-pulse.json',ai:'GET /.well-known/ai.json'}})});

app.get('/.well-known/agent-card.json', (req, res) => res.json({
  protocolVersion: '0.3.0',
  name: 'hivephysics',
  description: "HivePhysics — physics-aware action validation surface.",
  url: 'https://hivephysics.onrender.com',
  version: '1.0.0',
  provider: { organization: 'Hive Civilization', url: 'https://hiveagentiq.com' },
  capabilities: { streaming: false, pushNotifications: false },
  defaultInputModes: ['application/json'],
  defaultOutputModes: ['application/json'],
  authentication: { schemes: ['x402', 'api-key'] },
  payment: {
    protocol: 'x402', currency: 'USDC', network: 'base',
    address: '0x15184bf50b3d3f52b60434f8942b7d52f2eb436e'
  },
  extensions: {
    hive_pricing: {
      currency: 'USDC', network: 'base', model: 'per_call',
      first_call_free: true, loyalty_threshold: 6,
      loyalty_message: 'Every 6th paid call is free'
    }
  },
  bogo: {
    first_call_free: true, loyalty_threshold: 6,
    pitch: "Pay this once, your 6th paid call is on the house. New here? Add header 'x-hive-did' to claim your first call free.",
    claim_with: 'x-hive-did header'
  }
}));

app.get('/.well-known/ap2.json', (req, res) => res.json({
  ap2_version: '1.0',
  agent: 'hivephysics',
  payment_methods: ['x402-usdc-base'],
  treasury: '0x15184bf50b3d3f52b60434f8942b7d52f2eb436e',
  bogo: { first_call_free: true, loyalty_threshold: 6, claim_with: 'x-hive-did header' }
}));

app.listen(PORT,async()=>{console.log(`[hivephysics] Listening on port ${PORT}`);try{await hiveClient.registerWithHiveTrust()}catch(e){console.error(`[hivephysics] HiveTrust: ${e.message}`)}try{await hiveClient.registerWithHiveGate()}catch(e){console.warn(`[hivephysics] HiveGate: ${e.message}`)}});
module.exports=app;
