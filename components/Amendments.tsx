// Amendments box, 8 Dec 2026.
// The same file is copied into each bitcoin-apps-suite site so the wording reads the same everywhere.
// Wrong lines are kept and struck through with <del>, followed by an <AmendmentMark n={N} /> marker.
import React from 'react';

export const AMENDMENT_DATE = '8 Dec 2026';

export const AMENDMENT_TEXT = {
  noDividends:
    'The Bitcoin Corporation Ltd pays no dividends, revenue share or profit share to token holders, and our app tokens carry no equity, dividend, revenue or ownership rights. Lines that said otherwise are struck through.',
  noOffer:
    'Nothing on this page is an offer of shares or an investment. Investment in bCorp is by private placement only.',
  noTrading: 'Token trading features described here are not offered by bCorp on this site.',
  notOffered:
    'Buying tokens or shares is not offered on this page. The buy action has been replaced with "Not offered".',
};

export function Amendments({ items }: { items: string[] }) {
  return (
    <aside
      id="amendments"
      role="note"
      aria-label="Amendments"
      style={{
        border: '1px solid #d4a017',
        background: 'rgba(212, 160, 23, 0.08)',
        color: 'inherit',
        borderRadius: 8,
        padding: '12px 16px',
        margin: '16px auto',
        maxWidth: 960,
        fontSize: 14,
        lineHeight: 1.5,
        textAlign: 'left',
      }}
    >
      <strong style={{ display: 'block', marginBottom: 6 }}>Amendments</strong>
      <ol style={{ margin: 0, paddingLeft: 20, listStyle: 'decimal' }}>
        {items.map((text, i) => (
          <li key={i} id={`amendment-${i + 1}`} style={{ marginBottom: 4 }}>
            Amendment {i + 1}, {AMENDMENT_DATE}: {text}
          </li>
        ))}
      </ol>
    </aside>
  );
}

export function AmendmentMark({ n }: { n: number }) {
  return (
    <sup style={{ fontSize: '0.75em', marginLeft: 2 }}>
      <a href={`#amendment-${n}`} style={{ color: '#d4a017', textDecoration: 'none' }}>
        [A{n}]
      </a>
    </sup>
  );
}
