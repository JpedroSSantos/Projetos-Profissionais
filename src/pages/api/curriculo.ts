import { perfil } from '../../data/perfil';
import { listarProjetos } from '../../data/projetos';

export const prerender = false;

async function carregarCurriculo() {
  const projetos = (await listarProjetos()).map(({ id, data }) => ({
    slug: id,
    nome: data.nome,
    resumo: data.resumo,
    tecnologias: data.tecnologias,
  }));

  return { ...perfil, projetos };
}

export async function GET() {
  return Response.json(await carregarCurriculo(), {
    headers: { 'Cache-Control': 'public, max-age=300' },
  });
}
