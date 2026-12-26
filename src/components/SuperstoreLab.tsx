import { useState } from 'react';
import {
  SUPERSTORE_DISCOUNT_DATA,
  SUPERSTORE_SHIPPING_DATA,
  LOSS_SUBCATEGORIES,
  TOP_SUBCATEGORIES,
} from '../data/portfolio';
import { BarChart3, Truck, TrendingDown, TrendingUp } from 'lucide-react';

type ChartMode = 'discount' | 'shipping';

/**
 * Clean, theme-adaptive interactive data view built from Fatin's real
 * Kaggle Superstore EDA findings (9,994 line items / 5,009 orders).
 */
export function SuperstoreLab() {
  const [mode, setMode] = useState<ChartMode>('discount');
  const maxAbsProfit = 330000;

  return (
    <div className="lab-panel">
      <div className="lab-toolbar">
        <div className="lab-title-group">
          <span className="lab-badge mono">INTERACTIVE EDA</span>
          <span className="lab-sub">9,994 order lines · 5,009 orders · 2015–2018</span>
        </div>
        <div className="lab-tabs" role="tablist" aria-label="Superstore analytics view">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'discount'}
            className={`lab-tab ${mode === 'discount' ? 'active' : ''}`}
            onClick={() => setMode('discount')}
          >
            <BarChart3 size={14} />
            Margin Erosion
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'shipping'}
            className={`lab-tab ${mode === 'shipping' ? 'active' : ''}`}
            onClick={() => setMode('shipping')}
          >
            <Truck size={14} />
            Shipping Modes
          </button>
        </div>
      </div>

      {mode === 'discount' ? (
        <div className="lab-body">
          <p className="lab-insight">
            Zero-discount orders generate <strong>+$321.0K</strong> profit at a{' '}
            <strong>34.0% avg margin</strong>. Discounting past 20% flips orders into{' '}
            <strong className="text-danger">-$135.4K combined net loss</strong>.
          </p>

          <div className="bar-list">
            {SUPERSTORE_DISCOUNT_DATA.map((d) => {
              const widthPct = Math.max(8, (Math.abs(d.profit) / maxAbsProfit) * 100);
              return (
                <div key={d.tier} className="bar-row">
                  <div className="bar-meta">
                    <span className="bar-label">{d.tier}</span>
                    <span className={`bar-val mono ${d.positive ? 'pos' : 'neg'}`}>
                      {d.positive ? '+' : '-'}${Math.abs(d.profit / 1000).toFixed(1)}K
                      <span className="bar-margin">
                        {' '}
                        ({d.margin > 0 ? '+' : ''}
                        {d.margin}% margin)
                      </span>
                    </span>
                  </div>
                  <div className="bar-track">
                    <div
                      className={`bar-fill ${d.positive ? 'pos' : 'neg'}`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                  <div className="bar-footnote">
                    <span>{d.note}</span>
                    <span className="mono">{d.items.toLocaleString()} lines</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="subcat-split">
            <div className="subcat-box">
              <div className="subcat-head neg">
                <TrendingDown size={14} /> Loss-Making Sub-Categories
              </div>
              {LOSS_SUBCATEGORIES.map((s) => (
                <div key={s.name} className="subcat-row">
                  <span>{s.name}</span>
                  <span className="mono neg">{s.value}</span>
                </div>
              ))}
            </div>
            <div className="subcat-box">
              <div className="subcat-head pos">
                <TrendingUp size={14} /> Top Profit Drivers
              </div>
              {TOP_SUBCATEGORIES.map((s) => (
                <div key={s.name} className="subcat-row">
                  <span>{s.name}</span>
                  <span className="mono pos">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="lab-body">
          <p className="lab-insight">
            <strong>Standard Class</strong> handles <strong>60% of volume</strong> at a{' '}
            <strong>5.0-day</strong> avg lead time, while <strong>Same Day</strong> fulfills in{' '}
            <strong className="text-accent">0.04 avg days</strong>.
          </p>

          <div className="ship-grid">
            {SUPERSTORE_SHIPPING_DATA.map((s) => (
              <div key={s.mode} className="ship-card">
                <div className="ship-top">
                  <span className="ship-name">{s.mode}</span>
                  <span className="mono ship-pct">{s.pct}% share</span>
                </div>
                <div className="ship-days mono">
                  {s.days}
                  <span> avg days</span>
                </div>
                <div className="ship-bar-bg">
                  <div className="ship-bar-fill" style={{ width: `${s.pct}%` }} />
                </div>
                <div className="ship-bottom mono">
                  <span>{s.volume.toLocaleString()} items</span>
                  <span>+${(s.profit / 1000).toFixed(1)}K profit</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
