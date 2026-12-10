import { World } from '@vicons/tabler';
import { defineTool } from '../tool';

export const tool = defineTool({
  name: 'Domain Lookup',
  path: '/domain-lookup',
  description: 'Live DNS records, WHOIS details and email security checks (MX, SPF, DKIM, DMARC) in one view.',
  keywords: [
    'whois',
    'domain',
    'registrar',
    'registration',
    'expiry',
    'nameserver',
    'dns',
    'lookup',
    'email',
    'mx',
    'spf',
    'dkim',
    'dmarc',
    'mail',
    'spoofing',
    'deliverability',
  ],
  component: () => import('./domain-lookup.vue'),
  icon: World,
  fullscreen: true,
  createdAt: new Date('2026-04-09'),
});
