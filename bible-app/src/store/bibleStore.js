import { create } from 'zustand';

/*
 * Cada versão (≈4 MB) vira um arquivo separado no build e só é baixada
 * quando uma coluna pede por ela. A landing não carrega nenhuma.
 */
const FILES = import.meta.glob(['../data/*.json', '!../data/books.json']);
// Português: arquivos com nome próprio. Inglês e espanhol: mesmo nome do id (en_niv → en_niv.json).
const PATH = {
  nvi: '../data/NVI.json',
  nvt: '../data/NVT.json',
  ntlh: '../data/NTLH.json',
  naa: '../data/NAA.json',
  ara: '../data/ARA.json',
  arc: '../data/ARC.json',
  aa: '../data/aa.json',
  acf: '../data/acf.json',
  kja: '../data/KJA.json',
};
const pathFor = (id) => PATH[id] || `../data/${id}.json`;

export const useBibleStore = create((set, get) => ({
  data: {}, // { nvi: [...livros] }
  status: {}, // { nvi: 'loading' | 'ready' | 'error' }

  load: async (id) => {
    const { status } = get();
    if (status[id] === 'loading' || status[id] === 'ready') return;
    set((s) => ({ status: { ...s.status, [id]: 'loading' } }));
    try {
      const mod = await FILES[pathFor(id)]();
      set((s) => ({
        data: { ...s.data, [id]: mod.default },
        status: { ...s.status, [id]: 'ready' },
      }));
    } catch (err) {
      console.error(`Falha ao carregar a versão ${id}`, err);
      set((s) => ({ status: { ...s.status, [id]: 'error' } }));
    }
  },
}));
