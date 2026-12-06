const fs = require('fs');
const path = require('path');

const files = {
  // 1. Configuração do TypeScript
  'tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}`,

  // 2. Configuração do TypeScript para o Node (Vite)
  'tsconfig.node.json': `{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}`,

  // 3. Configuração do Vite
  'vite.config.ts': `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
`,

  // 4. Tipos do Vite para o TypeScript (resolve o erro do index.css)
  'src/vite-env.d.ts': `/// <reference types="vite/client" />
`,

  // 5. Silenciar os avisos do Tailwind no VS Code
  '.vscode/settings.json': `{
  "css.lint.unknownAtRules": "ignore"
}`
};

console.log('🛠️  Gerando arquivos de configuração faltantes...\n');

for (const [file, content] of Object.entries(files)) {
  const fullPath = path.join(process.cwd(), file);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`✔ ${file}`);
}

console.log('\n✅ Tudo pronto!');
console.log('👉 Agora rode: npm install');
console.log('👉 Depois reinicie o TS Server no VS Code: Ctrl+Shift+P -> "Restart TS Server"');