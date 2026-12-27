import next from 'eslint-config-next/core-web-vitals';
import typescript from 'eslint-config-next/typescript';

const config = [
  { ignores: ['.next/**', 'sandboxes/**', 'next-env.d.ts', 'test-results/**', 'playwright-report/**'] },
  ...next,
  ...typescript,
  // The doors are stacks of small layers measured from Tre's artboard, which next/image can't lay out.
  { rules: { '@next/next/no-img-element': 'off' } },
];

export default config;
