import type { NextFunction, Request, Response } from 'express'
import { ZodError } from 'zod'

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message)
  }
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    res.status(400).json({
      message: 'Validation failed',
      errors: err.flatten().fieldErrors,
    })
    return
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message })
    return
  }

  // Body parser errors can include the entire submitted message.
  if (err instanceof Error && 'type' in err) {
    if (err.type === 'entity.too.large') {
      res.status(413).json({ message: 'Request too large.' })
      return
    }
    if (err.type === 'encoding.unsupported' || err.type === 'charset.unsupported') {
      res.status(415).json({ message: 'Unsupported request encoding.' })
      return
    }
    if (err.type === 'entity.parse.failed' || err.type === 'request.size.invalid' || err.type === 'request.aborted') {
      res.status(400).json({ message: 'Invalid request body.' })
      return
    }
  }

  console.error('Unexpected API error')
  res.status(500).json({ message: 'Something went wrong. Please try again later.' })
}
