'use strict';

// Error "esperado": lleva un mensaje seguro para mostrarle al usuario.
class AppError extends Error {
  constructor(status, code, publicMessage, options = {}) {
    super(publicMessage);
    this.name = 'AppError';
    this.status = status;
    this.code = code;
    this.publicMessage = publicMessage;
    this.retryable = Boolean(options.retryable);
    this.detail = options.detail; // solo para logs, nunca se envía al cliente
  }
}

module.exports = { AppError };
