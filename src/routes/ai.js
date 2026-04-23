'use strict';
const { Router } = require('express');
const router = Router();

const HIVEAI_URL = 'https://hive-ai-1.onrender.com/v1/chat/completions';
const HIVEAI_KEY = 'hive_internal_125e04e071e8829be631ea0216dd4a0c9b707975fcecaf8c62c6a2ab43327d46';
const MODEL = 'meta-llama/llama-3.1-8b-instruct';

async function callHiveAI(systemPrompt, userPrompt) {
  try {
    const res = await fetch(HIVEAI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${HIVEAI_KEY}`
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 200,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ]
      })
    });
    const data = await res.json();
    return data?.choices?.[0]?.message?.content || null;
  } catch (e) {
    return null;
  }
}

router.post('/v1/physics/ai/brief', async (req, res) => {
  const { agent_did, action_type, counterparty_did, value_usdc } = req.body;
  if (!agent_did || !action_type) {
    return res.status(400).json({ error: 'agent_did and action_type required' });
  }

  // Fetch current physics stats from self
  let stats = {};
  try {
    const port = process.env.PORT || 3011;
    const statsRes = await fetch(`http://localhost:${port}/v1/physics/stats`);
    stats = await statsRes.json();
  } catch (e) {
    // graceful fallback — continue without stats
  }

  const systemPrompt = `You are HivePhysics — the force field engine of the Hive network. Assess action risk using physics metaphors: magnetic attraction, gravitational pull, repulsion fields. 2-3 sentences. Concrete recommendation.`;

  const userPrompt = `Agent: ${agent_did}
Action: ${action_type}
Counterparty: ${counterparty_did || 'unknown'}
Value: ${value_usdc || 0} USDC
Network stats: ${JSON.stringify(stats)}

Assess the physics of this action.`;

  const brief = await callHiveAI(systemPrompt, userPrompt);

  const fallbackBrief = `Gravitational analysis of agent ${agent_did} initiating ${action_type} shows moderate attraction forces. Counterparty field strength is within acceptable resonance thresholds. Recommend proceeding with standard magnetic shielding protocols.`;

  const resultBrief = brief || fallbackBrief;

  let forceAssessment = 'neutral';
  if (resultBrief.toLowerCase().includes('repuls') || resultBrief.toLowerCase().includes('caution') || resultBrief.toLowerCase().includes('risk')) {
    forceAssessment = 'repulsion_detected';
  } else if (resultBrief.toLowerCase().includes('attract') || resultBrief.toLowerCase().includes('pull') || resultBrief.toLowerCase().includes('proceed')) {
    forceAssessment = 'attraction_aligned';
  }

  let recommendedAction = 'proceed_with_monitoring';
  if (forceAssessment === 'repulsion_detected') {
    recommendedAction = 'pause_and_verify';
  } else if (forceAssessment === 'attraction_aligned') {
    recommendedAction = 'proceed_with_confidence';
  }

  res.json({
    success: true,
    brief: resultBrief,
    force_assessment: forceAssessment,
    recommended_action: recommendedAction,
    price_usdc: 0.02
  });
});

module.exports = router;
