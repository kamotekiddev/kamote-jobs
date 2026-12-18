import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = [
    ...nextVitals,
    {
        // New in eslint-config-next 16: flags two existing effects. Kept as
        // warnings until those components are reworked.
        rules: { 'react-hooks/set-state-in-effect': 'warn' },
    },
    { ignores: ['.next/**', 'node_modules/**'] },
];

export default eslintConfig;
