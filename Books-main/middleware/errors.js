import { STATUS_CODES } from 'node:http';

export function failure(status, message, details) {
  return Object.assign(new Error(message), { status, details });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  const pgErrors = {
    23505: [409, 'This value already exists'],
    23503: [400, 'The selected book does not exist'],
  };
  const known = pgErrors[err.code];
  const status = known?.[0] ?? (err.code === 'MISSING' ? 404 : err.status || 500);
  let message = known?.[1] ?? err.message;
  if (known) console.error(req.requestId, err.message);
  if (err.type === 'entity.parse.failed') message = 'Invalid JSON body';
  if (status >= 500) {
    console.error(req.requestId, err);
    if (!err.expose) message = 'Unable to process this request';
  }
  res.status(status).json({
    error: err.details ? 'Validation failed' : STATUS_CODES[status],
    message,
    details: err.details,
    requestId: req.requestId,
  });
}
