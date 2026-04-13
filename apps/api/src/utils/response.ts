export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: unknown;
}

export const response = {
  success<T>(
    params: { message?: string; data?: T } | string = {},
  ): ApiResponse<T> {
    // Allow backward compatibility with string parameter
    if (typeof params === "string") {
      return {
        success: true,
        message: params,
      };
    }

    return {
      success: true,
      message: params.message || "success",
      data: params.data,
    };
  },

  fail(
    params: { message: string; errors?: unknown } | string,
  ): ApiResponse<null> {
    // Allow backward compatibility with string parameter
    if (typeof params === "string") {
      return {
        success: false,
        message: params,
      };
    }

    return {
      success: false,
      message: params.message,
      errors: params.errors,
    };
  },
};
