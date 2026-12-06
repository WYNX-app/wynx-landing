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
  url: 'https://wynx-landing.vercel.app', // Troque pelo seu domínio final depois
  locale: 'pt-BR',
  nav: [
    { label: 'Início', href: '#inicio' },
    { label: 'Recursos', href: '#recursos' },
    { label: 'Como funciona', href: '#como-funciona' },
    { label: 'FAQ', href: '#faq' },
  ],
  analytics: {
    ga4Id: '',
    gtmId: '',
  },
} as const;

// --- CONFIGURAÇÕES DE DOWNLOAD ---
// Links fixos para garantir o funcionamento imediato.
const rawDownloads: DownloadOption[] = [
  {
    platform: 'android',
    label: 'Baixar para Android',
    description: 'Instale o aplicativo no seu dispositivo Android.',
    // Se o arquivo no GitHub não tiver a extensão .apk, remova o ".apk" do final do link abaixo:
    url: 'https://github.com/WYNX-app/wynx-landing/releases/download/v1.0.0/wynx-android.apk', 
  },
  {
    platform: 'desktop',
    label: 'Baixar para computador',
    description: 'Versão desktop para Windows, macOS ou Linux.',
    url: 'https://github.com/WYNX-app/wynx-landing/releases/download/v1.0.0/WYNX.exe', 
  },
];

// Filtra apenas as opções preenchidas
export const downloadOptions: DownloadOption[] = rawDownloads.filter((o) => o.url.length > 0);

// Verifica se só existe uma plataforma (para ir direto pro download)
export const isSinglePlatform = downloadOptions.length === 1;

// Retorna o primeiro link disponível
export function getPrimaryDownloadUrl(): string {
  return downloadOptions[0]?.url ?? '';
}