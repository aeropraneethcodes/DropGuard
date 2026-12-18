// Prefix browser URLs only. Output folders are relative to the Pages root.
export const project = '/DropGuard'
export const sitePath = (path: string) => project + path

export const pages = {
  home: {
    path: '/',
    label: 'Home',
    title: 'DropGuard | Impact protection for small drones',
    description:
      'Explore DropGuard’s replaceable cartridge concept for small aircraft, the three rib geometries under study and the Insight inspection prototype.',
  },
  technology: {
    path: '/technology/',
    label: 'Technology',
    title: 'Technology | DropGuard',
    description:
      'See how the proposed cartridge and mount fit together, why sensor clearance matters and how a mechanical indicator could record compression.',
  },
  research: {
    path: '/research/',
    label: 'Research',
    title: 'Cartridge research | DropGuard',
    description:
      'Compare three equal-volume cartridge models in 3D and read the planned study of peak loads, mass and energy dissipation.',
  },
  insight: {
    path: '/insight/',
    label: 'Insight',
    title: 'DropGuard Insight | Component records',
    description:
      'See how the Insight prototype uses QR labels to connect a cartridge to its impact reports, inspections and replacement history.',
  },
  about: {
    path: '/about/',
    label: 'About',
    title: 'About the founders | DropGuard',
    description:
      'How a gift led Praneeth Aravelli and Salem Safadi to study impact protection and post-landing inspection for the Conrad Challenge.',
  },
  paper: {
    path: '/research/prospectus/',
    label: 'Prospectus',
    title: 'Research prospectus | DropGuard',
    description:
      'The original study proposal for integrated passive impact protection, indicator reliability and incident documentation.',
  },
  demo: {
    path: '/insight/sample/',
    label: 'Label demo',
    title: 'Sample equipment record | DropGuard',
    description: 'Try the original DG-001 label demonstration with local example records.',
  },
  missing: {
    path: '/404/',
    label: 'Page not found',
    title: 'Page not found | DropGuard',
    description: 'Return to the DropGuard website.',
  },
} as const

export type Page = keyof typeof pages
export const navigation: Page[] = ['home', 'technology', 'research', 'insight', 'about']

export const specimens = [
  {
    id: 'C01',
    name: 'Straight uniform ribs',
    width: '1.20 mm throughout',
    copy: 'Three straight ribs give us a baseline for testing what changes when we add folds.',
  },
  {
    id: 'C03',
    name: 'Uniform folded ribs',
    width: '1.20 mm throughout',
    copy: 'The folds introduce bends at fixed heights. Comparing C03 with C01 isolates the change in rib path.',
  },
  {
    id: 'P01',
    name: 'Graded folded ribs',
    width: '0.85 mm to 1.55 mm',
    copy: 'The ribs follow the C03 path but widen from bottom to top. We want to see whether the thin end folds first.',
  },
] as const

export type SpecimenId = (typeof specimens)[number]['id']

export const reading = [
 ['Wu et al. · Scientific Reports, 2026','Energy absorption and rebound behavior of 3D-printed TPU lattice structures','https://doi.org/10.1038/s41598-026-36271-1','This group compared five uniform and graded TPU structures for UAV landing gear. Our open ribs still need their own tests.'],
 ['Suspension travel · US 2020/0324848 A1','Cycle suspension with rotation sensor','https://patents.google.com/patent/US20200324848A1/en','The background describes an O-ring that stays at the end of a compression stroke. We need to check whether a small marker on a drone cartridge could do that reliably.'],
 ['Anni et al. · Composites Part C, 2022','Flexible density-graded TPU honeycombs','https://rdw.rowan.edu/engineering_facpub/199/','Grading changed how honeycombs took up energy at small deformations. We use a different rib geometry.'],
 ['University of Alberta · Solid mechanics','Triangular elements','https://engcourses-uofa.ca/books/introduction-to-solid-mechanics/finite-element-analysis/two-dimensional-solid-elements/triangular-elements/','The constant-strain triangle used to estimate stiffness in our model.'],
 ['Rayner and Butkiewicz · US 11,794,882 B1, 2023','Shock absorption system for an unmanned aerial vehicle','https://patents.google.com/patent/US11794882B1/en','A rocker arm and damper arrangement on aircraft landing legs.'],
 ['Ferneley · EP 3650355 A1, 2020','Hard landing indicator for an aircraft landing gear','https://patents.google.com/patent/EP3650355A1/en','A visible mark after landing gear components move together.'],
 ['SpotSee · Product overview','ShockWatch 2 QR','https://helpcenter.spotsee.io/knowledge/shockwatch-2-qr-product-overview','A battery-free impact indicator with QR reporting for shipments.'],
 ['AirData UAV · Help articles','QR codes for equipment management','https://app.airdata.com/wiki/Help/QR%2BCodes%2Bfor%2BEquipment%2BManagement','Pilots can scan an equipment label to record maintenance.'],
 ['OpenAI · December 2026','ChatGPT assistance','https://chatgpt.com/','AI assisted with drafting, CAD visualization, code, modeling and source research. The app examples use synthetic records.'],
] as const
