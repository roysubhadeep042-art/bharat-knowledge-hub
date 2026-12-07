import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/**
 * Bharat Knowledge Hub — Multi-Mode 3D Spatial Explorer
 * Modes:
 *   1. EXPLORE   — Default Knowledge Hub view (with pb-28 clearance)
 *   2. ORBIT     — Cultural & Knowledge Constellations around a glowing Chakra core
 *   3. ATLAS 3D  — Spatial India Biodiversity & Heritage topographical nodes
 *   4. BLUEPRINT — Cartographic Wireframe Inspector with constrained OrbitControls & live coordinates
 */

const COLORS = {
  voidBg: 0x05040a,
  saffron: 0xff7722,
  gold: 0xffd700,
  cyan: 0x00e5ff,
  emerald: 0x2ee6a6,
  white: 0xf4f8ff
};

const INDIA_BOUNDS = {
  latCenter: 21.85,
  lonCenter: 82.75,
  xScale: 0.95,
  zScale: 1.05
};

// Simplified high-clarity mainland + Ladakh/NE outline of India [lon, lat]
const INDIA_OUTLINE_COORDS = [
  [68.2, 23.7], [68.9, 22.4], [70.2, 20.8], [72.6, 21.6], [72.8, 19.0],
  [73.8, 15.6], [74.9, 12.8], [76.2, 9.9], [77.5, 8.1], [78.9, 9.2],
  [79.8, 10.3], [80.3, 13.1], [80.1, 15.8], [82.2, 17.0], [84.8, 19.2],
  [86.9, 20.8], [88.9, 21.7], [88.2, 24.4], [89.8, 25.8], [88.1, 27.1],
  [89.9, 26.8], [91.8, 26.8], [92.8, 27.8], [95.8, 28.4], [97.2, 27.8],
  [95.4, 26.3], [94.6, 24.6], [93.1, 23.0], [92.4, 23.8], [91.3, 23.7],
  [90.0, 25.2], [88.3, 26.5], [87.6, 26.6], [85.0, 27.5], [81.2, 28.8],
  [79.1, 30.8], [77.8, 32.5], [79.0, 34.0], [77.8, 35.6], [74.8, 36.8],
  [73.5, 34.8], [74.2, 32.8], [75.0, 31.8], [73.9, 29.8], [71.1, 27.8],
  [69.6, 26.9], [70.6, 24.7], [68.2, 23.7]
];

const ORBIT_PILLARS = [
  {
    id: 'vedas',
    title: 'Vedas & Epics',
    subtitle: '4 Vedas · 18 Puranas · Upanishads · Gita',
    color: COLORS.gold,
    radius: 5.4,
    speed: 0.24,
    tiltX: 0.24,
    tiltZ: -0.14,
    phase: 0.2,
    page: 'index',
    tab: 'vedas',
    sectionId: 'tab-vedas'
  },
  {
    id: 'history',
    title: 'Indian History',
    subtitle: '5,000+ Years · Ancient, Medieval & Modern',
    color: COLORS.saffron,
    radius: 6.9,
    speed: -0.19,
    tiltX: -0.18,
    tiltZ: 0.22,
    phase: 1.4,
    page: 'index',
    tab: 'history',
    sectionId: 'tab-history'
  },
  {
    id: 'parks',
    title: '107 National Parks & Wildlife',
    subtitle: 'Biodiversity, Reserves & India Geography',
    color: COLORS.cyan,
    radius: 8.4,
    speed: 0.16,
    tiltX: 0.14,
    tiltZ: 0.26,
    phase: 2.6,
    page: 'extended',
    sec: 'india-geo',
    filter: 'parks',
    sectionId: 'sec-india-geo'
  },
  {
    id: 'isro',
    title: 'ISRO & Space',
    subtitle: 'Chandrayaan · Mangalyaan · Aditya-L1 · Gaganyaan',
    color: COLORS.cyan,
    radius: 9.8,
    speed: -0.14,
    tiltX: -0.25,
    tiltZ: -0.18,
    phase: 3.7,
    page: 'extended',
    sec: 'science',
    filter: 'isro',
    sectionId: 'sec-science'
  },
  {
    id: 'temples',
    title: 'Sacred Sites',
    subtitle: 'Char Dham · 12 Jyotirlingas · Shakti Peethas',
    color: COLORS.gold,
    radius: 11.2,
    speed: 0.12,
    tiltX: 0.2,
    tiltZ: -0.24,
    phase: 4.8,
    page: 'index',
    tab: 'temples',
    sectionId: 'tab-temples'
  },
  {
    id: 'quiz',
    title: 'Interactive Quizzes',
    subtitle: 'Challenge Knowledge & Climb Leaderboard',
    color: COLORS.saffron,
    radius: 12.6,
    speed: -0.11,
    tiltX: -0.12,
    tiltZ: 0.16,
    phase: 5.7,
    page: 'index',
    tab: 'quiz',
    sectionId: 'tab-quiz'
  }
];

const ATLAS_NODES = [
  // WILDLIFE (National Parks & Sanctuaries)
  {
    id: 'jim_corbett', category: 'wildlife', name: 'Jim Corbett National Park',
    state: 'Uttarakhand', lat: 29.53, lon: 78.77,
    summary: 'India\'s oldest national park (est. 1936), renowned for Bengal tigers, 650+ bird species, and the Ramganga valley.',
    target: { page: 'extended', sec: 'india-geo', filter: 'parks', item: 'jim_corbett' }
  },
  {
    id: 'kaziranga', category: 'wildlife', name: 'Kaziranga National Park',
    state: 'Assam', lat: 26.58, lon: 93.17,
    summary: 'UNESCO World Heritage site sheltering two-thirds of the world\'s greater one-horned rhinoceroses along the Brahmaputra.',
    target: { page: 'extended', sec: 'india-geo', filter: 'parks', item: 'kaziranga' }
  },
  {
    id: 'sundarbans', category: 'wildlife', name: 'Sundarbans National Park',
    state: 'West Bengal', lat: 21.95, lon: 88.90,
    summary: 'World\'s largest tidal mangrove delta and UNESCO Biosphere Reserve, famed for swimming Royal Bengal Tigers.',
    target: { page: 'extended', sec: 'india-geo', filter: 'parks', item: 'sundarbans' }
  },
  {
    id: 'gir', category: 'wildlife', name: 'Gir National Park',
    state: 'Gujarat', lat: 21.12, lon: 70.82,
    summary: 'The sole natural habitat of the majestic Asiatic Lion in the wild, anchored in Saurashtra\'s dry deciduous forest.',
    target: { page: 'extended', sec: 'india-geo', filter: 'parks' }
  },
  {
    id: 'ranthambore', category: 'wildlife', name: 'Ranthambore National Park',
    state: 'Rajasthan', lat: 26.02, lon: 76.50,
    summary: 'Historic royal hunting preserve crowned by a 10th-century hill fort, famous for diurnal Bengal tiger sightings.',
    target: { page: 'extended', sec: 'india-geo', filter: 'parks' }
  },
  {
    id: 'kanha', category: 'wildlife', name: 'Kanha Tiger Reserve',
    state: 'Madhya Pradesh', lat: 22.33, lon: 80.61,
    summary: 'Satpura sal meadows that inspired Kipling\'s Jungle Book and saved the hardground Barasingha from extinction.',
    target: { page: 'extended', sec: 'india-geo', filter: 'parks' }
  },
  {
    id: 'bandipur', category: 'wildlife', name: 'Bandipur National Park',
    state: 'Karnataka', lat: 11.67, lon: 76.63,
    summary: 'Part of the Nilgiri Biosphere Reserve linking Western Ghats elephant and tiger corridors.',
    target: { page: 'extended', sec: 'india-geo', filter: 'parks' }
  },
  {
    id: 'periyar', category: 'wildlife', name: 'Periyar National Park',
    state: 'Kerala', lat: 9.46, lon: 77.24,
    summary: 'High-altitude Cardamom Hills sanctuary surrounding Periyar Lake, protecting wild elephants and lion-tailed macaques.',
    target: { page: 'extended', sec: 'india-geo', filter: 'parks' }
  },
  {
    id: 'hemis', category: 'wildlife', name: 'Hemis National Park',
    state: 'Ladakh', lat: 33.98, lon: 77.45,
    summary: 'India\'s largest high-altitude national park (4,400 km²) and premier global stronghold for the elusive Snow Leopard.',
    target: { page: 'extended', sec: 'india-geo', filter: 'parks' }
  },
  {
    id: 'keibul', category: 'wildlife', name: 'Keibul Lamjao National Park',
    state: 'Manipur', lat: 24.48, lon: 93.82,
    summary: 'The world\'s only floating national park over Loktak Lake\'s phumdis, home to the endangered Sangai brow-antlered deer.',
    target: { page: 'extended', sec: 'india-geo', filter: 'parks' }
  },
  {
    id: 'valley_flowers', category: 'wildlife', name: 'Valley of Flowers National Park',
    state: 'Uttarakhand', lat: 30.73, lon: 79.60,
    summary: 'Alpine meadow UNESCO Heritage site blooming with 500+ Himalayan flora species and snow-clad peaks.',
    target: { page: 'extended', sec: 'india-geo', filter: 'parks' }
  },
  {
    id: 'similipal', category: 'wildlife', name: 'Similipal National Park',
    state: 'Odisha', lat: 21.75, lon: 86.35,
    summary: 'Eastern Highlands biosphere famed for melanistic (pseudo-black) tigers, waterfalls, and dense sal forests.',
    target: { page: 'extended', sec: 'india-geo', filter: 'parks' }
  },

  // HERITAGE (Sacred Sites & Monuments)
  {
    id: 'badrinath', category: 'heritage', name: 'Badrinath Dham',
    state: 'Uttarakhand', lat: 30.74, lon: 79.49,
    summary: 'Himalayan Char Dham shrine at 3,133m dedicated to Lord Vishnu between the Nar and Narayan mountain peaks.',
    target: { page: 'index', tab: 'temples', openFn: 'openTemple', item: 'badrinath' }
  },
  {
    id: 'kedarnath', category: 'heritage', name: 'Kedarnath Jyotirlinga',
    state: 'Uttarakhand', lat: 30.73, lon: 79.07,
    summary: 'Highest of the 12 Jyotirlingas (3,583m) beside the Mandakini river, a pillar of the Panch Kedar pilgrimage.',
    target: { page: 'index', tab: 'temples', openFn: 'openTemple', item: 'kedarnath' }
  },
  {
    id: 'kashi', category: 'heritage', name: 'Kashi Vishwanath',
    state: 'Varanasi, UP', lat: 25.31, lon: 83.01,
    summary: 'One of the oldest continuously inhabited sacred cities on Earth, resting along the crescent ghats of the Ganga.',
    target: { page: 'index', tab: 'temples', openFn: 'openTemple', item: 'kashi' }
  },
  {
    id: 'dwarka', category: 'heritage', name: 'Dwarkadhish Temple',
    state: 'Gujarat', lat: 22.24, lon: 68.97,
    summary: 'Western Char Dham & Moksha-Puri where the Gomti meets the Arabian Sea, linked to submerged ancient Dwarka.',
    target: { page: 'index', tab: 'temples', openFn: 'openTemple', item: 'dwarka' }
  },
  {
    id: 'somnath', category: 'heritage', name: 'Somnath Jyotirlinga',
    state: 'Gujarat', lat: 20.89, lon: 70.40,
    summary: 'First of the 12 sacred Jyotirlingas standing at the Prabhas Kshetra shore, rebuilt across centuries of resilience.',
    target: { page: 'index', tab: 'temples', openFn: 'openTemple', item: 'somnath' }
  },
  {
    id: 'puri', category: 'heritage', name: 'Jagannath Puri',
    state: 'Odisha', lat: 19.80, lon: 85.82,
    summary: 'Eastern Char Dham famed for the Rath Yatra chariot festival and the Nabakalebara wooden deity tradition.',
    target: { page: 'index', tab: 'temples', openFn: 'openTemple', item: 'puri' }
  },
  {
    id: 'rameswaram', category: 'heritage', name: 'Rameswaram Dham',
    state: 'Tamil Nadu', lat: 9.29, lon: 79.32,
    summary: 'Southernmost Char Dham and Jyotirlinga featuring India\'s longest pillared temple corridor (1,220m).',
    target: { page: 'index', tab: 'temples', openFn: 'openTemple', item: 'rameswaram' }
  },
  {
    id: 'tirupati', category: 'heritage', name: 'Tirupati Balaji',
    state: 'Andhra Pradesh', lat: 13.68, lon: 79.35,
    summary: 'Tirumala hills Divya Desam temple of Sri Venkateswara, welcoming tens of thousands of pilgrims daily.',
    target: { page: 'index', tab: 'temples', openFn: 'openTemple', item: 'tirupati' }
  },
  {
    id: 'kamakhya', category: 'heritage', name: 'Kamakhya Shakti Peetha',
    state: 'Assam', lat: 26.17, lon: 91.71,
    summary: 'Foremost Shakti Peetha atop Nilachal Hill in Guwahati, celebrated center of Shakta and Tantric heritage.',
    target: { page: 'index', tab: 'temples', openFn: 'openTemple', item: 'kamakhya' }
  },
  {
    id: 'hampi', category: 'heritage', name: 'Hampi Monuments',
    state: 'Karnataka', lat: 15.34, lon: 76.46,
    summary: 'UNESCO World Heritage capital of the Vijayanagara Empire amidst boulder-strewn Tungabhadra landscapes.',
    target: { page: 'index', tab: 'history' }
  },

  // ISRO (Space Centers & Launch/Tracking Hubs)
  {
    id: 'sdsc_sriharikota', category: 'isro', name: 'Satish Dhawan Space Centre',
    state: 'Sriharikota, AP', lat: 13.72, lon: 80.23,
    summary: 'India\'s primary orbital spaceport — launchpad of PSLV, LVM3, Chandrayaan-1/2/3, Mangalyaan, and Aditya-L1.',
    target: { page: 'extended', sec: 'science', filter: 'isro', item: 'chandrayan3' }
  },
  {
    id: 'vssc_trivandrum', category: 'isro', name: 'Vikram Sarabhai Space Centre',
    state: 'Thiruvananthapuram, KL', lat: 8.53, lon: 76.87,
    summary: 'ISRO\'s lead launch vehicle engineering center near the magnetic equator, birthplace of India\'s sounding rockets.',
    target: { page: 'extended', sec: 'science', filter: 'isro', item: 'pslv' }
  },
  {
    id: 'isro_bengaluru', category: 'isro', name: 'ISRO HQ & URSC',
    state: 'Bengaluru, KA', lat: 13.03, lon: 77.57,
    summary: 'Antariksh Bhavan headquarters and U R Rao Satellite Centre where Aryabhata, AstroSat, and Chandrayaan spacecraft are built.',
    target: { page: 'extended', sec: 'science', filter: 'isro', item: 'aryabhata' }
  },
  {
    id: 'sac_ahmedabad', category: 'isro', name: 'Space Applications Centre',
    state: 'Ahmedabad, GJ', lat: 23.02, lon: 72.52,
    summary: 'Designs optical, microwave, and communication payloads for INSAT, Cartosat, and planetary imagers.',
    target: { page: 'extended', sec: 'science', filter: 'isro', item: 'insat1b' }
  },
  {
    id: 'mcf_hassan', category: 'isro', name: 'Master Control Facility',
    state: 'Hassan, KA', lat: 13.07, lon: 76.10,
    summary: 'Continuous telemetry, tracking, and orbital station-keeping hub for India\'s geostationary & navigation fleets.',
    target: { page: 'extended', sec: 'science', filter: 'isro', item: 'adityal1' }
  },
  {
    id: 'iprc_mahendragiri', category: 'isro', name: 'ISRO Propulsion Complex',
    state: 'Mahendragiri, TN', lat: 8.38, lon: 77.56,
    summary: 'Cryogenic and liquid propulsion testing complex powering the LVM3 rocket and human-rated Gaganyaan engines.',
    target: { page: 'extended', sec: 'science', filter: 'isro', item: 'gaganyaan' }
  }
];

function getCurrentPageKind() {
  const path = window.location.pathname.toLowerCase();
  return path.includes('extended') ? 'extended' : 'index';
}

function latLonToXZ(lat, lon) {
  return {
    x: (lon - INDIA_BOUNDS.lonCenter) * INDIA_BOUNDS.xScale,
    z: -(lat - INDIA_BOUNDS.latCenter) * INDIA_BOUNDS.zScale
  };
}

function xzToLatLon(x, z) {
  return {
    lon: x / INDIA_BOUNDS.xScale + INDIA_BOUNDS.lonCenter,
    lat: -z / INDIA_BOUNDS.zScale + INDIA_BOUNDS.latCenter
  };
}

function pointInPolygon(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect = ((yi > lat) !== (yj > lat)) &&
      (lon < ((xj - xi) * (lat - yi)) / ((yj - yi) || 1e-9) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function getIndiaElevation(lat, lon) {
  const inside = pointInPolygon(lon, lat, INDIA_OUTLINE_COORDS);
  if (!inside) return -0.25;

  let h = 0.28;
  // Himalayan & Karakoram northern arc
  if (lat > 27.5) {
    const hima = Math.max(0, (lat - 27.5) / 8.5);
    h += 1.65 * Math.pow(hima, 1.25);
  }
  // Western Ghats ridge
  if (lat >= 8.5 && lat <= 20.5 && lon >= 73.0 && lon <= 77.2) {
    const wg = Math.exp(-Math.pow((lon - (73.7 + (20.5 - lat) * 0.25)) / 1.1, 2));
    h += 0.68 * wg;
  }
  // Deccan Plateau
  if (lat >= 11.5 && lat <= 22.0 && lon >= 75.0 && lon <= 82.0) {
    h += 0.26;
  }
  // Northeast Hills
  if (lat >= 23.0 && lon >= 91.0) {
    h += 0.65 * Math.sin((lon - 90) * 0.8) * 0.5 + 0.35;
  }
  // Subtle micro-relief waves
  h += 0.09 * Math.sin(lat * 0.9) * Math.cos(lon * 0.9);
  return h;
}

function createGlowTexture(innerHex, outerHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, innerHex);
  grad.addColorStop(0.35, outerHex);
  grad.addColorStop(1, 'rgba(5,4,10,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createLabelSprite(text, accentHex = '#00E5FF') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 112;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.font = '700 28px "Segoe UI", system-ui, sans-serif';
  const metrics = ctx.measureText(text);
  const boxW = Math.min(480, Math.max(180, metrics.width + 48));
  const boxX = (canvas.width - boxW) / 2;
  const boxY = 20;
  const boxH = 66;
  const r = 33;

  ctx.beginPath();
  ctx.moveTo(boxX + r, boxY);
  ctx.lineTo(boxX + boxW - r, boxY);
  ctx.quadraticCurveTo(boxX + boxW, boxY, boxX + boxW, boxY + r);
  ctx.quadraticCurveTo(boxX + boxW, boxY + boxH, boxX + boxW - r, boxY + boxH);
  ctx.lineTo(boxX + r, boxY + boxH);
  ctx.quadraticCurveTo(boxX, boxY + boxH, boxX, boxY + r);
  ctx.quadraticCurveTo(boxX, boxY, boxX + r, boxY);
  ctx.closePath();

  ctx.fillStyle = 'rgba(8, 7, 18, 0.84)';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = accentHex;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, boxY + boxH / 2 + 1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(4.1, 0.9, 1);
  return sprite;
}

class SpatialExplorer {
  constructor() {
    this.mode = 'explore';
    this.atlasFilter = 'all';
    this.initialized3D = false;
    this.webglSupported = true;
    this.animId = null;
    this.clock = new THREE.Clock();
    this.pointer = new THREE.Vector2(-99, -99);
    this.pointerClient = { x: 0, y: 0 };
    this.isPointerDown = false;
    this.downPos = { x: 0, y: 0 };
    this.hoveredHit = null;
    this.selectedAtlasNode = null;

    this.raycaster = new THREE.Raycaster();
    this.orbitHitMeshes = [];
    this.atlasHitMeshes = [];
    this.atlasNodeEntries = [];
    this.orbitEntries = [];

    this.injectDOM();
    this.bindUIEvents();
    this.handleIncomingQueryParams();
  }

  injectDOM() {
    const pageKind = getCurrentPageKind();

    // 1. Bottom Floating HUD Pill (ViewModeSwitcher)
    const switcher = document.createElement('div');
    switcher.id = 'viewModeSwitcher';
    switcher.setAttribute('role', 'tablist');
    switcher.setAttribute('aria-label', 'View Mode Switcher');
    switcher.innerHTML = `
      <button type="button" class="bkh-mode-btn active" data-mode="explore" role="tab" aria-selected="true">
        <span class="bkh-mode-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></span>
        <span>EXPLORE</span>
      </button>
      <button type="button" class="bkh-mode-btn" data-mode="orbit" role="tab" aria-selected="false">
        <span class="bkh-mode-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(25 12 12)"/></svg></span>
        <span>ORBIT</span>
      </button>
      <button type="button" class="bkh-mode-btn" data-mode="atlas" role="tab" aria-selected="false">
        <span class="bkh-mode-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></span>
        <span>ATLAS 3D</span>
      </button>
      <button type="button" class="bkh-mode-btn" data-mode="blueprint" role="tab" aria-selected="false">
        <span class="bkh-mode-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><line x1="12" y1="22" x2="12" y2="15.5"/><polyline points="22 8.5 12 15.5 2 8.5"/></svg></span>
        <span>BLUEPRINT</span>
      </button>
    `;
    document.body.appendChild(switcher);

    // 2. Full-Screen 3D Overlay Layer
    const overlay = document.createElement('div');
    overlay.id = 'bkhSpatialOverlay';
    overlay.dataset.mode = 'explore';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <canvas id="bkhSpatialCanvas"></canvas>
      <div class="bkh-blueprint-grid-overlay"></div>

      <div class="bkh-hud-top">
        <div class="bkh-hud-brand">
          <div class="bkh-hud-eyebrow">
            <span class="bkh-hud-dot"></span>
            <span id="bkhHudEyebrow">BHARAT SPATIAL EXPLORER</span>
          </div>
          <div class="bkh-hud-title" id="bkhHudTitle">Cultural &amp; Knowledge Constellations</div>
          <div class="bkh-hud-sub" id="bkhHudSub">Click any orbiting pillar to jump directly to its section.</div>
          <div class="bkh-edition-links">
            <a class="bkh-edition-link ${pageKind === 'index' ? 'is-current' : ''}" href="index.html">🪔 Heritage &amp; Scriptures Hub</a>
            <a class="bkh-edition-link ${pageKind === 'extended' ? 'is-current' : ''}" href="extended.html">🗺️ Extended Atlas &amp; ISRO</a>
          </div>
        </div>

        <div class="bkh-hud-controls">
          <div class="bkh-hud-row">
            <div class="bkh-filter-group" id="bkhAtlasFilters" role="group" aria-label="Atlas Category Filters">
              <button type="button" class="bkh-filter-chip active" data-cat="all">All (28)</button>
              <button type="button" class="bkh-filter-chip" data-cat="wildlife">🌿 Wildlife (12)</button>
              <button type="button" class="bkh-filter-chip" data-cat="heritage">🛕 Heritage (10)</button>
              <button type="button" class="bkh-filter-chip" data-cat="isro">🚀 ISRO (6)</button>
            </div>
            <div class="bkh-zoom-bar" aria-label="Camera Zoom Controls">
              <button type="button" class="bkh-zoom-btn" id="bkhZoomIn" title="Zoom In">+</button>
              <button type="button" class="bkh-zoom-btn" id="bkhZoomOut" title="Zoom Out">−</button>
              <button type="button" class="bkh-zoom-btn" id="bkhZoomReset" title="Reset Camera">Reset</button>
            </div>
          </div>

          <div class="bkh-telemetry-box" id="bkhTelemetryBox">
            <div class="bkh-telemetry-title">CARTOGRAPHIC TELEMETRY // LIVE</div>
            <div class="bkh-telemetry-grid">
              <div class="bkh-telemetry-item"><span>LAT:</span> <strong id="bkhTelLat">21.85° N</strong></div>
              <div class="bkh-telemetry-item"><span>LON:</span> <strong id="bkhTelLon">82.75° E</strong></div>
              <div class="bkh-telemetry-item"><span>ELEV:</span> <strong id="bkhTelElev">340 m</strong></div>
              <div class="bkh-telemetry-item"><span>AZM:</span> <strong id="bkhTelAzm">000°</strong></div>
              <div class="bkh-telemetry-item"><span>ZOOM:</span> <strong id="bkhTelZoom">1.00×</strong></div>
              <div class="bkh-telemetry-item"><span>GRID:</span> <strong>5° WGS84</strong></div>
            </div>
          </div>
        </div>
      </div>

      <div class="bkh-node-card" id="bkhNodeCard">
        <button type="button" class="bkh-node-card-close" id="bkhNodeCardClose" aria-label="Close inspector">✕</button>
        <span class="bkh-node-cat" id="bkhCardCat" data-cat="wildlife">Wildlife</span>
        <div class="bkh-node-title" id="bkhCardTitle">Jim Corbett National Park</div>
        <div class="bkh-node-meta" id="bkhCardMeta">Uttarakhand · 29.53° N, 78.77° E</div>
        <div class="bkh-node-desc" id="bkhCardDesc"></div>
        <button type="button" class="bkh-node-cta" id="bkhCardCta">Open in Knowledge Hub →</button>
      </div>

      <div id="bkhNodeTooltip">
        <span class="bkh-tt-title"></span>
        <span class="bkh-tt-sub"></span>
      </div>
    `;
    document.body.appendChild(overlay);

    this.els = {
      switcher,
      overlay,
      canvas: document.getElementById('bkhSpatialCanvas'),
      eyebrow: document.getElementById('bkhHudEyebrow'),
      title: document.getElementById('bkhHudTitle'),
      sub: document.getElementById('bkhHudSub'),
      filters: document.getElementById('bkhAtlasFilters'),
      nodeCard: document.getElementById('bkhNodeCard'),
      cardCat: document.getElementById('bkhCardCat'),
      cardTitle: document.getElementById('bkhCardTitle'),
      cardMeta: document.getElementById('bkhCardMeta'),
      cardDesc: document.getElementById('bkhCardDesc'),
      cardCta: document.getElementById('bkhCardCta'),
      cardClose: document.getElementById('bkhNodeCardClose'),
      tooltip: document.getElementById('bkhNodeTooltip'),
      telLat: document.getElementById('bkhTelLat'),
      telLon: document.getElementById('bkhTelLon'),
      telElev: document.getElementById('bkhTelElev'),
      telAzm: document.getElementById('bkhTelAzm'),
      telZoom: document.getElementById('bkhTelZoom')
    };
  }

  bindUIEvents() {
    // Mode switcher pill
    this.els.switcher.querySelectorAll('.bkh-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.setMode(btn.dataset.mode);
      });
    });

    // Atlas category filter chips
    this.els.filters.querySelectorAll('.bkh-filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        this.setAtlasFilter(chip.dataset.cat);
      });
    });

    // Camera zoom controls
    document.getElementById('bkhZoomIn').addEventListener('click', () => this.zoomCamera(0.78));
    document.getElementById('bkhZoomOut').addEventListener('click', () => this.zoomCamera(1.26));
    document.getElementById('bkhZoomReset').addEventListener('click', () => this.resetCameraForMode());

    // Node detail card close & CTA
    this.els.cardClose.addEventListener('click', () => this.hideNodeCard());
    this.els.cardCta.addEventListener('click', () => {
      if (this.selectedAtlasNode) {
        this.navigateToTarget(this.selectedAtlasNode.target);
      }
    });

    // Escape closes 3D overlay or card
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.mode !== 'explore') {
        if (this.els.nodeCard.classList.contains('is-visible')) {
          this.hideNodeCard();
        } else {
          this.setMode('explore');
        }
      }
    });

    // Canvas pointer tracking & picking
    const c = this.els.canvas;
    c.addEventListener('pointerdown', (e) => {
      this.isPointerDown = true;
      this.downPos = { x: e.clientX, y: e.clientY };
    });
    c.addEventListener('pointermove', (e) => {
      const rect = c.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.pointerClient = { x: e.clientX, y: e.clientY };
      if (this.mode !== 'explore' && this.initialized3D) {
        this.updateHoverAndTelemetry();
      }
    });
    c.addEventListener('pointerup', (e) => {
      if (!this.isPointerDown) return;
      this.isPointerDown = false;
      const dx = e.clientX - this.downPos.x;
      const dy = e.clientY - this.downPos.y;
      if (Math.hypot(dx, dy) < 6 && this.mode !== 'explore' && this.initialized3D) {
        this.handleCanvasClick();
      }
    });
    c.addEventListener('pointerleave', () => {
      this.els.tooltip.style.display = 'none';
      this.hoveredHit = null;
    });

    window.addEventListener('resize', () => {
      if (!this.initialized3D) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });
  }

  initThree() {
    if (this.initialized3D) return;
    try {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(COLORS.voidBg);
      this.scene.fog = new THREE.FogExp2(COLORS.voidBg, 0.011);

      this.camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 220);
      this.camera.position.set(0, 12, 24);

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.els.canvas,
        antialias: true,
        powerPreference: 'high-performance'
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setSize(w, h);

      this.controls = new OrbitControls(this.camera, this.els.canvas);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.06;
      this.controls.rotateSpeed = 0.72;
      this.controls.zoomSpeed = 0.9;

      // Lighting
      const ambient = new THREE.AmbientLight(0xffffff, 0.75);
      this.scene.add(ambient);

      const sunLight = new THREE.DirectionalLight(0xffb366, 1.5);
      sunLight.position.set(16, 28, 18);
      this.scene.add(sunLight);

      const rimLight = new THREE.DirectionalLight(COLORS.cyan, 1.15);
      rimLight.position.set(-18, 12, -16);
      this.scene.add(rimLight);

      this.buildStarfield();
      this.buildOrbitScene();
      this.buildAtlasAndBlueprintScene();

      this.initialized3D = true;
    } catch (err) {
      this.webglSupported = false;
      this.els.sub.textContent = 'WebGL 3D is unavailable in this browser context.';
    }
  }

  buildStarfield() {
    const count = 900;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color(COLORS.saffron),
      new THREE.Color(COLORS.cyan),
      new THREE.Color(COLORS.gold),
      new THREE.Color(0xdbeafe)
    ];
    for (let i = 0; i < count; i++) {
      const r = 34 + Math.random() * 65;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.28,
      vertexColors: true,
      transparent: true,
      opacity: 0.78
    });
    this.starfield = new THREE.Points(geo, mat);
    this.scene.add(this.starfield);
  }

  buildOrbitScene() {
    this.orbitGroup = new THREE.Group();
    this.scene.add(this.orbitGroup);

    // Central Glowing Chakra Core
    this.chakraCore = new THREE.Group();
    this.orbitGroup.add(this.chakraCore);

    const coreSphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 32, 32),
      new THREE.MeshBasicMaterial({ color: COLORS.saffron })
    );
    this.chakraCore.add(coreSphere);

    const coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.65, 1),
      new THREE.MeshBasicMaterial({
        color: COLORS.cyan,
        wireframe: true,
        transparent: true,
        opacity: 0.72
      })
    );
    this.chakraCore.add(coreWire);

    const haloSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createGlowTexture('rgba(255,175,70,0.95)', 'rgba(255,119,34,0.35)'),
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false
      })
    );
    haloSprite.scale.set(7.5, 7.5, 1);
    this.chakraCore.add(haloSprite);

    // 24-spoke Dharmachakra Ring
    this.chakraWheel = new THREE.Group();
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.06, 16, 96),
      new THREE.MeshBasicMaterial({ color: COLORS.gold })
    );
    this.chakraWheel.add(outerRing);

    const cyanRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.9, 0.03, 12, 96),
      new THREE.MeshBasicMaterial({ color: COLORS.cyan, transparent: true, opacity: 0.75 })
    );
    this.chakraWheel.add(cyanRing);

    const spokeGeo = new THREE.CylinderGeometry(0.022, 0.022, 2.55, 6);
    const spokeMat = new THREE.MeshBasicMaterial({ color: COLORS.saffron, transparent: true, opacity: 0.85 });
    for (let i = 0; i < 24; i++) {
      const spoke = new THREE.Mesh(spokeGeo, spokeMat);
      const angle = (i / 24) * Math.PI * 2;
      spoke.position.set(Math.cos(angle) * 1.28, Math.sin(angle) * 1.28, 0);
      spoke.rotation.z = angle - Math.PI / 2;
      this.chakraWheel.add(spoke);
    }
    this.chakraCore.add(this.chakraWheel);

    // 6 Orbiting Knowledge Pillar Nodes
    ORBIT_PILLARS.forEach((pillar) => {
      const orbitPlane = new THREE.Group();
      orbitPlane.rotation.x = pillar.tiltX;
      orbitPlane.rotation.z = pillar.tiltZ;
      this.orbitGroup.add(orbitPlane);

      // Orbit ring track
      const trackPts = [];
      for (let i = 0; i <= 128; i++) {
        const a = (i / 128) * Math.PI * 2;
        trackPts.push(new THREE.Vector3(Math.cos(a) * pillar.radius, 0, Math.sin(a) * pillar.radius));
      }
      const trackGeo = new THREE.BufferGeometry().setFromPoints(trackPts);
      const trackLine = new THREE.Line(
        trackGeo,
        new THREE.LineBasicMaterial({
          color: pillar.color,
          transparent: true,
          opacity: 0.28
        })
      );
      orbitPlane.add(trackLine);

      // Node Pivot
      const nodeGroup = new THREE.Group();
      orbitPlane.add(nodeGroup);

      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.56, 0),
        new THREE.MeshStandardMaterial({
          color: pillar.color,
          emissive: pillar.color,
          emissiveIntensity: 0.65,
          roughness: 0.2,
          metalness: 0.5
        })
      );
      gem.userData = { kind: 'orbit', pillar };
      nodeGroup.add(gem);
      this.orbitHitMeshes.push(gem);

      const nodeHalo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: createGlowTexture('rgba(255,255,255,0.85)', pillar.color === COLORS.cyan ? 'rgba(0,229,255,0.38)' : 'rgba(255,119,34,0.38)'),
          blending: THREE.AdditiveBlending,
          transparent: true,
          depthWrite: false
        })
      );
      nodeHalo.scale.set(2.4, 2.4, 1);
      nodeGroup.add(nodeHalo);

      const nodeRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.84, 0.025, 10, 48),
        new THREE.MeshBasicMaterial({ color: COLORS.cyan, transparent: true, opacity: 0.65 })
      );
      nodeRing.rotation.x = Math.PI / 2;
      nodeGroup.add(nodeRing);

      const hexStr = '#' + pillar.color.toString(16).padStart(6, '0');
      const label = createLabelSprite(pillar.title, hexStr);
      label.position.set(0, 1.22, 0);
      nodeGroup.add(label);

      this.orbitEntries.push({
        pillar,
        nodeGroup,
        gem,
        nodeRing,
        angle: pillar.phase
      });
    });
  }

  buildAtlasAndBlueprintScene() {
    this.atlasGroup = new THREE.Group();
    this.atlasGroup.visible = false;
    this.scene.add(this.atlasGroup);

    // Topographical Terrain Mesh (covering lat 5..39, lon 66..99)
    const width = 32;
    const depth = 34;
    const segX = 76;
    const segZ = 82;
    const terrainGeo = new THREE.PlaneGeometry(width, depth, segX, segZ);
    terrainGeo.rotateX(-Math.PI / 2);

    const posAttr = terrainGeo.attributes.position;
    const colors = new Float32Array(posAttr.count * 3);
    const cOcean = new THREE.Color(0x070b14);
    const cPlain = new THREE.Color(0x132238);
    const cPlateau = new THREE.Color(0x283548);
    const cPeak = new THREE.Color(0xd97724);

    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vz = posAttr.getZ(i);
      const { lat, lon } = xzToLatLon(vx, vz);
      const elev = getIndiaElevation(lat, lon);
      posAttr.setY(i, elev);

      const c = new THREE.Color();
      if (elev < 0) {
        c.copy(cOcean);
      } else if (elev < 0.45) {
        c.copy(cPlain).lerp(cPlateau, elev / 0.45);
      } else {
        c.copy(cPlateau).lerp(cPeak, Math.min(1, (elev - 0.45) / 1.45));
      }
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();

    this.terrainSolidMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.78,
      metalness: 0.16,
      flatShading: true
    });
    this.terrainSolidMesh = new THREE.Mesh(terrainGeo, this.terrainSolidMat);
    this.atlasGroup.add(this.terrainSolidMesh);

    // Schematic Wireframe Overlay on the exact same terrain
    this.terrainWireMat = new THREE.MeshBasicMaterial({
      color: COLORS.cyan,
      wireframe: true,
      transparent: true,
      opacity: 0.14
    });
    this.terrainWireMesh = new THREE.Mesh(terrainGeo, this.terrainWireMat);
    this.terrainWireMesh.position.y = 0.015;
    this.atlasGroup.add(this.terrainWireMesh);

    // India Coastline / Border Contour Line
    const borderPts = INDIA_OUTLINE_COORDS.map(([lon, lat]) => {
      const { x, z } = latLonToXZ(lat, lon);
      const y = Math.max(0.12, getIndiaElevation(lat, lon) + 0.08);
      return new THREE.Vector3(x, y, z);
    });
    const borderGeo = new THREE.BufferGeometry().setFromPoints(borderPts);
    this.indiaBorderMat = new THREE.LineBasicMaterial({
      color: COLORS.cyan,
      transparent: true,
      opacity: 0.92
    });
    this.indiaBorderLine = new THREE.Line(borderGeo, this.indiaBorderMat);
    this.atlasGroup.add(this.indiaBorderLine);

    // 5-degree Lat/Lon Schematic Graticule for Blueprint Mode
    this.blueprintGraticule = new THREE.Group();
    const gratMat = new THREE.LineBasicMaterial({
      color: COLORS.saffron,
      transparent: true,
      opacity: 0.34
    });
    for (let lat = 5; lat <= 35; lat += 5) {
      const { z } = latLonToXZ(lat, INDIA_BOUNDS.lonCenter);
      const g = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-16, 0.04, z),
        new THREE.Vector3(16, 0.04, z)
      ]);
      this.blueprintGraticule.add(new THREE.Line(g, gratMat));
    }
    for (let lon = 68; lon <= 98; lon += 5) {
      const { x } = latLonToXZ(INDIA_BOUNDS.latCenter, lon);
      const g = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, 0.04, -17),
        new THREE.Vector3(x, 0.04, 17)
      ]);
      this.blueprintGraticule.add(new THREE.Line(g, gratMat));
    }
    // Outer Blueprint Telemetry Rings
    const outerBPRing = new THREE.Mesh(
      new THREE.RingGeometry(17.8, 17.92, 96),
      new THREE.MeshBasicMaterial({ color: COLORS.cyan, side: THREE.DoubleSide, transparent: true, opacity: 0.55 })
    );
    outerBPRing.rotation.x = -Math.PI / 2;
    outerBPRing.position.y = 0.05;
    this.blueprintGraticule.add(outerBPRing);

    const innerBPRing = new THREE.Mesh(
      new THREE.RingGeometry(18.6, 18.68, 96),
      new THREE.MeshBasicMaterial({ color: COLORS.saffron, side: THREE.DoubleSide, transparent: true, opacity: 0.45 })
    );
    innerBPRing.rotation.x = -Math.PI / 2;
    innerBPRing.position.y = 0.05;
    this.blueprintGraticule.add(innerBPRing);

    this.blueprintGraticule.visible = false;
    this.atlasGroup.add(this.blueprintGraticule);

    // Spatial Node Beacons (Wildlife, Heritage, ISRO)
    const catColors = {
      wildlife: COLORS.cyan,
      heritage: COLORS.saffron,
      isro: COLORS.gold
    };

    ATLAS_NODES.forEach((node) => {
      const { x, z } = latLonToXZ(node.lat, node.lon);
      const groundY = Math.max(0.18, getIndiaElevation(node.lat, node.lon));
      const color = catColors[node.category] || COLORS.cyan;

      const nodeGroup = new THREE.Group();
      nodeGroup.position.set(x, groundY, z);
      this.atlasGroup.add(nodeGroup);

      // Vertical beacon stem
      const stemH = 1.05;
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, stemH, 6),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.72 })
      );
      stem.position.y = stemH / 2;
      nodeGroup.add(stem);

      // Base pulse ring
      const baseRing = new THREE.Mesh(
        new THREE.RingGeometry(0.16, 0.24, 24),
        new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
      );
      baseRing.rotation.x = -Math.PI / 2;
      baseRing.position.y = 0.04;
      nodeGroup.add(baseRing);

      // Solid & Wireframe Beacon Head
      const headMat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.7,
        roughness: 0.25,
        metalness: 0.4,
        wireframe: false
      });
      const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), headMat);
      head.position.y = stemH + 0.24;
      head.userData = { kind: 'atlas', node };
      nodeGroup.add(head);

      // Invisible larger hit target for smooth clicking
      const hitTarget = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 8, 8),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitTarget.position.y = stemH + 0.24;
      hitTarget.userData = { kind: 'atlas', node };
      nodeGroup.add(hitTarget);
      this.atlasHitMeshes.push(hitTarget);

      this.atlasNodeEntries.push({
        node,
        group: nodeGroup,
        head,
        headMat,
        baseRing,
        hitTarget,
        baseColor: color
      });
    });
  }

  setMode(newMode) {
    if (!['explore', 'orbit', 'atlas', 'blueprint'].includes(newMode)) return;
    this.mode = newMode;

    // Update bottom floating HUD pill
    this.els.switcher.querySelectorAll('.bkh-mode-btn').forEach(btn => {
      const isActive = btn.dataset.mode === newMode;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    this.els.overlay.dataset.mode = newMode;
    this.hideNodeCard();
    this.els.tooltip.style.display = 'none';

    if (newMode === 'explore') {
      this.els.overlay.classList.remove('is-open');
      this.els.overlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('bkh-3d-active');
      if (this.animId) {
        cancelAnimationFrame(this.animId);
        this.animId = null;
      }
      return;
    }

    // Entering a 3D mode
    if (!this.initialized3D) {
      this.initThree();
    }

    document.body.classList.add('bkh-3d-active');
    this.els.overlay.classList.add('is-open');
    this.els.overlay.setAttribute('aria-hidden', 'false');

    if (this.webglSupported) {
      this.configureSceneForMode(newMode);
      if (!this.animId) {
        this.clock.start();
        this.animate();
      }
    }
  }

  configureSceneForMode(mode) {
    if (mode === 'orbit') {
      this.els.eyebrow.textContent = 'ORBIT // CULTURAL CONSTELLATIONS';
      this.els.title.textContent = 'Core Knowledge Pillars & Chakra Core';
      this.els.sub.textContent = 'Drag to orbit · Click any glowing pillar to jump straight into its Knowledge Hub section.';

      this.orbitGroup.visible = true;
      this.atlasGroup.visible = false;

      this.controls.minPolarAngle = 0.25;
      this.controls.maxPolarAngle = Math.PI - 0.25;
      this.controls.minDistance = 8;
      this.controls.maxDistance = 38;
      this.controls.autoRotate = true;
      this.controls.autoRotateSpeed = 0.35;
      this.resetCameraForMode();
    } else if (mode === 'atlas') {
      this.els.eyebrow.textContent = 'ATLAS 3D // SPATIAL INDIA TOPOGRAPHY';
      this.els.title.textContent = '107 National Parks, Heritage & ISRO Nodes';
      this.els.sub.textContent = 'Filter by category, zoom into regions, and click any spatial beacon to inspect.';

      this.orbitGroup.visible = false;
      this.atlasGroup.visible = true;

      this.terrainSolidMesh.visible = true;
      this.terrainWireMat.color.setHex(COLORS.cyan);
      this.terrainWireMat.opacity = 0.14;
      this.indiaBorderMat.color.setHex(COLORS.cyan);
      this.blueprintGraticule.visible = false;

      this.atlasNodeEntries.forEach(entry => {
        entry.headMat.wireframe = false;
        entry.headMat.color.setHex(entry.baseColor);
        entry.headMat.emissive.setHex(entry.baseColor);
        entry.headMat.emissiveIntensity = 0.72;
      });

      this.controls.minPolarAngle = 0.18;
      this.controls.maxPolarAngle = Math.PI / 2 - 0.08;
      this.controls.minDistance = 9;
      this.controls.maxDistance = 42;
      this.controls.autoRotate = false;
      this.applyAtlasFilterVisibility();
      this.resetCameraForMode();
    } else if (mode === 'blueprint') {
      this.els.eyebrow.textContent = 'BLUEPRINT // CARTOGRAPHIC WIREFRAME INSPECTOR';
      this.els.title.textContent = 'Schematic Terrain & Live Geodetic Coordinates';
      this.els.sub.textContent = 'Constrained orbital inspection · Move pointer across India to read live Lat/Lon/Elevation.';

      this.orbitGroup.visible = false;
      this.atlasGroup.visible = true;

      this.terrainSolidMesh.visible = false;
      this.terrainWireMat.color.setHex(COLORS.cyan);
      this.terrainWireMat.opacity = 0.48;
      this.indiaBorderMat.color.setHex(COLORS.gold);
      this.blueprintGraticule.visible = true;

      this.atlasNodeEntries.forEach(entry => {
        entry.headMat.wireframe = true;
        const bpColor = entry.node.category === 'wildlife' ? COLORS.cyan : COLORS.gold;
        entry.headMat.color.setHex(bpColor);
        entry.headMat.emissive.setHex(bpColor);
        entry.headMat.emissiveIntensity = 0.95;
      });

      // Constrained OrbitControls for Blueprint Inspector
      this.controls.minPolarAngle = 0.24;
      this.controls.maxPolarAngle = Math.PI / 2 - 0.12;
      this.controls.minDistance = 11;
      this.controls.maxDistance = 38;
      this.controls.autoRotate = false;
      this.applyAtlasFilterVisibility();
      this.resetCameraForMode();
    }
  }

  resetCameraForMode() {
    if (!this.initialized3D) return;
    if (this.mode === 'orbit') {
      this.camera.position.set(0, 9.5, 22.5);
      this.controls.target.set(0, 0, 0);
    } else if (this.mode === 'atlas') {
      this.camera.position.set(0, 21, 21.5);
      this.controls.target.set(0, 0.4, 0.5);
    } else if (this.mode === 'blueprint') {
      this.camera.position.set(11, 18.5, 19);
      this.controls.target.set(0, 0.2, 0.5);
    }
    this.controls.update();
    this.updateTelemetryReadout(null);
  }

  zoomCamera(factor) {
    if (!this.initialized3D) return;
    const offset = this.camera.position.clone().sub(this.controls.target);
    const currentDist = offset.length();
    const targetDist = THREE.MathUtils.clamp(
      currentDist * factor,
      this.controls.minDistance,
      this.controls.maxDistance
    );
    offset.setLength(targetDist);
    this.camera.position.copy(this.controls.target).add(offset);
    this.controls.update();
    this.updateTelemetryReadout(null);
  }

  setAtlasFilter(cat) {
    this.atlasFilter = cat;
    this.els.filters.querySelectorAll('.bkh-filter-chip').forEach(chip => {
      chip.classList.toggle('active', chip.dataset.cat === cat);
    });
    this.applyAtlasFilterVisibility();
    if (this.selectedAtlasNode && cat !== 'all' && this.selectedAtlasNode.category !== cat) {
      this.hideNodeCard();
    }
  }

  applyAtlasFilterVisibility() {
    this.atlasNodeEntries.forEach(entry => {
      const visible = this.mode === 'blueprint' || this.atlasFilter === 'all' || entry.node.category === this.atlasFilter;
      entry.group.visible = visible;
    });
  }

  updateHoverAndTelemetry() {
    this.raycaster.setFromCamera(this.pointer, this.camera);

    // Update live coordinates in Blueprint mode
    if (this.mode === 'blueprint') {
      const terrainHits = this.raycaster.intersectObject(this.terrainWireMesh, false);
      if (terrainHits.length > 0) {
        const pt = terrainHits[0].point;
        this.updateTelemetryReadout(pt);
      } else {
        this.updateTelemetryReadout(null);
      }
    }

    const targets = this.mode === 'orbit'
      ? this.orbitHitMeshes
      : this.atlasHitMeshes.filter(m => m.parent.visible);

    const hits = this.raycaster.intersectObjects(targets, false);
    if (hits.length > 0) {
      this.hoveredHit = hits[0].object.userData;
      this.els.canvas.style.cursor = 'pointer';
      const ttTitle = this.els.tooltip.querySelector('.bkh-tt-title');
      const ttSub = this.els.tooltip.querySelector('.bkh-tt-sub');

      if (this.hoveredHit.kind === 'orbit') {
        ttTitle.textContent = this.hoveredHit.pillar.title;
        ttSub.textContent = 'Click to open in EXPLORE →';
      } else {
        const n = this.hoveredHit.node;
        ttTitle.textContent = n.name;
        ttSub.textContent = `${n.state} · ${n.lat.toFixed(2)}°N, ${n.lon.toFixed(2)}°E`;
      }

      this.els.tooltip.style.left = `${this.pointerClient.x}px`;
      this.els.tooltip.style.top = `${this.pointerClient.y}px`;
      this.els.tooltip.style.display = 'block';
    } else {
      this.hoveredHit = null;
      this.els.canvas.style.cursor = 'grab';
      this.els.tooltip.style.display = 'none';
    }
  }

  updateTelemetryReadout(hitPoint) {
    if (!this.initialized3D) return;
    if (hitPoint) {
      const { lat, lon } = xzToLatLon(hitPoint.x, hitPoint.z);
      const elevMeters = Math.max(0, Math.round(hitPoint.y * 2400));
      this.els.telLat.textContent = `${lat.toFixed(2)}° N`;
      this.els.telLon.textContent = `${lon.toFixed(2)}° E`;
      this.els.telElev.textContent = `${elevMeters} m`;
    }
    const azmDeg = Math.round(((this.controls.getAzimuthalAngle() * 180) / Math.PI + 360) % 360);
    const dist = this.camera.position.distanceTo(this.controls.target);
    const zoomFactor = (24 / Math.max(1, dist)).toFixed(2);
    this.els.telAzm.textContent = `${String(azmDeg).padStart(3, '0')}°`;
    this.els.telZoom.textContent = `${zoomFactor}×`;
  }

  handleCanvasClick() {
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const targets = this.mode === 'orbit'
      ? this.orbitHitMeshes
      : this.atlasHitMeshes.filter(m => m.parent.visible);
    const hits = this.raycaster.intersectObjects(targets, false);
    if (!hits.length) return;

    const data = hits[0].object.userData;
    if (data.kind === 'orbit') {
      this.navigateToTarget(data.pillar);
    } else if (data.kind === 'atlas') {
      this.showNodeCard(data.node);
    }
  }

  showNodeCard(node) {
    this.selectedAtlasNode = node;
    const catLabels = {
      wildlife: '🌿 Wildlife & National Park',
      heritage: '🛕 Sacred & Heritage Site',
      isro: '🚀 ISRO Space Facility'
    };
    this.els.cardCat.dataset.cat = node.category;
    this.els.cardCat.textContent = catLabels[node.category] || node.category;
    this.els.cardTitle.textContent = node.name;
    this.els.cardMeta.textContent = `${node.state} · ${node.lat.toFixed(2)}° N, ${node.lon.toFixed(2)}° E`;
    this.els.cardDesc.textContent = node.summary;
    this.els.nodeCard.classList.add('is-visible');

    // Focus camera gently toward the selected node
    const { x, z } = latLonToXZ(node.lat, node.lon);
    this.controls.target.set(x * 0.55, 0.5, z * 0.55);
    this.controls.update();
  }

  hideNodeCard() {
    this.selectedAtlasNode = null;
    this.els.nodeCard.classList.remove('is-visible');
  }

  navigateToTarget(target) {
    const currentPage = getCurrentPageKind();
    if (target.page === currentPage) {
      this.setMode('explore');
      this.activateSamePageTarget(target);
      return;
    }

    // Cross-page navigation with query params
    const params = new URLSearchParams();
    if (target.tab) params.set('tab', target.tab);
    if (target.sec) params.set('sec', target.sec);
    if (target.filter) params.set('filter', target.filter);
    if (target.item) params.set('item', target.item);
    const dest = target.page === 'extended' ? 'extended.html' : 'index.html';
    window.location.href = `${dest}?${params.toString()}`;
  }

  activateSamePageTarget(target) {
    if (target.page === 'index' && typeof window.showTab === 'function') {
      window.showTab(target.tab);
      const secEl = document.getElementById(`tab-${target.tab}`);
      if (secEl) {
        setTimeout(() => {
          secEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
      if (target.item && target.tab === 'temples' && typeof window.openTemple === 'function') {
        setTimeout(() => window.openTemple(target.item), 220);
      }
    } else if (target.page === 'extended' && typeof window.showSection === 'function') {
      window.showSection(target.sec);
      if (target.sec === 'india-geo' && target.filter && typeof window.filterGeo === 'function') {
        const btn = document.querySelector(`#geo-filter button[onclick*="'${target.filter}'"]`);
        window.filterGeo(target.filter, btn || null);
      }
      if (target.sec === 'science' && target.filter && typeof window.filterSci === 'function') {
        const btn = document.querySelector(`#sci-filter button[onclick*="'${target.filter}'"]`);
        window.filterSci(target.filter, btn || null);
      }
      const secEl = document.getElementById(`sec-${target.sec}`);
      if (secEl) {
        setTimeout(() => {
          secEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
      if (target.item) {
        if (target.sec === 'india-geo' && typeof window.openGeoDetail === 'function') {
          setTimeout(() => window.openGeoDetail(target.item), 220);
        } else if (target.sec === 'science' && typeof window.openMission === 'function') {
          setTimeout(() => window.openMission(target.item), 220);
        }
      }
    }
  }

  handleIncomingQueryParams() {
    const params = new URLSearchParams(window.location.search);
    if (!params.toString()) return;
    const pageKind = getCurrentPageKind();
    const tab = params.get('tab');
    const sec = params.get('sec');
    const filter = params.get('filter');
    const item = params.get('item');

    if (pageKind === 'index' && tab) {
      this.activateSamePageTarget({ page: 'index', tab, item });
    } else if (pageKind === 'extended' && sec) {
      this.activateSamePageTarget({ page: 'extended', sec, filter, item });
    }
  }

  animate() {
    this.animId = requestAnimationFrame(() => this.animate());
    const dt = Math.min(0.05, this.clock.getDelta());
    const elapsed = this.clock.elapsedTime;

    if (this.starfield) {
      this.starfield.rotation.y += dt * 0.015;
    }

    if (this.mode === 'orbit' && this.orbitGroup.visible) {
      this.chakraWheel.rotation.z += dt * 0.32;
      this.chakraCore.children[1].rotation.y -= dt * 0.4;

      this.orbitEntries.forEach((entry) => {
        entry.angle += dt * entry.pillar.speed;
        const r = entry.pillar.radius;
        entry.nodeGroup.position.set(
          Math.cos(entry.angle) * r,
          Math.sin(elapsed * 1.4 + entry.pillar.phase) * 0.22,
          Math.sin(entry.angle) * r
        );
        entry.gem.rotation.y += dt * 1.1;
        entry.nodeRing.rotation.z += dt * 0.9;
      });
    }

    if ((this.mode === 'atlas' || this.mode === 'blueprint') && this.atlasGroup.visible) {
      const pulse = 1 + Math.sin(elapsed * 2.8) * 0.14;
      this.atlasNodeEntries.forEach((entry, idx) => {
        if (!entry.group.visible) return;
        entry.head.rotation.y += dt * 0.9;
        const p = 1 + Math.sin(elapsed * 2.6 + idx * 0.5) * 0.18;
        entry.baseRing.scale.set(p, p, 1);
      });
      if (this.mode === 'blueprint') {
        this.blueprintGraticule.children.forEach((child, idx) => {
          if (child.geometry && child.geometry.type === 'RingGeometry') {
            child.rotation.z = elapsed * (idx % 2 === 0 ? 0.08 : -0.06) * pulse * 0.1;
          }
        });
      }
    }

    this.controls.update();
    if (this.mode === 'blueprint') {
      this.updateTelemetryReadout(null);
    }
    this.renderer.render(this.scene, this.camera);
  }
}

function bootSpatialExplorer() {
  if (window.BharatSpatialExplorer) return;
  window.BharatSpatialExplorer = new SpatialExplorer();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootSpatialExplorer);
} else {
  bootSpatialExplorer();
}
