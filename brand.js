/* Copyright 2025 Doctofam LLC */

// How the page the browser lands on after `doctofam login` names this
// product. `colorPrimary` is `@doctofam/shared/colorPrimary`, copied
// because a published CLI cannot depend on that private package;
// shell/__tests__/cliCallbackBrandFleet.test.js keeps the two in step.
export default { productName: 'Doctofam', colorPrimary: '#386FA4' }
