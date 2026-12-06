export type Platform = 'web' | 'android' | 'desktop';

export interface DownloadOption {
  platform: Platform;
  label: string;
  description: string;
  url: string;
  version?: string;
}

// --- CONFIGURAÇÕES DO SITE ---
export const siteConfig = {
  name: 'WYNX',
  tagline: 'Controle inteligente. Gestão simplificada.',
  description:
    'O WYNX é uma solução de controle e gerenciamento inteligente de estoque que organiza produtos, centraliza informações e simplifica a rotina de quem trabalha com mercadorias.',
  url: 'https://wynx-landing.vercel.app', // Você pode trocar pelo seu domínio depois
  locale: 'pt-BR',
  nav: [
    { label: 'Início', href: '#inicio' },
    { label: 'Recursos', href: '#recursos' },
    { label: 'Como funciona', href: '#como-funciona' },
    { label: 'FAQ', href: '#faq' },
  ],
  analytics: {
    ga4Id: '', // Cole seu ID do Google Analytics aqui se tiver
    gtmId: '', // Cole seu ID do GTM aqui se tiver
  },
} as const;

// --- CONFIGURAÇÕES DE DOWNLOAD ---
// Os links estão fixos aqui no código para garantir que funcionem.
// Substitua "wynx-android.apk" e "WYNX.exe" pelos nomes EXATOS dos arquivos no GitHub Releases.
const rawDownloads: DownloadOption[] = [
  {
    platform: 'android',
    label: 'Baixar para Android',
    description: 'Instale o aplicativo no seu dispositivo Android.',
    url: 'https://github.com/WYNX-app/wynx-landing/releases/latest/download/wynx-android.apk', 
  },
  {
    platform: 'desktop',
    label: 'Baixar para computador',
    description: 'Versão desktop para Windows, macOS ou Linux.',
    url: 'https://github.com/WYNX-app/wynx-landing/releases/latest/download/WYNX.exe', 
  },
];

// Filtra apenas as opções que têm um link válido preenchido
export const downloadOptions: DownloadOption[] = rawDownloads.filter((o) => o.url.length > 0);

// Verifica se só existe uma plataforma (para ir direto pro download)
export const isSinglePlatform = downloadOptions.length === 1;

// Verifica se existe pelo menos uma plataforma
export const hasDownloads = downloadOptions.length > 0;

// Retorna o primeiro link disponível
export function getPrimaryDownloadUrl(): string {
  return downloadOptions[0]?.url ?? '';
}