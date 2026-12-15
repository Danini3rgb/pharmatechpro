import express from 'express';
import type { Request, Response } from 'express';
import type { SubjectMedalServerService } from './subjectMedalService.ts';

export function createSubjectMedalRouter(service: SubjectMedalServerService) {
  const router = express.Router();

  router.get('/status', (_req: Request, res: Response) => {
    return res.status(200).json(service.getStatus());
  });

  router.post('/approvals', async (req: Request, res: Response) => {
    const result = await service.submitSubjectApproval({
      authorizationHeader: req.headers.authorization,
      rawBody: req.body,
    });
    return res.status(result.status).json(result.body);
  });

  router.post('/adjustments', async (req: Request, res: Response) => {
    const result = await service.applySubjectAdjustment({
      authorizationHeader: req.headers.authorization,
      rawBody: req.body,
    });
    return res.status(result.status).json(result.body);
  });

  router.get('/me', async (req: Request, res: Response) => {
    const result = await service.getMySubjectMedals({
      authorizationHeader: req.headers.authorization,
    });
    return res.status(result.status).json(result.body);
  });

  return router;
}
