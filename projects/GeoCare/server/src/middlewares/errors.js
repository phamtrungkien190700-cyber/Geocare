export function handleNotFound(_request, response) {
  response.status(404).json({
    error: { code: 'NOT_FOUND', message: 'Endpoint not found.' },
  });
}

export function handleError(error, _request, response, next) {
  if (response.headersSent) {
    return next(error);
  }

  if (error.status >= 400 && error.status < 500) {
    return response.status(error.status).json({
      error: { code: 'INVALID_REQUEST', message: 'Invalid request.' },
    });
  }

  return response.status(500).json({
    error: { code: 'INTERNAL_ERROR', message: 'Internal server error.' },
  });
}
