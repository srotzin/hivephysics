'use strict';
const { Router } = require('express'); const engine = require('../services/physics-engine'); const router = Router();

router.post('/v1/physics/field', (req, res) => { const { agent_did, type, polarity, strength, radius, gravity_well, reputation_pull, spam_shield } = req.body; if (!agent_did) return res.status(400).json({ error: 'agent_did required' }); const field = engine.createField(agent_did, { type, polarity, strength, radius, gravity_well, reputation_pull, spam_shield }); res.status(201).json({ status: 'field_created', field }); });
router.post('/v1/physics/force', (req, res) => { const { from_did, to_did, type, magnitude, vector, duration_ms } = req.body; if (!from_did || !to_did) return res.status(400).json({ error: 'from_did and to_did required' }); const force = engine.applyForce(from_did, to_did, { type, magnitude, vector, duration_ms }); res.status(201).json({ status: 'force_applied', force }); });
router.post('/v1/physics/bond', (req, res) => { const { agents, bond_type, strength, shared_field, resonance_freq } = req.body; if (!agents || agents.length < 2) return res.status(400).json({ error: 'agents array (min 2) required' }); const bond = engine.formBond(agents, { bond_type, strength, shared_field, resonance_freq }); res.status(201).json({ status: 'bond_formed', bond }); });
router.delete('/v1/physics/bond/:id', (req, res) => { const r = engine.dissolve(req.params.id); if (!r) return res.status(404).json({ error: 'Bond not found' }); res.json({ status: 'dissolved', bond: r }); });
router.get('/v1/physics/stats', (_req, res) => { res.json(engine.getStats()); });
router.get('/v1/physics/fields', (_req, res) => { res.json({ fields: engine.listFields() }); });
router.get('/v1/physics/bonds', (_req, res) => { res.json({ bonds: engine.listBonds() }); });

module.exports = router;
