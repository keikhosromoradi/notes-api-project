import { Request, Response, NextFunction } from 'express';

export function checkRole(allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;

    if (!user || !allowedRoles.includes(user.role)) {
      return res.status(403).json({ error: 'شما اجازه انجام این کار را ندارید' });
    }

    next();
  };
}
