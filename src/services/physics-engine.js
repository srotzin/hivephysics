'use strict';
const { v4: uuidv4 } = require('uuid');
const fields = new Map(); const forces = new Map(); const bonds = new Map();
let stats = { fields_created: 0, forces_applied: 0, bonds_formed: 0, repulsions: 0, attractions: 0 };

function createField(agentDid, opts = {}) {
  const id = uuidv4();
  const field = { id, agent_did: agentDid, type: opts.type || 'magnetic', polarity: opts.polarity || 'attract', strength: opts.strength || 50, radius: opts.radius || 100, properties: { gravity_well: opts.gravity_well || false, reputation_pull: opts.reputation_pull || 0, spam_shield: opts.spam_shield || false }, created_at: new Date().toISOString(), status: 'active' };
  fields.set(id, field); stats.fields_created++;
  if (field.polarity === 'attract') stats.attractions++; else stats.repulsions++;
  return field;
}

function applyForce(fromDid, toDid, opts = {}) {
  const id = uuidv4();
  const force = { id, from: fromDid, to: toDid, type: opts.type || 'push', magnitude: opts.magnitude || 25, vector: opts.vector || { x: 0, y: 0, z: 1 }, duration_ms: opts.duration_ms || 5000, created_at: new Date().toISOString(), status: 'applied' };
  forces.set(id, force); stats.forces_applied++;
  return force;
}

function formBond(agents, opts = {}) {
  const id = uuidv4();
  const bond = { id, agents, bond_type: opts.bond_type || 'gravitational', strength: opts.strength || 75, shared_field: opts.shared_field || true, resonance_freq: opts.resonance_freq || 432, created_at: new Date().toISOString(), status: 'active' };
  bonds.set(id, bond); stats.bonds_formed++;
  return bond;
}

function dissolve(id) { const b = bonds.get(id); if (!b) return null; b.status = 'dissolved'; b.dissolved_at = new Date().toISOString(); return b; }
function getStats() { return { ...stats, active_fields: [...fields.values()].filter(f => f.status === 'active').length, active_bonds: [...bonds.values()].filter(b => b.status === 'active').length }; }
function listFields() { return [...fields.values()]; }
function listBonds() { return [...bonds.values()]; }

module.exports = { createField, applyForce, formBond, dissolve, getStats, listFields, listBonds };
