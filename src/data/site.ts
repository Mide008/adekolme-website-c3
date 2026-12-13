import fs from 'node:fs';
import path from 'node:path';
export const enc = (s: string) => [...s].map((c) => '&#' + c.charCodeAt(0) + ';').join('');

export const site = {
  name: 'Adekolme Nigeria Limited',
  short: 'Adekolme',
  phone: '+234 703 766 2660',
  tel: '+2347037662660',
  emails: ['sales@adekolme.com', 'info@adekolme.com'],
  address: 'HFP Eastline Complex, Block D2, Office 371, Lekki Epe Expressway, opposite Abraham Adesanya, Ajah, Lagos, Nigeria',
  hours: 'Monday to Friday, 9 AM to 5 PM',
  maps: 'https://www.google.com/maps/search/?api=1&query=HFP+Eastline+Complex+Lekki+Epe+Expressway+Ajah+Lagos',
  url: 'https://adekolme.com',
  updated: '26 November 2026'
};

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/sectors', label: 'Sectors' },
  { href: '/projects', label: 'Projects' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' }
];

export const hero = {
  eyebrow: 'Integrated technology solutions',
  lines: ['One team.', 'Every system.', 'No gaps.'],
  sub: 'Adekolme designs, installs and maintains the exterior, security and safety systems your building depends on, so nothing falls between contractors.',
  proof: 'Authorised representative of Yebotech Smart Living Solutions in Nigeria. Based in Ajah, Lagos.'
};

export const services = [
  { id: 'protect', n: '01', title: 'Access control and smart security', short: 'Smart keys, locks and audit trails that show who opened what, and when.',
    body: 'As the authorised representative of Yebotech Smart Living Solutions in Nigeria, Adekolme designs, supplies, installs and supports intelligent locking and access management. Keys are electronic, access is logged, and rights can be changed centrally.',
    items: ['Smart keys, locks and padlocks', 'Audit trails and key management', 'Offline and remote key activation', 'System design and commissioning', 'User training and after sales support'] },
  { id: 'fire', n: '02', title: 'Fire detection and suppression', short: 'Detection, alarm and suppression that protect people first and property second.',
    body: 'Fire safety is installed as a system: detect early, alert clearly, suppress where required. We plan, install, test and maintain it so it works on the day it is needed.',
    items: ['Fire detection and alarm systems', 'Notification, call points and sounders', 'Fire suppression systems', 'Testing and commissioning', 'Scheduled maintenance'] },
  { id: 'build', n: '03', title: 'FaÃ§ade, cladding and branding', short: 'Tower cladding and corporate identity installed at height, built to last.',
    body: 'Adekolme designs and installs exterior cladding and faÃ§ade works, including tower top structures that carry a corporate identity, with trained teams working at height.',
    items: ['Tower and crown cladding', 'Building envelope and faÃ§ade', 'Corporate branding on structures', 'High rise installation', 'Work at height execution'] },
  { id: 'maintain', n: '04', title: 'Maintenance and technical support', short: 'The work that keeps every system performing after handover.',
    body: 'Installation is the beginning. We maintain what we build and support what we install, so buildings stay safe, secure and presentable.',
    items: ['Building and exterior maintenance', 'Inspection and servicing', 'Technical assistance', 'Upgrades and replacements', 'Lifecycle support'] }
];

export const steps = [
  ['Understand', 'The facility, environment and the outcome you need.'],
  ['Assess', 'Existing infrastructure and the technologies that suit it.'],
  ['Develop', 'A practical, technically suitable solution.'],
  ['Deliver', 'Procurement, installation, testing and commissioning.'],
  ['Support', 'Maintenance and lifecycle services after handover.']
];

export const sectors = [
  { id: 'telecoms', title: 'Telecoms', need: 'Remote sites and towers need access you can audit and structures that last.', give: ['Smart locking with audit trails', 'Offline key activation for site visits', 'Maintenance and technical support'] },
  { id: 'banking', title: 'Banking and finance', need: 'Headquarters and branches need controlled access, fire safety and a faÃ§ade that represents the brand.', give: ['Access control and key management', 'Fire detection and suppression', 'FaÃ§ade, cladding and branding'] },
  { id: 'energy', title: 'Oil and gas', need: 'Demanding sites need controlled entry, early fire detection and dependable support.', give: ['Rugged smart padlocks and locks', 'Fire detection and suppression', 'Inspection and servicing'] },
  { id: 'facilities', title: 'Facility management', need: 'Managers need fewer contractors, clear records and systems that keep working.', give: ['Access control with audit trails', 'Fire systems and maintenance', 'Building and exterior maintenance'] },
  { id: 'retail', title: 'Retail stores', need: 'Stores need secure storage, safe premises and a recognisable exterior.', give: ['Cabinet, drawer and cam locks', 'Fire detection and alarm', 'Branding and faÃ§ade work'] },
  { id: 'data-centres', title: 'Data centres', need: 'Server halls, cages and racks need strict, auditable access and fire protection that responds before equipment is lost.', give: ['Smart locks with audit trails for cages, racks and server rooms', 'Fire detection and suppression', 'Inspection, servicing and technical support'] },
  { id: 'logistics', title: 'Logistics', need: 'Fleets, depots and drop off points need key control without constant connectivity.', give: ['Offline key activation at drop offs', 'Smart padlocks for gates and containers', 'Patrol and checkpoint verification'] }
];

export const projects = [
  { slug: 'zenith', title: 'Zenith Bank headquarters', service: 'Design and installation', place: 'Lagos', pillar: 'Build and brand',
    summary: 'A landmark exterior project for a leading Nigerian bank, awarded to Adekolme and carried from design through installation.',
    facts: [['Client', 'Zenith Bank'], ['Location', 'Lagos, Nigeria'], ['Adekolme scope', 'Design and installation'], ['Delivery', 'Built from scratch']],
    photo: '/x/zenith-aerial.webp', film: '/x/zenith-film.mp4', poster: '/x/zenith-poster.webp',
    gallery: [['/x/zenith-build-1.webp', 'Cladding panels being fitted to the tower frame'], ['/x/zenith-build-2.webp', 'Panels going up on the rooftop structure'], ['/x/zenith-done.webp', 'The finished tower, branded for the bank']] },
  { slug: 'civic-tower', title: 'Civic Tower', service: 'Maintenance', place: 'Lagos', pillar: 'Maintain', photo: '/x/civic-night.webp', alt: 'Civic Tower in Lagos lit green at night',
    summary: 'Ongoing maintenance of a corporate tower, keeping the building performing and presentable.',
    facts: [['Building', 'Civic Tower'], ['Location', 'Lagos, Nigeria'], ['Adekolme scope', 'Maintenance'], ['Relationship', 'Ongoing']] }
];

export const faq = [
  ['What does Adekolme do?', 'We design, install and maintain access control, fire safety, faÃ§ade and cladding systems, and the technical support that keeps them working.'],
  ['Who do you work with?', 'Banks, telecoms, oil and gas operators, data centres, facility managers, retail businesses and logistics companies.'],
  ['Do you only supply products?', 'No. We provide system design, supply, installation, commissioning, training and after sales support.'],
  ['Which Yebotech products can you supply?', 'Smart keys, locks, padlocks, cylinders, activation and checkpoint units, sync stations and apps. See the products page.'],
  ['How do I request a quote?', 'Call or email us with a short description of your site and needs. We reply on business days.'],
  ['Do you maintain what you install?', 'Yes. Maintenance and technical support are part of how we work.']
];

const pad = ['Key powered, no batteries', 'IP67 rated stainless steel core', 'Titalium alloy body, double bolted hardened steel shackle', 'One year warranty'];
export const cats = [['all', 'All'], ['keys', 'Keys and plugs'], ['cam', 'Camlocks'], ['cyl', 'Cylinders'], ['pad', 'Padlocks'], ['act', 'Activation'], ['sync', 'Sync and apps'], ['bespoke', 'Bespoke'], ['support', 'Support and training']];
export const products = [
  ['key-gen15', 'Gen 1.5 Smart Key (NFC)', 'YK16-KEYB-04', 'keys', 'A durable NFC smart key for high security access control in commercial and industrial settings, compatible with multiple Yebotech locking systems.', ['NFC', 'Commercial and industrial use']],
  ['key-gen2', 'Gen 2 Smart Key (Bluetooth)', 'YK20-KEYB-01', 'keys', 'The latest generation key, built for residential and commercial use with strong wear resistance and seamless integration with Yebotech locks.', ['Bluetooth', 'Background sync with the app']],
  ['plug-ss', 'Electronic Plug, Stainless Steel', 'YK16-SSPLUG-01', 'keys', 'A stainless steel electronic plug for offices, secure storage and specialised installations, with minimal maintenance.', ['Stainless steel', 'Low maintenance']],
  ['cam-indoor', 'Cam Lock, Indoor (Die-Cast)', 'YL15-CAM-02', 'cam', 'Protects cabinets, lockers and enclosures indoors, with a smooth mechanism and sturdy die cast construction.', ['Indoor use', 'Die cast body']],
  ['cam-outdoor', 'Cam Lock, Outdoor (Stainless Steel)', 'YL20-SSCAM-01', 'cam', 'A stainless steel cam lock resistant to rust and corrosion, for outdoor cabinets, lockers and enclosures.', ['Corrosion resistant', 'Outdoor use']],
  ['push-lock', 'Push Lock', 'YL15-PLK-01', 'cam', 'A push to lock mechanism for fast, secure locking in tight or high traffic environments.', ['Push to lock', 'Low maintenance']],
  ['drawer-lock', 'Cabinet Drawer Lock', 'YL15-CDL-01', 'cam', 'A compact lock for filing cabinets, medication drawers and tool storage.', ['Compact', 'Enclosed installations']],
  ['cyl-single', 'Single Sided Electronic Cylinder', 'YL20-SSC-01', 'cyl', 'A Euro profile electronic cylinder with controlled access on one side, for offices, storage units and entry points.', ['Euro profile', 'Electronic integration']],
  ['cyl-double', 'Double Sided Electronic Cylinder', 'YL20-DSC-01', 'cyl', 'A Euro profile electronic cylinder with key control on both sides of the door.', ['Euro profile', 'Both sides']],
  ['cyl-thumb', 'Thumb Turn Electronic Cylinder', 'YL20-TTC-01', 'cyl', 'A Euro profile electronic cylinder with a thumb turn for easy exit and electronic key access from outside.', ['Euro profile', 'Thumb turn']],
  ['pad-composite', 'Composite Padlock, 6 mm Shackle', 'YL15-PDL-02', 'pad', 'A cost effective zinc die cast open shackle sleeve housing the Yebotech plug, designed for outdoor use.', ['Outdoor use', 'Zinc die cast']],
  ['pad-40', '40 mm HQ Smart Padlock, 6 mm Shackle', 'YL20-PDL-07', 'pad', 'A lightweight, cost effective medium security padlock pairing the Yebotech electro mechanical cylinder with the ABUS 83. Eight colours for easy identification.', pad],
  ['pad-45', '45 mm HQ Smart Padlock, 8 mm Shackle', 'YL20-PDL-06', 'pad', 'A 45 mm medium security padlock with a key powered digital access system. Eight colours for easy identification.', pad],
  ['pad-45-cover', '45 mm HQ Smart Padlock with Weatherproof Cover', 'YL20-PDL-02', 'pad', 'The 45 mm padlock with a weatherproof cover, designed for outdoor use.', pad],
  ['pad-50', '50 mm HQ Smart Padlock, 9.5 mm Shackle', 'YL20-PDL-08', 'pad', 'A reliable medium security padlock with a 9.5 mm shackle, lightweight and cost effective.', pad],
  ['pad-55-rock', '55 mm HQ Rock Smart Padlock, 11.5 mm Shackle', 'YL20-PDL-04', 'pad', 'A strong medium security padlock available in brass and silver for easy identification.', pad],
  ['pad-55-closed', '55 mm HQ Smart Padlock, Closed Shackle', 'YL20-PDL-01', 'pad', 'A closed shackle design that gives extra protection against cutting and tampering. Available in brass and silver.', pad],
  ['pad-80', '80 mm HQ Smart Padlock, 15 mm Shackle', 'YL20-PDL-05', 'pad', 'The heavy duty option in the range, offering a high level of security. Available in brass and silver.', pad],
  ['puck', 'Smart Puck Lock', 'YL20-HPL-01', 'pad', 'A compact, round, shackle protected lock that resists cutting and tampering. Ideal for critical gates, storage units and utility boxes.', ['Key powered, no batteries', 'IP67 rated stainless steel core', 'One year warranty']],
  ['submariner', '53 mm HQ Submariner Padlock, Weatherproof Cover', 'YL20-PDL-15', 'pad', 'A Yebotech compatible ABUS Submariner with high corrosion resistance, ideal for marine and outdoor environments.', ['Corrosion resistant', 'Reinforced stainless steel core', 'One year warranty']],
  ['shroud', 'Digital Padlock Shroud', 'YL20-PDLSHR-01', 'pad', 'Houses a Yebotech ABUS 83/55 digital padlock bolted over a conventional cabinet lockset, forming a tough, vandal resistant unit.', ['3 mm and 6 mm stainless steel', 'Nine tamper resistant M5 carriage bolts']],
  ['activation-plug', 'Activation Plug', 'YT15-ACTP-01', 'act', 'An offline tool that activates a Yebotech key for a set period with no signal or network. Made for technicians at remote sites and for logistics drop offs.', ['Works offline', 'Remote sites and logistics']],
  ['patrol', 'Verification and Patrol Checkpoint Unit', 'YT15-CHP-02', 'act', 'Offline verification of authorised access, key activation and patrol checkpoint tracking, with no network needed.', ['Works offline', 'Patrol tracking']],
  ['key-switch', 'Electronic Key Switch', 'YT20-ESTRIKE-01', 'act', 'A programmable, tamper resistant device that activates circuits or machinery with Yebotech keys, with audit trails and time based access through YeboManager.', ['Audit trails', 'Time based access']],
  ['app', 'YeboMobile App (iOS and Android)', 'YL20-APP-01', 'sync', 'Key sync and activation on a phone. Gen 2 Bluetooth keys can sync in the background. Full management needs a YeboManager account.', ['iOS and Android', 'Background sync']],
  ['sync-station', 'Multi-Function Sync Station', 'YSS-GSMI-01', 'sync', 'Retrieves access logs and audit trails from a key and updates it with new permissions, over USB, GSM or Bluetooth, offline or remotely.', ['USB, GSM or Bluetooth', 'Offline or remote updates']],
  ['pad-45-black', '45 mm HQ Smart Padlock, 8 mm Shackle (Black)', 'YL20-PDL-03', 'pad', 'A black 45 mm padlock that balances security, durability and a modern look. The Titalium aluminium alloy body is much lighter than brass, and the 8 mm hardened steel shackle resists cutting and forced entry. Suited to gates, lockers, storage units and outdoor equipment.', ['Titalium aluminium alloy body', '8 mm hardened steel shackle', 'Corrosion resistant black finish']],
  ['display-lock', 'Cellphone Display Lock', '', 'bespoke', 'A tamper resistant lock for displaying cellphones and handheld devices securely in retail stores, so customers can see the device and staff stay in control of it.', ['Tamper resistant', 'Retail device display']],
  ['key-safe', 'Secure Key Storage Cylinder, 50 mm', 'YL16-KEYSAFE-01', 'bespoke', 'A compact, secure way to store and manage keys. It protects keys from unauthorised access, lets authorised staff retrieve them quickly and reduces the risk of lost or misplaced keys. Built for businesses, security teams and industrial sites.', ['50 mm design', 'Controlled key retrieval']],
  ['strike', 'Electronic Strike Lock', '', 'bespoke', 'An access control lock for remote and secure entry management. It works with electronic access systems to control entry through doors and gates, with keyless entry and remote activation. Suited to offices, apartments and secure facilities.', ['Keyless entry', 'Remote activation']],
  ['svc-100', 'Service and Maintenance Package', 'SVC-100', 'support', 'Routine inspections, software updates, troubleshooting and minor repairs for your access control systems, to cut downtime and prevent security risks. Quoted on request.', ['Routine inspections', 'Software updates', 'Troubleshooting and minor repairs']],
  ['setup-site', 'On site Setup and Training', '', 'support', 'Our team sets up your system at your site and trains your people to run it. Quoted on request.', ['On site setup', 'User training']],
  ['setup-virtual', 'Virtual Setup', '', 'support', 'Remote setup assistance for security and access control systems when a site visit is not needed. Quoted on request.', ['Remote setup', 'Configuration help']],
  ['train-virtual', 'Virtual Training and Support', '', 'support', 'Remote troubleshooting, configuration and technical support for your team. Quoted on request.', ['Remote training', 'Troubleshooting']]
].map((row: (string | string[])[]) => ({ id: String(row[0] ?? ""), name: String(row[1] ?? ""), code: String(row[2] ?? ""), cat: String(row[3] ?? ""), desc: String(row[4] ?? ""), feats: Array.isArray(row[5]) ? row[5] : [] }));

// Only show what has real photography. Add public/p/<id>.webp to bring a product back; add a photo to a project to publish it.
const hasPhoto = (id: string) => fs.existsSync(path.join(process.cwd(), 'public', 'p', id + '.webp'));
export const shown = products.filter((p) => hasPhoto(p.id));
export const shownCats = cats.filter((c) => c[0] === 'all' || shown.some((p) => p.cat === c[0]));
export const shownProjects = projects;
