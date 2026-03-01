export interface IErrorSecure {
  path: string;
  message: string;
}

export interface IResponseError {
  seccess: boolean;
  message: string;
  stack?: string | undefined;
  errorSecure: IErrorSecure[];
  error?: any;
  statusCode?: number;
}
