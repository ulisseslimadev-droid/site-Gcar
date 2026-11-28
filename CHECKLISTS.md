# G-Car Mecânica Automotiva — Checklists do projeto

## 1. Informações que a G-Car precisa confirmar

| Item | Situação atual no site | Onde alterar |
|---|---|---|
| **Domínio** | `DOMINIO-DA-GCAR.com.br` (placeholder) | `index.html` (canonical, Open Graph, Schema), `robots.txt`, `sitemap.xml` |
| **WhatsApp** | Não confirmado. Site usa telefone; formulário gera mensagem para copiar + botão "Ligar" | `js/script.js` → `BUSINESS.whatsapp` (ao preencher, ativa botão flutuante, barra "WhatsApp" e envio do formulário direto) |
| **Telefone** | (84) 98127-2331 — confere com a placa da fachada | `js/script.js` → `BUSINESS.phoneDisplay` / `phoneRaw` |
| **Endereço oficial** | Só "Cajupiranga — Parnamirim/RN" | `BUSINESS.address` + Schema (`streetAddress`, `postalCode`) |
| **Link Google Maps** | Busca temporária pelo nome da empresa | `BUSINESS.mapsUrl` + `src` do iframe em `#localizacao` |
| **Geocoordenadas** | Não usadas | Schema `geo`, somente se vierem do link oficial |
| **Horários** | Seg–sex 08h–18h · Sáb 08h–12h · Dom fechado (fonte pública) | `index.html` (#localizacao e footer). Após confirmar: `BUSINESS.hoursConfirmed = true` e `openingHoursSpecification` no Schema |
| **Serviços** | 8 serviços lidos no painel "SERVIÇOS" da fachada: suspensão, freio, troca de óleo, arrefecimento, motor, embreagem, injeção eletrônica, troca de fluido de transmissão automática | Seção `#servicos`, FAQ e Schema. Conferir se a lista está completa e atual |
| **Serviços dos Destaques do Instagram** | Não analisados (o Instagram não pôde ser acessado) | Duplicar um `<article class="service">` |
| **Diagnóstico / scanner** | Seção pronta, **oculta** | Remover `hidden` de `#diagnostico` após confirmar |
| Formas de pagamento | Não exibidas | — |
| Garantia | Não exibida | Card em `#porque` |
| Marcas atendidas | Nenhuma marca citada | — |
| Equipe | "Nome a confirmar" | `#equipe` |
| Avaliações | Seção pronta, **oculta** (sem avaliações reais) | `#avaliacoes` |
| Benefícios extras | Só os 4 factuais | `#porque` |
| Textos do "Como funciona" | Redigidos de forma neutra — validar com a G-Car | `#como-funciona` |
| Política de privacidade | Não existe ainda | Criar página e linkar no formulário/footer |
| Google Analytics / GTM | Espaço reservado, sem ID | `<head>` do `index.html` |

## 2. Checklist de fotos

✅ = já inserida · ⬜ = falta

| Seção | Arquivo | Situação |
|---|---|---|
| Hero | `hero/gcar-hero.webp` (1920×1080) | ⬜ hoje usa a fachada |
| Fachada | `fachada/fachada-gcar-01.webp` | ✅ foto própria (nov/2026) |
| Serviços (8) | `servicos/*.webp` | ✅ |
| Mecânica | `mecanica/mecanica-gcar.webp` (1200×1500), `mecanica-02.webp`, `mecanica-03.webp` (800×800) | ⬜ 3 fotos |
| Flex / Diesel | `flex/flex-gcar.webp`, `diesel/diesel-gcar.webp` | ✅ |
| Nacional / Importado | `nacionais/nacional-01.webp`, `importados/importado-01.webp` | ✅ |
| Peças / Lubrificantes | `pecas/pecas-gcar.webp`, `lubrificantes/lubrificantes-gcar.webp` | ✅ |
| Instagram (3) | `instagram/instagram-01…03.webp` | ✅ (fotos reais da G-Car) |
| Social | `social/gcar-og.jpg` | ✅ |
| Logo vetorial | `logo/logo-gcar.svg` | ⬜ pedir o arquivo original |

**Atenção a direitos de imagem:** as fotos de serviços, carros, peças e lubrificante parecem ser de bancos de imagem / sites de terceiros (uma tinha marca d'água "Óleocerto", que foi cortada; a do Onix tem a placa "Auto Esporte"; a do lubrificante mostra a marca Mobil). Antes de publicar, confirmar que podem ser usadas ou trocá-las por fotos próprias da oficina.

## 3. Pós-publicação (Google)

1. Publicar o site
2. Conectar o domínio
3. Cadastrar no Google Search Console
4. Verificar a propriedade
5. Enviar `/sitemap.xml`
6. Inspecionar a URL
7. Solicitar indexação
8. Acompanhar a indexação
9. Verificar Core Web Vitals
10. Corrigir erros detectados

**Google Business Profile:** nome, endereço, telefone, horários e site precisam ser idênticos aos do site (NAP).

**Atualizar `sitemap.xml`** (`lastmod`) na data real da publicação.


## 4. Atualização de 04/11/2026

Feito:
- WhatsApp ativo: `wa.me/5584981272331` (botão flutuante, barra mobile, formulário, localização, CTA final, rodapé, FAQ)
- Horários: seg–sex 08h–18h · **sábado e domingo fechado** (confere com o perfil do Google). Selo "Aberto/Fechado agora" ligado
- Seção **Avaliar no Google** (`#avaliar`) com botão e QR Code → `search.google.com/local/writereview?placeid=ChIJGUzVUNNXsgcRoW6_GPL3WWA`
- Sinais: luzes (injeção, combustível, freio, óleo, ABS, estabilidade), barulhos (freio, suspensão, troca de óleo, desconfortável) e texto curto nos demais
- Manutenção preditiva adicionada ao lado da preventiva e da corretiva
- Serviços novos: filtros, correia dentada, análise de bateria. Todas as fotos de serviço trocadas por fotos da G-Car
- Fotos da seção Mecânica, Lubrificantes e Antes e depois (freio a tambor) inseridas

Falta:
- [ ] Fotos de **aditivos** e de **baterias** para a seção de produtos
- [ ] Texto da **política da empresa** (nova seção)
- [ ] Endereço: o perfil do Google mostra "Estr. p/ Pium, 149 — Cajupiranga, Parnamirim/RN, 59156-400". Confirmar com a G-Car e preencher `BUSINESS.address` + Schema
- [ ] Fotos da seção Mecânica vieram pequenas (~250 px): se possível, enviar versões maiores
- [ ] Seção Diagnóstico ainda oculta: agora existe foto do scanner (`mecanica/mecanica-02.webp`); decidir se exibe
