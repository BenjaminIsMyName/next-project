import nextVitals from "eslint-config-next/core-web-vitals";

export default [
  ...nextVitals,
  // Keep the new React Compiler diagnostics visible without broad refactors
  // in this framework security upgrade. Existing lint errors remain errors.
  { rules: {
    "react-hooks/immutability": "warn",
    "react-hooks/preserve-manual-memoization": "warn",
    "react-hooks/refs": "warn",
    "react-hooks/set-state-in-effect": "warn",
    "react-hooks/static-components": "warn",
  } },
  { ignores: ["public/sw.js", "public/workbox-*.js"] },
];
