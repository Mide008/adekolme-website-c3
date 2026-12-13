// Copy and structure used by the internal pages. Anything marked "pending approval" in the brief is worded conservatively.
export const outcomes: Record<string, [string, string]> = {
  Understand: ['Requirements', 'A shared definition of the requirement.'],
  Assess: ['Infrastructure and constraints', 'A clear view of constraints and options.'],
  Develop: ['Suitable solution', 'A practical, technically suitable solution.'],
  Deliver: ['Procurement, installation, testing and commissioning', 'A system installed, tested and commissioned.'],
  Support: ['Maintenance and lifecycle support', 'Support that continues after handover.']
};
export const consulting = {
  slug: '/services/cross-border-development',
  title: 'Cross-Border Development Consulting',
  descriptor: 'Market Entry, Strategic Partnerships & Ecosystem Development',
  headline: 'Turning Nigerian market potential into commercial reality.',
  intro: 'Adekolme supports European and South African enterprises seeking to enter, establish and expand their presence in Nigeria.',
  body: 'Going beyond business introductions, we help organisations navigate the local commercial, regulatory and cultural landscape, adapt their business models, establish strategic partnerships and develop the operational ecosystems required for sustainable market growth.',
  bridge: 'Our approach bridges international expertise with local market understanding, helping businesses translate opportunities into meaningful commercial relationships and long-term value.',
  areas: ['Nigerian market entry and expansion strategy', 'Strategic business introductions and matchmaking', 'Local and regional partnership development', 'Business model localisation', 'Regulatory and cultural navigation', 'Commercial ecosystem development', 'Sustainable market expansion'],
  pillars: [['01', 'Enter', 'Market entry'], ['02', 'Connect', 'Strategic partnerships'], ['03', 'Grow', 'Ecosystem development']],
  stages: [['Discover', 'Understand the enterprise, its offering and its Nigerian market ambitions.'], ['Localise', 'Align the business model with local commercial, cultural and regulatory conditions.'], ['Connect', 'Identify and facilitate relevant strategic relationships.'], ['Establish', 'Support the development of the local commercial and operational ecosystem.'], ['Grow', 'Support sustainable market development and long-term relationships.']],
  disclaimer: 'Advisory support covers commercial, cultural and partnership orientation. It is not licensed legal advice, and no approval, partnership or commercial outcome is guaranteed.',
  closing: 'Your international ambition. Our local insight.'
};
// Per sector: environment label and contextual service links (anchors on /services)
export const sectorMeta: Record<string, { env: string; links: [string, string][] }> = {
  telecoms: { env: 'Tower and equipment shelter', links: [['Smart locking and audit trails', '/services#protect'], ['Offline activation', '/services#protect'], ['Maintenance', '/services#maintain']] },
  banking: { env: 'Corporate headquarters', links: [['Access control', '/services#protect'], ['Fire detection and suppression', '/services#fire'], ['Façade and branding', '/services#build']] },
  energy: { env: 'Processing facility', links: [['Rugged locking', '/services#protect'], ['Fire safety', '/services#fire'], ['Inspection and servicing', '/services#maintain']] },
  facilities: { env: 'Commercial complex', links: [['Access records', '/services#protect'], ['Fire systems', '/services#fire'], ['Building maintenance', '/services#maintain']] },
  retail: { env: 'Storefront', links: [['Cabinet and cam locks', '/products'], ['Fire alarms', '/services#fire'], ['Exterior branding', '/services#build']] },
  'data-centres': { env: 'Server facility', links: [['Rack and server room access', '/services#protect'], ['Fire protection', '/services#fire'], ['Technical support', '/services#maintain']] },
  logistics: { env: 'Warehouse and distribution centre', links: [['Offline activation', '/services#protect'], ['Gate and container locks', '/products'], ['Patrol verification', '/products']] }
};
export const maintCycle = ['Inspect', 'Service', 'Verify', 'Maintain'];
export const flow = [['Authorise', 'Rights are set per person'], ['Activate', 'The key is activated, online or offline'], ['Access', 'The lock opens for authorised keys'], ['Record', 'Each opening is logged for audit']];
