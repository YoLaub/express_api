import { Router } from 'express';
import { verifyToken, requireRole } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/public', (req, res) => {
    res.json({ message: 'Contenu public accessible à tous' });
});

router.get('/user', verifyToken, (req, res) => {
    res.json({ message: 'Contenu utilisateur (user/moderator/admin)' });
});

router.get('/moderator',
    verifyToken,
    requireRole('moderator', 'admin'),
    (req, res) => {
        res.json({ message: 'Contenu modérateur' });
    }
);

router.get('/admin',
    verifyToken,
    requireRole('admin'),
    (req, res) => {
        res.json({ message: 'Contenu administrateur' });
    }
);

export default router;
