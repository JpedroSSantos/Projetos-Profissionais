---
nome: "Escola Tech — Modernização da infraestrutura na AWS"
resumo: "Estudo de arquitetura para sustentar picos de matrícula com aplicação em duas zonas de disponibilidade, escala automática e controle do custo inicial."
tecnologias: ["Amazon VPC", "Route 53", "CloudFront", "Amazon S3", "Application Load Balancer", "Amazon EC2", "EC2 Auto Scaling", "Amazon RDS"]
imagem: "/portfolio/escola-tech-arquitetura.webp"
diagramaAlt: "Diagrama da Escola Tech: Route 53 e CloudFront distribuem conteúdo entre S3 privado e ALB, com EC2 em duas zonas e RDS Single-AZ."
resultado: "Aplicação em 2 zonas · escala de 2 a 4 instâncias"
ordem: 0
---

## Contexto

Em períodos de matrícula, as campanhas da Escola Tech geravam picos de acesso que superavam a capacidade do servidor local. O estudo, apresentado em agosto de 2026, propõe migrar o site institucional e a página de matrículas para a AWS, com capacidade elástica e redundância na camada de aplicação.

## Arquitetura proposta

- **Entrada e distribuição.** O Route 53 direciona o domínio ao CloudFront. A distribuição usa HTTPS e separa dois caminhos. O conteúdo estático vem de um bucket S3 privado via Origin Access Control (OAC). As requisições dinâmicas seguem para um Application Load Balancer (ALB).
- **Rede e aplicação.** A VPC distribui sub-redes públicas, privadas de aplicação e privadas de dados em duas zonas de disponibilidade. O ALB fica nas sub-redes públicas e encaminha tráfego somente para instâncias EC2 saudáveis nas sub-redes privadas.
- **Elasticidade.** O Auto Scaling Group parte de duas instâncias Graviton `t4g.micro`, uma por zona, e pode chegar a quatro. A política de Target Tracking usa CPU média de 50% como alvo.
- **Dados e segurança.** O Amazon RDS para MySQL fica em rede privada e recebe conexões apenas da camada de aplicação. O desenho restringe o acesso ao ALB pela lista gerenciada de prefixos do CloudFront e prevê VPC Endpoints para acesso privado a serviços AWS.

## Custo inicial e risco aceito

A primeira fase propõe RDS Single-AZ para controlar o custo inicial. A aplicação tem redundância entre zonas, e o banco continua sendo o principal ponto único de falha. A estimativa da apresentação foi de cerca de **US$ 45 por mês**. É uma referência de planejamento, sujeita à região, ao volume de tráfego e à validação no AWS Pricing Calculator.

## Próxima fase

A evolução prevê migrar o banco para RDS Multi-AZ, avaliar AWS WAF, versionar a infraestrutura com IaC e recalibrar os limites de escala conforme medições de tráfego.
