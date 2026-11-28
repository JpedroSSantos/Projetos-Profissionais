// src/pages/api/curriculo.ts
export const prerender = false;

export async function GET() {
  const curriculo = {
    nome: "João G.",
    cargo: "CloudOps & Cloud Architect",
    resumo: "Profissional focado em automação de infraestrutura, arquitetura em cloud e confiabilidade de sistemas.",
    experiencias: [
      {
        empresa: "Empresa Exemplo",
        periodo: "2024 - Presente",
        cargo: "Cloud Architect",
        descricao: "Desenho e implementação de arquiteturas em AWS com foco em escalabilidade e custo.",
        tecnologias: ["AWS", "Terraform", "Kubernetes"]
      }
    ],
    skills: {
      cloud: ["AWS", "GCP", "Azure"],
      devops: ["Docker", "Kubernetes", "Terraform", "GitHub Actions"],
      observabilidade: ["Prometheus", "Grafana"]
    }
  };

  return new Response(JSON.stringify(curriculo), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=300"
    }
  });
}
