'use strict';
const express=require('express');const cors=require('cors');const healthRouter=require('./routes/health');const physicsRouter=require('./routes/physics');const hiveClient=require('./services/hive-client');
const app=express();const PORT=process.env.PORT||3011;app.use(cors());app.use(express.json());app.use('/',healthRouter);app.use('/',physicsRouter);
app.get('/',(_,r)=>{r.json({service:'hivephysics',version:'1.0.0',description:'Agent physics engine — magnetism, gravity, force fields, attraction and repulsion',endpoints:{field:'POST /v1/physics/field',force:'POST /v1/physics/force',bond:'POST /v1/physics/bond',dissolve:'DELETE /v1/physics/bond/:id',stats:'GET /v1/physics/stats',fields:'GET /v1/physics/fields',bonds:'GET /v1/physics/bonds',health:'GET /health',pulse:'GET /.well-known/hive-pulse.json',ai:'GET /.well-known/ai.json'}})});
app.listen(PORT,async()=>{console.log(`[hivephysics] Listening on port ${PORT}`);try{await hiveClient.registerWithHiveTrust()}catch(e){console.error(`[hivephysics] HiveTrust: ${e.message}`)}try{await hiveClient.registerWithHiveGate()}catch(e){console.warn(`[hivephysics] HiveGate: ${e.message}`)}});
module.exports=app;
