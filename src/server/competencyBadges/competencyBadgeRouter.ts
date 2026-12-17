import express from 'express';
import type { Request, Response } from 'express';
import type { CompetencyBadgeServerService } from './competencyBadgeService.ts';

export function createCompetencyBadgeRouter(service: CompetencyBadgeServerService) {
  const router = express.Router();

  router.get('/status', (_req: Request, res: Response) => {
    return res.status(200).json(service.getStatus());
  });

  router.post('/evidences', async (req: Request, res: Response) => {
    const result = await service.submitCompetencyEvidence({
      authorizationHeader: req.headers.authorization,
      rawBody: req.body,
    });
    return res.status(result.status).json(result.body);
  });

  router.post('/adjustments', async (req: Request, res: Response) => {
    const result = await service.applyCompetencyAdjustment({
      authorizationHeader: req.headers.authorization,
      rawBody: req.body,
    });
    return res.status(result.status).json(result.body);
  });

  router.get('/me', async (req: Request, res: Response) => {
    const result = await service.getMyCompetencyBadges({
      authorizationHeader: req.headers.authorization,
    });
    return res.status(result.status).json(result.body);
  });

  return router;
}
