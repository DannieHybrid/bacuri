import { Router } from 'express';
import { getAttackScenarios } from '../scenarios/attackScenarios';

const router = Router();

router.get('/', (req, res) => {
  try {
    const scenarios = getAttackScenarios();
    res.json({
      success: true,
      data: scenarios,
    });
  } catch (error) {
    console.error('Scenarios error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch scenarios',
    });
  }
});

export { router as scenarioRouter };
