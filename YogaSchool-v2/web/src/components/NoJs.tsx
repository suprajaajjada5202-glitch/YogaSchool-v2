/** Removes the <body class="no-js"> set in app/layout.tsx as soon as the page starts, so scroll-reveal content stays
    visible only when JavaScript is off. Rendered by each layout straight after the GTM noscript iframe (public pages),
    so that iframe is the first thing in <body>; it used to sit in app/layout.tsx itself. */
export function NoJsOff() {
  return <script dangerouslySetInnerHTML={{ __html: "document.body.classList.remove('no-js')" }} />;
}
