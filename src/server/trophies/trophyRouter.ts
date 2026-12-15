import express from 'express';
import type { Request, Response } from 'express';
import type { TrophyServerService } from './trophyService.ts';

export function createTrophyRouter(service: TrophyServerService) {
  const router = express.Router();

  router.get('/status', (_req: Request, res: Response) => {
    return res.status(200).json(service.getStatus());
  });

  router.post('/attempts', async (req: Request, res: Response) => {
    const result = await service.submitAttempt({
      authorizationHeader: req.headers.authorization,
      rawBody: req.body,
    });
    return res.status(result.status).json(result.body);
  });

  router.post('/adjustments', async (req: Request, res: Response) => {
    const result = await service.applyAdjustment({
      authorizationHeader: req.headers.authorization,
      rawBody: req.body,
    });
    return res.status(result.status).json(result.body);
  });

  router.get('/me', async (req: Request, res: Response) => {
    const result = await service.getMyTrophies({
      authorizationHeader: req.headers.authorization,
    });
    return res.status(result.status).json(result.body);
  });

  return router;
}
