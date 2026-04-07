/**
 * 飛鳥電気鉄道 (ASUKA ELECTRIC RAILWAY)
 * 共通設定・データ管理ファイル
 */
'use strict';

const RAILWAY_CONFIG = {
  ag: {
    id: 'ag', 
    lineName: '青垣線', 
    corpName: '飛鳥電気鉄道',
    prefix: 'AG',
    color: '#1f6feb', // Deep blue
    stations: [
      { id:0,  code:'AG01', name:'青垣',           dist:0.0, track:'1番線' },
      { id:1,  code:'AG02', name:'飛鳥医大',       dist:1.0, track:'2番線' },
      { id:2,  code:'AG03', name:'青垣アリーナ前', dist:2.0, track:'1番線' },
      { id:3,  code:'AG04', name:'青垣田園都市',   dist:3.0, track:'2番線' },
      { id:4,  code:'AG05', name:'青垣本町',       dist:4.2, track:'1番線' },
      { id:5,  code:'AG06', name:'飛越高校前',     dist:5.5, track:'1番線' },
      { id:6,  code:'AG07', name:'西能',           dist:6.8, track:'3番線', xfer:'hk' },
      { id:7,  code:'AG08', name:'白木川',         dist:8.2, track:'2番線' },
      { id:8,  code:'AG09', name:'白木川東',       dist:9.6, track:'1番線' },
      { id:9,  code:'AG10', name:'栗橋町',         dist:11.0, track:'1番線' },
      { id:10, code:'AG11', name:'宮下',           dist:12.4, track:'2番線' },
      { id:11, code:'AG12', name:'本郷台',         dist:14.0, track:'4番線', xfer:'mw' },
      { id:12, code:'AG13', name:'北本郷',         dist:15.5, track:'2番線' },
      { id:13, code:'AG14', name:'早瀬',           dist:17.2, track:'1番線' },
      { id:14, code:'AG15', name:'新早瀬',         dist:18.8, track:'2番線' },
      { id:15, code:'AG16', name:'小原台',         dist:20.5, track:'1番線' },
      { id:16, code:'AG17', name:'富岡町',         dist:22.2, track:'3番線' },
      { id:17, code:'AG18', name:'中富岡',         dist:23.8, track:'2番線' },
      { id:18, code:'AG19', name:'石原',           dist:25.8, track:'1番線' },
      { id:19, code:'AG20', name:'大宮原',         dist:27.5, track:'4番線' },
      { id:20, code:'AG21', name:'宮原台',         dist:29.5, track:'2番線' },
      { id:21, code:'AG22', name:'北宮原',         dist:31.5, track:'1番線' },
      { id:22, code:'AG23', name:'江川',           dist:33.8, track:'3番線' },
      { id:23, code:'AG24', name:'江川東',         dist:36.0, track:'1番線' },
      { id:24, code:'AG25', name:'新江川',         dist:38.2, track:'4番線', xfer:'ay' },
      { id:25, code:'AG26', name:'桜ヶ丘',         dist:40.8, track:'2番線' },
      { id:26, code:'AG27', name:'桜ヶ丘東',       dist:43.0, track:'1番線' },
      { id:27, code:'AG28', name:'春日野',         dist:45.5, track:'2番線' }
    ],
    stops: {
      local:  [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27],
      semex:  [0,1,2,3,4,5,6,7,8,9,10,11],
      rapid:  [0,1,11,16,19,22,25,27],
      srapid: [0,1,11,19,22,27]
    }
  },
  hk: {
    id: 'hk', 
    lineName: '白鳳線', 
    corpName: '白鳳鉄道 (飛鳥グループ)',
    color: '#e879a0',
    stations: [
      { id:0, code:'HK01', name:'西能',       dist:0.0, track:'1番線' },
      { id:1, code:'HK02', name:'白鳳台',     dist:3.2, track:'2番線' },
      { id:2, code:'HK03', name:'南白木',     dist:6.8, track:'1番線' },
      { id:3, code:'HK04', name:'古川口',     dist:10.2, track:'2番線' },
      { id:4, code:'HK05', name:'白鳳大学前', dist:14.5, track:'2番線' },
      { id:5, code:'HK06', name:'美原',       dist:18.2, track:'1番線' },
      { id:6, code:'HK07', name:'白鳳中央',   dist:22.5, track:'2番線' }
    ],
    stops: { local: [0,1,2,3,4,5,6] }
  },
  mw: {
    id: 'mw', 
    lineName: '三輪山線', 
    corpName: '三輪山電気鉄道',
    color: '#7ee787',
    stations: [
      { id:0, code:'MW01', name:'本郷台',     dist:0.0, track:'1番線' },
      { id:1, code:'MW02', name:'南本郷',     dist:4.1, track:'2番線' },
      { id:2, code:'MW03', name:'三輪口',     dist:7.5, track:'1番線' },
      { id:3, code:'MW04', name:'三輪神社前', dist:11.2, track:'2番線' },
      { id:4, code:'MW05', name:'大三輪',     dist:15.8, track:'1番線' },
      { id:5, code:'MW06', name:'三輪山',     dist:20.2, track:'2番線' }
    ],
    stops: { local: [0,1,2,3,4,5], express: [0,3,5] }
  },
  ay: {
    id: 'ay', 
    lineName: '絢橋線', 
    corpName: '絢橋電鉄',
    color: '#f8c555',
    stations: [
      { id:0, code:'AY01', name:'新江川', dist:0.0, track:'1番線' },
      { id:1, code:'AY02', name:'絢橋',   dist:3.5, track:'2番線' },
      { id:2, code:'AY03', name:'南絢橋', dist:7.2, track:'1番線' },
      { id:3, code:'AY04', name:'花田',   dist:10.8, track:'2番線' },
      { id:4, code:'AY05', name:'花田東', dist:14.2, track:'2番線' },
      { id:5, code:'AY06', name:'新花田', dist:18.5, track:'1番線' },
      { id:6, code:'AY07', name:'絢橋市', dist:23.0, track:'2番線' }
    ],
    stops: { local: [0,1,2,3,4,5,6] }
  }
};

const ALL_STATIONS = Object.values(RAILWAY_CONFIG).flatMap(line => 
  line.stations.map(st => ({...st, lineId: line.id, lineColor: line.color, lineName: line.lineName, corpName: line.corpName}))
);

function getLineIconHTML(lineId) {
  if (lineId !== 'ag') return '';
  return `
    <div class="jr-numbering no-margin">
      <div class="jr-prefix" style="background:${RAILWAY_CONFIG.ag.color}; padding: 0 8px;">AG</div>
    </div>`;
}

function getNumberingHTML(st, lineId) {
  return `<span style="color:var(--muted); margin-right:8px;">・</span>`;
}

function getFare(fi, ti, fl, tl) {
  const _calc = (k) => {
    if(k<=0)return 0; if(k<=3)return 140; if(k<=6)return 180; if(k<=10)return 230; if(k<=15)return 290;
    if(k<=20)return 360; if(k<=28)return 450; if(k<=38)return 550; if(k<=50)return 660; return 790;
  };
  if (fl !== tl) {
    const cfL = RAILWAY_CONFIG[fl];
    const cfT = RAILWAY_CONFIG[tl];
    const junctionIdx = {
      hk: 6, // West Noh
      mw: 11, // Hongodai
      ay: 24, // New Egawa
      ag: null
    };
    const xF = fl === 'ag' ? {dist: cfL.stations[fi].dist} : {dist: RAILWAY_CONFIG.ag.stations[junctionIdx[fl]].dist};
    const xT = tl === 'ag' ? {dist: cfT.stations[ti].dist} : {dist: RAILWAY_CONFIG.ag.stations[junctionIdx[tl]].dist};
    
    const d1 = fl === 'ag' ? 0 : cfL.stations[fi].dist;
    const dAG = Math.abs(xF.dist - xT.dist);
    const d2 = tl === 'ag' ? 0 : cfT.stations[ti].dist;
    
    let fare = (d1?_calc(d1):0) + (dAG?_calc(dAG):0) + (d2?_calc(d2):0);
    if(d1 && dAG) fare -= 20;
    if(d2 && dAG) fare -= 20;
    return fare;
  }
  const d = Math.abs(RAILWAY_CONFIG[fl].stations[ti].dist - RAILWAY_CONFIG[fl].stations[fi].dist);
  return _calc(d);
}

const fmtTime = m => `${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;
