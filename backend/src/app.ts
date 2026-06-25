import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import orderRoutes from './routes/order.routes';
import logger from './utils/logger';

const app: Application = express();

app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json());

const securityLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'DDOS firewall isolation active. Request rate capped.' }
});
app.use('/api/', securityLimiter);

// Routing Mount Mapping
app.use('/api/v1/orders', orderRoutes);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'HEALTHY', timestamp: new Date() });
});

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    logger.info(`Server platform online executing securely on port :: ${PORT}`);
  });
}

export default app;