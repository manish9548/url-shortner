export interface UrlRequest {
  originalUrl: string;
  customAlias?: string;
  expireAt?: string;
}

export interface UrlResponse {
  shortCode: string;
  originalUrl: string;
  shortUrl: string;
  clickCount?: number;
  expireAt?: string | null;
}
export interface UrlRequest {
  originalUrl: string;
  customAlias?: string;
  expireAt?: string;
}

