// Dados de teste: 1.000 clientes fictícios, sempre os mesmos (gerador com semente).

export interface Cliente {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  cidade: string;
  estado: string;
  ativo: boolean;
  valor: number;
  pedidos: number;
  cadastro: string; // ISO (aaaa-mm-dd)
}

/** Gerador pseudoaleatório com semente (mulberry32): mesma lista a cada recarga. */
function gerador(semente: number) {
  let a = semente;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const NOMES = ["Ana", "Bruno", "Carla", "Diego", "Elisa", "Fábio", "Gabriela", "Hugo", "Isabela", "João", "Karina", "Lucas", "Marina", "Nicolas", "Otávio", "Paula", "Rafael", "Sílvia", "Tiago", "Vânia"];
const SOBRENOMES = ["Almeida", "Barbosa", "Cardoso", "Dias", "Esteves", "Ferreira", "Gonçalves", "Henriques", "Lima", "Moreira", "Nogueira", "Oliveira", "Pereira", "Queiroz", "Ribeiro", "Souza", "Teixeira", "Vasconcelos"];
const EMPRESAS = ["Fazenda Boa Vista", "Agropecuária Santa Rita", "Cooperativa do Vale", "Sementes Horizonte", "Usina Rio Grande", "Granja São José", "Laticínios Serra Azul"];
const CIDADES: [string, string][] = [
  ["Uberaba", "MG"], ["Uberlândia", "MG"], ["Goiânia", "GO"], ["Rio Verde", "GO"], ["Anápolis", "GO"],
  ["Catalão", "GO"], ["São Paulo", "SP"], ["Ribeirão Preto", "SP"], ["Campinas", "SP"], ["Cuiabá", "MT"],
  ["Rondonópolis", "MT"], ["Campo Grande", "MS"], ["Dourados", "MS"], ["Londrina", "PR"], ["Maringá", "PR"],
];

const semAcento = (t: string) => t.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function gerarClientes(quantidade = 1000): Cliente[] {
  const rnd = gerador(20261109);
  const escolher = <T,>(lista: T[]): T => lista[Math.floor(rnd() * lista.length)] as T;
  return Array.from({ length: quantidade }, (_, i) => {
    const empresa = rnd() < 0.3;
    const nome = empresa
      ? `${escolher(EMPRESAS)} ${i + 1}`
      : `${escolher(NOMES)} ${escolher(SOBRENOMES)} ${escolher(SOBRENOMES)}`;
    const [cidade, estado] = escolher(CIDADES);
    const dia = new Date(2020, 0, 1 + Math.floor(rnd() * 2400));
    return {
      id: `CLI-${String(i + 1).padStart(5, "0")}`,
      nome,
      email: `${semAcento(nome).replace(/[^a-z0-9]+/g, ".").replace(/^\.|\.$/g, "")}@exemplo.com.br`,
      telefone: `(${10 + Math.floor(rnd() * 89)}) 9${String(Math.floor(rnd() * 1e8)).padStart(8, "0").replace(/(\d{4})(\d{4})/, "$1-$2")}`,
      cidade,
      estado,
      ativo: rnd() > 0.2,
      valor: Math.round(rnd() * 25000000) / 100,
      pedidos: Math.floor(rnd() * 120),
      cadastro: dia.toISOString().slice(0, 10),
    };
  });
}
