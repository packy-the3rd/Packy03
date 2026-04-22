/**
 * 対中国政策ポジショニングマップ
 * X軸: 外交努力・関与度 (0=対立的 → 10=協調的)
 * Y軸: 軍備・防衛力強化 (0=低 → 10=高)
 * バブルサイズ: GDP相対規模
 */

// ===== Country Data =====
const countries = [
    // --- 東アジア・太平洋 ---
    {
        id: 'usa', name: '米国', nameEn: 'USA', flag: '🇺🇸',
        region: 'eastAsia', regionLabel: '太平洋',
        x: 3.0, y: 9.5, gdp: 28,
        color: '#3b82f6',
        desc: '戦略的競争の筆頭。インド太平洋に最大の前方展開兵力。AUKUS・Quad・日米韓連携を主導。半導体輸出規制・関税措置で経済的にも対抗。外交チャネルは維持するも「競争」が基軸。'
    },
    {
        id: 'japan', name: '日本', nameEn: 'Japan', flag: '🇯🇵',
        region: 'eastAsia', regionLabel: '東アジア',
        x: 4.0, y: 8.0, gdp: 4.2,
        color: '#f43f5e',
        desc: '防衛費GDP比2%へ倍増、反撃能力整備。日米同盟深化とAUKUS Pillar2参画。一方で経済的相互依存は深く、首脳対話も継続。「抑止と対話」の二面戦略。'
    },
    {
        id: 'taiwan', name: '台湾', nameEn: 'Taiwan', flag: '🇹🇼',
        region: 'eastAsia', regionLabel: '東アジア',
        x: 1.5, y: 7.5, gdp: 0.8,
        color: '#06b6d4',
        desc: '中国が「核心的利益」とする最前線。非対称戦力の強化、予備役改革、米国からの武器調達加速。外交チャネルはほぼ不在で、事実上の対立構造。'
    },
    {
        id: 'korea', name: '韓国', nameEn: 'South Korea', flag: '🇰🇷',
        region: 'eastAsia', regionLabel: '東アジア',
        x: 5.5, y: 6.0, gdp: 1.7,
        color: '#8b5cf6',
        desc: '安全保障の主眼は北朝鮮だが、対中ヘッジも拡大。THAAD問題以降の関係修復は限定的。半導体・バッテリーでの経済的競合と依存が並存。米韓同盟強化と中国配慮のバランス。'
    },
    {
        id: 'australia', name: '豪州', nameEn: 'Australia', flag: '🇦🇺',
        region: 'eastAsia', regionLabel: '太平洋',
        x: 4.2, y: 6.5, gdp: 1.7,
        color: '#f59e0b',
        desc: 'AUKUS原潜計画は対中抑止の長期戦略だが、実配備は2030年代以降。軍規模は約6万人と限定的。アルバニージー政権下でワイン関税解除等の貿易正常化が進み、外交関係は一定の修復。ただし南太平洋での中国影響力拡大には引き続き警戒。'
    },
    {
        id: 'philippines', name: 'フィリピン', nameEn: 'Philippines', flag: '🇵🇭',
        region: 'eastAsia', regionLabel: '東アジア',
        x: 3.0, y: 4.5, gdp: 0.45,
        color: '#10b981',
        desc: 'マルコスJr.政権で親米路線に回帰。南シナ海で中国と直接対峙（セカンド・トーマス礁等）。EDCA基地拡大、日比防衛協力も進展。軍事力は限定的だが戦略的重要性は高い。'
    },

    // --- 欧州主要国 ---
    {
        id: 'uk', name: '英国', nameEn: 'UK', flag: '🇬🇧',
        region: 'europe', regionLabel: '欧州',
        x: 3.0, y: 5.5, gdp: 3.1,
        color: '#e11d48',
        desc: '「インド太平洋傾斜」政策を継続。AUKUS中核メンバー（技術・産業協力が主）。香港・ウイグル問題で対中批判。空母打撃群のインド太平洋展開は定期的だが常駐ではない。Five Eyesでの情報協力が重要な軍事的貢献。'
    },
    {
        id: 'france', name: 'フランス', nameEn: 'France', flag: '🇫🇷',
        region: 'europe', regionLabel: '欧州',
        x: 5.0, y: 5.0, gdp: 2.8,
        color: '#2563eb',
        desc: '仏領ポリネシア・ニューカレドニア等に約7,000人の常駐軍。独自のインド太平洋戦略。航行の自由作戦を定期実施。ただし軍事姿勢は領土防衛が主目的で、対中抑止特化ではない。マクロン路線の「戦略的自律」で米中双方と距離を維持。'
    },
    {
        id: 'germany', name: 'ドイツ', nameEn: 'Germany', flag: '🇩🇪',
        region: 'europe', regionLabel: '欧州',
        x: 6.0, y: 3.0, gdp: 4.0,
        color: '#fbbf24',
        desc: '最大の対中貿易依存国の一つ。Zeitenwende（転換期）宣言も対中軍事面では限定的。フリゲート艦のインド太平洋派遣等シンボリックな関与。経済的利益と価値観外交の間で揺れる。'
    },
    {
        id: 'italy', name: 'イタリア', nameEn: 'Italy', flag: '🇮🇹',
        region: 'europe', regionLabel: '欧州',
        x: 4.5, y: 2.0, gdp: 2.0,
        color: '#16a34a',
        desc: 'メローニ政権下で一帯一路（BRI）から離脱し、G7内で対中姿勢を硬化。インド太平洋での軍事プレゼンスは限定的だが、空母「カヴール」の展開実績あり。経済的には中国との貿易を維持。'
    },
    {
        id: 'spain', name: 'スペイン', nameEn: 'Spain', flag: '🇪🇸',
        region: 'europe', regionLabel: '欧州',
        x: 5.5, y: 1.0, gdp: 1.4,
        color: '#ea580c',
        desc: 'インド太平洋への軍事関与は極めて限定的。対中外交は主にEU枠組みを通じて。経済的関係を重視し、独自の対中戦略は不明確。NATOの対中認識の変化には同調。'
    },

    // --- その他主要国 ---
    {
        id: 'india', name: 'インド', nameEn: 'India', flag: '🇮🇳',
        region: 'other', regionLabel: 'その他',
        x: 2.8, y: 8.2, gdp: 3.5,
        color: '#f97316',
        desc: 'LAC（実効支配線）での軍事対峙が継続。大規模な国境インフラ整備と軍近代化。Quadの中核メンバー。BRICSにも参加し戦略的自律を追求。経済面ではサプライチェーンの脱中国依存を加速。'
    },
    {
        id: 'canada', name: 'カナダ', nameEn: 'Canada', flag: '🇨🇦',
        region: 'other', regionLabel: 'G7',
        x: 3.5, y: 2.5, gdp: 2.1,
        color: '#ef4444',
        desc: '孟晩舟事件・「二人のマイケル」以降、対中関係は冷却。インド太平洋戦略（2022年）を策定し関与姿勢を打ち出すも、軍事プレゼンスは極めて限定的。防衛費はGDP比約1.4%でNATO目標未達。対中強硬姿勢は政治的に維持しつつも、実行力に課題。'
    },

    // --- ASEAN主要国 ---
    {
        id: 'vietnam', name: 'ベトナム', nameEn: 'Vietnam', flag: '🇻🇳',
        region: 'asean', regionLabel: 'ASEAN',
        x: 5.0, y: 6.5, gdp: 0.43,
        color: '#dc2626',
        desc: '南シナ海で中国と領有権紛争。軍事近代化を積極推進（潜水艦・ミサイル等）。一方で共産党同士の党間外交も活発。「三つのノー」（軍事同盟不参加等）政策で独自バランス。'
    },
    {
        id: 'indonesia', name: 'インドネシア', nameEn: 'Indonesia', flag: '🇮🇩',
        region: 'asean', regionLabel: 'ASEAN',
        x: 6.5, y: 3.5, gdp: 1.3,
        color: '#b91c1c',
        desc: 'ASEAN最大国として「中心性」を重視。ナトゥナ諸島周辺で中国と摩擦も、全面対立は回避。防衛近代化を進めつつ、中国との経済関係も強化。等距離外交が基本方針。'
    },
    {
        id: 'singapore', name: 'シンガポール', nameEn: 'Singapore', flag: '🇸🇬',
        region: 'asean', regionLabel: 'ASEAN',
        x: 7.0, y: 5.5, gdp: 0.42,
        color: '#ec4899',
        desc: '小国ながら先進的な軍備。米軍のローテーション配備を受入れ。中国とは経済的に深く結びつきつつ、安全保障では米国に依拠。極めて巧みな等距離バランス外交。'
    },
    {
        id: 'malaysia', name: 'マレーシア', nameEn: 'Malaysia', flag: '🇲🇾',
        region: 'asean', regionLabel: 'ASEAN',
        x: 7.0, y: 2.5, gdp: 0.4,
        color: '#0891b2',
        desc: '南シナ海問題を抱えつつも中国との対立を回避。BRI参加国。華人系住民の存在もあり文化的紐帯。軍事的対中姿勢は控えめで外交・経済関係を重視。'
    },
    {
        id: 'thailand', name: 'タイ', nameEn: 'Thailand', flag: '🇹🇭',
        region: 'asean', regionLabel: 'ASEAN',
        x: 8.0, y: 2.0, gdp: 0.5,
        color: '#7c3aed',
        desc: '米国の同盟国でありながら中国との軍事協力も拡大。中国製兵器の導入、合同軍事演習を実施。経済的にも中国依存度が高い。ASEAN内で最も親中的な立場の一つ。'
    }
];

// ===== Region Config =====
const regionConfig = {
    eastAsia: { containerId: 'legendEastAsia', label: '東アジア・太平洋' },
    europe:   { containerId: 'legendEurope', label: '欧州主要国' },
    other:    { containerId: 'legendOther', label: 'その他主要国' },
    asean:    { containerId: 'legendAsean', label: 'ASEAN主要国' }
};

// ===== Utility =====
function gdpToRadius(gdp) {
    // Scale GDP to bubble radius: sqrt for area-proportional sizing
    const minR = 6;
    const maxR = 30;
    const minGdp = 0.3;
    const maxGdp = 28;
    const normalized = (Math.sqrt(gdp) - Math.sqrt(minGdp)) / (Math.sqrt(maxGdp) - Math.sqrt(minGdp));
    return minR + normalized * (maxR - minR);
}

function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// ===== Build Legend =====
function buildLegend() {
    Object.keys(regionConfig).forEach(region => {
        const container = document.getElementById(regionConfig[region].containerId);
        if (!container) return;
        
        const regionCountries = countries.filter(c => c.region === region);
        regionCountries.forEach(c => {
            const item = document.createElement('div');
            item.className = 'legend-item';
            item.innerHTML = `
                <span class="legend-flag">${c.flag}</span>
                <span class="legend-dot" style="background:${c.color}; color:${c.color}"></span>
                <span class="legend-label">${c.name}</span>
            `;
            item.addEventListener('mouseenter', () => highlightCountry(c.id));
            item.addEventListener('mouseleave', () => unhighlightCountry());
            container.appendChild(item);
        });
    });
}

// ===== Chart Setup =====
let chart;
let highlightedId = null;

function createChart() {
    const ctx = document.getElementById('scatterChart').getContext('2d');

    // Prepare datasets - one per country for individual styling
    const datasets = countries.map(c => ({
        label: c.name,
        data: [{
            x: c.x,
            y: c.y,
            r: gdpToRadius(c.gdp),
            country: c
        }],
        backgroundColor: hexToRgba(c.color, 0.55),
        borderColor: hexToRgba(c.color, 0.9),
        borderWidth: 2,
        hoverBackgroundColor: hexToRgba(c.color, 0.75),
        hoverBorderColor: c.color,
        hoverBorderWidth: 3
    }));

    chart = new Chart(ctx, {
        type: 'bubble',
        data: { datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            layout: {
                padding: { top: 20, right: 30, bottom: 10, left: 10 }
            },
            scales: {
                x: {
                    min: 0,
                    max: 10,
                    title: {
                        display: false
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.04)',
                        lineWidth: 1
                    },
                    ticks: {
                        color: '#64748b',
                        font: { size: 11, family: 'Inter' },
                        stepSize: 1,
                        callback: function(value) {
                            const labels = {
                                0: '対立', 1: '', 2: '', 3: '警戒', 
                                4: '', 5: '中立', 6: '', 
                                7: '関与', 8: '', 9: '', 10: '協調'
                            };
                            return labels[value] ?? '';
                        }
                    },
                    border: {
                        color: 'rgba(255, 255, 255, 0.08)'
                    }
                },
                y: {
                    min: 0,
                    max: 10.5,
                    title: {
                        display: false
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.04)',
                        lineWidth: 1
                    },
                    ticks: {
                        color: '#64748b',
                        font: { size: 11, family: 'Inter' },
                        stepSize: 1,
                        callback: function(value) {
                            const labels = {
                                0: '低', 2: '', 3: '', 4: '', 
                                5: '中', 6: '', 7: '', 8: '', 
                                9: '', 10: '高'
                            };
                            return labels[value] ?? '';
                        }
                    },
                    border: {
                        color: 'rgba(255, 255, 255, 0.08)'
                    }
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false },
                annotation: {
                    annotations: {
                        midLineX: {
                            type: 'line',
                            xMin: 5,
                            xMax: 5,
                            borderColor: 'rgba(255, 255, 255, 0.08)',
                            borderWidth: 1,
                            borderDash: [6, 4]
                        },
                        midLineY: {
                            type: 'line',
                            yMin: 5,
                            yMax: 5,
                            borderColor: 'rgba(255, 255, 255, 0.08)',
                            borderWidth: 1,
                            borderDash: [6, 4]
                        }
                    }
                }
            },
            onHover: (event, elements) => {
                const canvas = event.native.target;
                canvas.style.cursor = elements.length ? 'pointer' : 'default';
            }
        },
        plugins: [{
            id: 'countryLabels',
            afterDatasetsDraw(chart) {
                const ctx = chart.ctx;
                chart.data.datasets.forEach((dataset, i) => {
                    const meta = chart.getDatasetMeta(i);
                    if (!meta.visible) return;
                    
                    const point = meta.data[0];
                    if (!point) return;
                    
                    const c = dataset.data[0].country;
                    const isHighlighted = highlightedId === c.id;
                    
                    ctx.save();
                    ctx.font = `${isHighlighted ? '700' : '500'} ${isHighlighted ? '13px' : '11px'} "Noto Sans JP", "Inter", sans-serif`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'bottom';
                    
                    // Calculate label offset to avoid overlap
                    const labelOffsets = getLabelOffset(c.id);
                    const lx = point.x + labelOffsets.dx;
                    const ly = point.y - point.options.radius - 4 + labelOffsets.dy;
                    
                    // Background for readability
                    const text = `${c.flag} ${c.name}`;
                    const textWidth = ctx.measureText(text).width;
                    
                    ctx.fillStyle = isHighlighted 
                        ? 'rgba(10, 14, 26, 0.9)' 
                        : 'rgba(10, 14, 26, 0.7)';
                    ctx.beginPath();
                    ctx.roundRect(lx - textWidth / 2 - 4, ly - 14, textWidth + 8, 18, 4);
                    ctx.fill();
                    
                    ctx.fillStyle = isHighlighted ? '#ffffff' : 'rgba(240, 244, 255, 0.85)';
                    ctx.fillText(text, lx, ly);
                    ctx.restore();
                });
            }
        }]
    });

    // Custom tooltip
    const tooltipEl = document.getElementById('tooltip');
    const canvas = document.getElementById('scatterChart');
    
    canvas.addEventListener('mousemove', (e) => {
        const elements = chart.getElementsAtEventForMode(e, 'nearest', { intersect: true }, false);
        
        if (elements.length > 0) {
            const el = elements[0];
            const c = chart.data.datasets[el.datasetIndex].data[0].country;
            
            tooltipEl.innerHTML = `
                <div class="tooltip-header">
                    <span class="tooltip-flag">${c.flag}</span>
                    <span class="tooltip-name">${c.name}</span>
                    <span class="tooltip-region">${c.regionLabel}</span>
                </div>
                <div class="tooltip-stats">
                    <div class="tooltip-stat">
                        <span class="tooltip-stat-label">外交関与度</span>
                        <span class="tooltip-stat-value" style="color:${c.x >= 5 ? '#10b981' : '#f43f5e'}">${c.x.toFixed(1)} / 10</span>
                    </div>
                    <div class="tooltip-stat">
                        <span class="tooltip-stat-label">軍備水準</span>
                        <span class="tooltip-stat-value" style="color:${c.y >= 5 ? '#f59e0b' : '#3b82f6'}">${c.y.toFixed(1)} / 10</span>
                    </div>
                </div>
                <div class="tooltip-desc">${c.desc}</div>
            `;
            
            // Position tooltip
            const rect = canvas.getBoundingClientRect();
            let tx = e.clientX + 16;
            let ty = e.clientY - 10;
            
            // Keep within viewport
            const tooltipRect = tooltipEl.getBoundingClientRect();
            if (tx + 320 > window.innerWidth) tx = e.clientX - 330;
            if (ty + 200 > window.innerHeight) ty = e.clientY - 200;
            
            tooltipEl.style.left = tx + 'px';
            tooltipEl.style.top = ty + 'px';
            tooltipEl.classList.add('visible');
        } else {
            tooltipEl.classList.remove('visible');
        }
    });
    
    canvas.addEventListener('mouseleave', () => {
        tooltipEl.classList.remove('visible');
    });
}

// ===== Label Offsets (hand-tuned to avoid overlap) =====
function getLabelOffset(id) {
    const offsets = {
        'usa':         { dx: 0, dy: -10 },
        'japan':       { dx: 40, dy: 0 },
        'taiwan':      { dx: -5, dy: -2 },
        'korea':       { dx: 10, dy: -2 },
        'australia':   { dx: -5, dy: -2 },
        'philippines': { dx: 5, dy: -8 },
        'uk':          { dx: 30, dy: -15 },
        'france':      { dx: 0, dy: -2 },
        'germany':     { dx: -5, dy: -2 },
        'italy':       { dx: -30, dy: -2 },
        'spain':       { dx: 0, dy: -2 },
        'india':       { dx: -40, dy: -5 },
        'canada':      { dx: 0, dy: -2 },
        'vietnam':     { dx: 5, dy: -2 },
        'indonesia':   { dx: 5, dy: -2 },
        'singapore':   { dx: 15, dy: -2 },
        'malaysia':    { dx: 5, dy: -2 },
        'thailand':    { dx: 0, dy: -2 }
    };
    return offsets[id] || { dx: 0, dy: -2 };
}

// ===== Highlight =====
function highlightCountry(id) {
    highlightedId = id;
    chart.data.datasets.forEach((ds, i) => {
        const c = ds.data[0].country;
        if (c.id === id) {
            ds.backgroundColor = hexToRgba(c.color, 0.85);
            ds.borderWidth = 3;
            ds.data[0].r = gdpToRadius(c.gdp) * 1.2;
        } else {
            ds.backgroundColor = hexToRgba(c.color, 0.15);
            ds.borderColor = hexToRgba(c.color, 0.3);
            ds.borderWidth = 1;
        }
    });
    chart.update('none');
}

function unhighlightCountry() {
    highlightedId = null;
    chart.data.datasets.forEach((ds, i) => {
        const c = ds.data[0].country;
        ds.backgroundColor = hexToRgba(c.color, 0.55);
        ds.borderColor = hexToRgba(c.color, 0.9);
        ds.borderWidth = 2;
        ds.data[0].r = gdpToRadius(c.gdp);
    });
    chart.update('none');
}

// ===== Sidebar Toggle =====
function setupSidebar() {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('toggleLegend');
    const closeBtn = document.getElementById('closeSidebar');
    
    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('hidden');
    });
    
    closeBtn.addEventListener('click', () => {
        sidebar.classList.add('hidden');
    });
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
    buildLegend();
    createChart();
    setupSidebar();
});
