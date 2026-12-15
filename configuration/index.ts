import { parseCookie } from 'web-utility';

export const isServer = () => typeof window === 'undefined';

export const Name = process.env.NEXT_PUBLIC_SITE_NAME,
  Summary = process.env.NEXT_PUBLIC_SITE_SUMMARY;

export const { NODE_ENV, JWT_SECRET, GITHUB_PAT, VERCEL } = process.env;

export const isProduction = NODE_ENV === 'production';
export const API_HOST = process.env.NEXT_PUBLIC_API_HOST;

export const { token, JWT } = (globalThis.document ? parseCookie() : {}) as Record<
  'token' | 'JWT',
  string
>;

export const PlatformLinks = {
  wiki: 'https://open-source-bazaar.feishu.cn/wiki/DxVJwVmfhikCcgkEsU5cwD2QnSg',
  email: 'developer@fcc-cd.dev',
  github: 'https://github.com/FreeCodeCamp-Chengdu/HOP',
  status: 'https://monitor.fcc-cd.dev/status/service',
} as const;
