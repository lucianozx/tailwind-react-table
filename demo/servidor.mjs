// Servidor da página de testes: compila demo/main.tsx (e o src/ que ela
// importa) com o esbuild — que já vem instalado com o tsup — e recarrega o
// navegador a cada alteração salva. Uso: npm run demo
import * as esbuild from "esbuild";
import { fileURLToPath } from "node:url";

const pasta = fileURLToPath(new URL(".", import.meta.url));
const porta = Number(process.env.PORT) || 5173;

const contexto = await esbuild.context({
  entryPoints: [`${pasta}main.tsx`],
  outdir: `${pasta}build`,
  bundle: true,
  format: "esm",
  jsx: "automatic",
  sourcemap: true,
  define: { "process.env.NODE_ENV": '"development"' },
  // Recarrega a página quando o esbuild termina uma nova compilação.
  banner: { js: 'new EventSource("/esbuild").addEventListener("change", () => location.reload());' },
  logLevel: "info",
});

await contexto.watch();

// Só nesta máquina (127.0.0.1): a página não fica exposta na rede. Se a
// porta estiver ocupada (outro servidor de dev), tenta as seguintes.
for (let tentativa = 0; tentativa < 20; tentativa++) {
  try {
    const { port } = await contexto.serve({ servedir: pasta, host: "127.0.0.1", port: porta + tentativa });
    console.log(`\n  Página de testes: http://localhost:${port}\n`);
    break;
  } catch (erro) {
    if (!String(erro).includes("address already in use") || tentativa === 19) throw erro;
  }
}
