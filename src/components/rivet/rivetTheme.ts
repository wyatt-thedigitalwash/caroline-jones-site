// Caroline Jones theme for the Rivet signup widget (see rivetBase.ts for the
// token list). Values are the original footer SubscribeForm's, as measured by
// the evaluation harness (client-sites/_rivet-eval, baseline/caroline.json):
//   fields   54px, transparent, 1px sage/50 border (sage on focus, red-300 on
//            error), square, Benguiat 14px sage, 20px inset, sage/40 placeholders
//   layout   the original rows kept as they were: email full width, then phone
//            beside country. Rivet also asks for first name, last name and zip,
//            which the original did not collect: they sit in a row of three
//            above. One column under 768px. 16px gaps.
//   button   full width, sage fill, maroon Benguiat 12px uppercase, 0.25em, 48px
//   consent  sage/60, centered, underlined links, 16px under the button; 11px
//            (the original copy was 10px, raised to the legibility floor)

const SAGE = "#DDE2CD";
const MAROON = "#5D3635";
const RED_300 = "lab(76.5514 36.422 15.5335)"; // Tailwind v4 red-300

export const RIVET_THEME_CSS = /* css */ `
:host {
  --dw-font: var(--font-body, "benguiat-pro-itc"), Georgia, serif;
  --dw-font-display: var(--font-heading, "professor"), Georgia, serif;

  --dw-cols: minmax(0, 1fr);
  --dw-gap-x: 16px;
  --dw-gap-y: 16px;
  --dw-order-first_name: 1;
  --dw-order-last_name: 2;
  --dw-order-zip: 3;
  --dw-order-email: 4;
  --dw-order-phone: 5;
  --dw-order-country: 6;

  --dw-field-height: 54px;
  --dw-field-bg: transparent;
  --dw-field-border: rgb(221 226 205 / 0.5);
  --dw-field-border-width: 1px;
  --dw-field-radius: 0;
  --dw-field-pad-x: 20px;
  --dw-field-size: 14px;
  --dw-field-weight: 400;
  --dw-field-text: ${SAGE};
  --dw-placeholder: rgb(221 226 205 / 0.4);
  --dw-dial-color: rgb(221 226 205 / 0.4);
  --dw-dial-size: 14px;
  --dw-focus-border: ${SAGE};
  --dw-focus-outline: ${SAGE};
  --dw-error: ${RED_300};
  --dw-error-size: 14px;

  --dw-actions-gap: 16px;
  --dw-btn-width: 100%;
  --dw-btn-height: 48px;
  --dw-btn-pad-x: 0px;
  --dw-btn-bg: ${SAGE};
  --dw-btn-fg: ${MAROON};
  --dw-btn-font: var(--dw-font);
  --dw-btn-size: 12px;
  --dw-btn-weight: 400;
  --dw-btn-transform: uppercase;
  --dw-btn-tracking: 0.25em;
  --dw-btn-hover-opacity: 0.9;

  --dw-fine-gap: 16px;
  --dw-fine-color: rgb(222 227 205 / 0.6);
  --dw-fine-size: 11px;
  --dw-fine-lh: 1.625;
  --dw-fine-align: center;
  --dw-fine-link: inherit;
  --dw-fine-link-hover: ${SAGE};
  --dw-fine-link-deco: underline;
  --dw-fine-link-weight: 400;

  --dw-menu-bg: ${MAROON};
  --dw-menu-border: rgb(221 226 205 / 0.5);
  --dw-menu-text: ${SAGE};
  --dw-menu-hover-bg: rgb(221 226 205 / 0.1);

  --dw-subtitle-color: rgb(221 226 205 / 0.8);
  --dw-success-font: var(--dw-font-display);
  --dw-success-size: 24px;
  --dw-success-color: ${SAGE};
  --dw-success-sub-color: rgb(221 226 205 / 0.8);
}
/* 6-column grid from 768px: a row of three (first, last, zip), then the
   original rows: email full width, phone + country side by side */
@media (min-width: 768px) {
  :host {
    --dw-cols: repeat(6, minmax(0, 1fr));
    --dw-span-first_name: span 2;
    --dw-span-last_name: span 2;
    --dw-span-zip: span 2;
    --dw-span-email: 1 / -1;
    --dw-span-phone: span 3;
    --dw-span-country: span 3;
  }
}
[data-dw=success-title] { font-style: italic; }
`;
