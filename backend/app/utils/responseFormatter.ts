type SuccessResponse<T = unknown> = {
  success: true
  data: T
  message?: string
}

type ErrorResponse = {
  success: false
  error: {
    code?: string
    message: string
    details?: any
  }
}

export const responseFormatter = {
  success<T>(data: T, message = 'Success'): SuccessResponse<T> {
    return {
      success: true,
      data,
      message,
    }
  },

  error(message: string, code?: string, details?: any): ErrorResponse {
    return {
      success: false,
      error: {
        code,
        message,
        details,
      },
    }
  },
}
