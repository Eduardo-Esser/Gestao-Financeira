<<<<<<< HEAD
# Gestão Financeira Completa

Aplicativo web de **finanças pessoais** para controlar receitas, despesas, investimentos, orçamentos, metas e recorrências — tudo no navegador, sem backend obrigatório.

> Feito para uso diário: lançar um gasto em segundos, ver a saúde do mês e exportar um backup quando precisar.

[Recursos](#recursos) · [Como usar](#como-usar) · [Estrutura](#estrutura-do-projeto) · [Dados](#persistência-de-dados) · [Atalhos](#atalhos)

---

## Sobre

O app reúne, em uma única tela, o ciclo completo de gestão financeira:

1. **Registrar** transações (receita, despesa ou investimento)
2. **Acompanhar** saldo, orçamento e metas
3. **Antecipar** vencimentos, gastos anormais e o fechamento do mês
4. **Exportar** backup JSON ou planilha Excel

Os dados ficam no `localStorage` do navegador. Não é necessário servidor, conta ou internet depois que as bibliotecas CDN já foram carregadas.

---

## Recursos

### Visão geral

| Área | O que faz |
| --- | --- |
| **Dashboard** | Score de saúde financeira, cards de saldo/receitas/despesas/investimentos, gráficos e insights do mês |
| **Transações** | CRUD completo, busca, filtros, ordenação e modo compacto |
| **Calendário** | Mapa do mês com lançamentos por dia e modal do dia |
| **Orçamento** | Limite por categoria, barra de uso e alerta de estouro |
| **Metas** | Cofrinhos com prazo, progresso e depósitos |
| **Recorrentes** | Contas fixas (aluguel, streaming, etc.) com dia de vencimento |
| **Resumo anual** | Totais do ano, comparativo mensal e detalhamento por mês |
| **Meses** | Criar, selecionar e excluir períodos |
| **Progresso do mês** | Ampulheta animada do tempo (mensal, semanal ou data-alvo) |

### Inteligência e alertas

- **Categorização automática** a partir da descrição (`Supermercado` → Alimentação, `Uber` → Transporte, etc.)
- **Detecção de duplicata** no mesmo dia, valor e tipo
- **Previsão de gastos** até o fim do mês
- **Alerta de gasto anormal** (categoria > 150% da média recente)
- **Dicas de economia** com base na taxa de poupança e no maior gasto
- **Notificações do navegador** para vencimentos próximos
- **Alertas de metas** com prazo se aproximando

### Mobile e PWA

- Navegação inferior no celular
- Botão flutuante (FAB) para nova transação no desktop
- Pull to refresh
- Swipe na transação (editar / excluir)
- Menu de contexto com long-press
- Service Worker para uso offline básico
- Manifest PWA (adicionar à tela inicial)

### Exportação

- **Backup JSON** completo (estado da aplicação)
- **Restaurar** a partir de um arquivo `.json`
- **Exportar XLSX** com abas de dashboard, metas, orçamentos e transações por mês

---

## Tecnologias

| Camada | Tecnologia |
| --- | --- |
| Interface | HTML5 + CSS3 (variáveis, tema claro/escuro) |
| Lógica | JavaScript vanilla (sem framework) |
| Gráficos | [Chart.js](https://www.chartjs.org/) 4.x |
| Planilhas | [SheetJS](https://sheetjs.com/) (XLSX) |
| Ícones | Font Awesome 6 |
| Fonte | Inter (Google Fonts) |
| Persistência | `localStorage` |
| E-mail (opcional) | EmailJS |

Não há build, bundler nem dependências npm. Basta abrir o `index.html`.

---

## Estrutura do projeto

```text
.
├── index.html      # Markup, abas, modais e PWA
├── style.css       # Tema, layout, componentes e mobile
├── function.js     # Estado, cálculos, UI e exportação
└── README.md
```

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Shell da aplicação: header, abas, dashboard, calendário, modais e bottom nav |
| `style.css` | Design system (`:root` / `[data-theme="dark"]`), cards, gráficos, calendário, PWA |
| `function.js` | Estado (`appState`), CRUD, score, gráficos, backup, IA local e gestos mobile |

---

## Como usar

### Abrir o app

Opção 1 — arquivo local:

```bash
# clone ou copie os três arquivos para uma pasta
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows
```

Opção 2 — servidor estático (recomendado para PWA e `localStorage` estável):

```bash
npx serve .
# ou
python3 -m http.server 8080
```

Depois acesse o endereço indicado no terminal.

### Primeiro uso

Na primeira visita o app carrega **dados de demonstração** (jan–abr/2024): salário, aluguel, supermercado, investimentos e duas metas. Tudo pode ser apagado em **Meses → Limpar Tudo** ou no rodapé.

### Fluxo típico do mês

1. Ajuste o mês no seletor do topo (ou crie um novo em **Meses**)
2. Lance receitas, despesas e investimentos (**+** ou `Ctrl+N`)
3. Defina limites em **Orçamento**
4. Aplique as contas fixas em **Recorrentes → Aplicar ao Mês**
5. Deposite nas **Metas**
6. Exporte um backup JSON no fim do mês

---

## Persistência de dados

Tudo é salvo no navegador, com debounce de 100 ms:

| Chave | Conteúdo |
| --- | --- |
| `financial_app_complete` | Transações, orçamentos, metas, recorrências, tema e mês atual |
| `email_config` | E-mails, janela de alerta e credenciais EmailJS |
| `compactMode` | Preferência da lista compacta |
| `last_backup_date` | Data do último backup |

> Trocar de navegador, limpar o cache ou usar aba anônima apaga os dados. Faça backup JSON com frequência.

Formato do backup:

```json
{
  "version": "3.0",
  "exportDate": "2026-08-29T00:00:00.000Z",
  "appName": "Gestão Financeira Completa",
  "owner": "Eduardo Esser",
  "data": { }
}
=======
# Sistema de Gestão Financeira

Projeto de gestão financeira desenvolvido para organizar entradas e saídas financeiras do mês, apresentando os dados por meio de dashboards, gráficos e indicadores visuais.

A aplicação foi desenvolvida utilizando:

* HTML
* CSS
* JavaScript

---

# Funcionalidades

## Dashboard

Tela principal com:

* saldo total;
* receitas;
* despesas;
* gráficos;
* indicadores financeiros;
* resumo geral do mês.

---

## Transações

Área para gerenciar entradas e saídas financeiras.

Permite:

* adicionar transações;
* remover transações;
* categorizar movimentações.

Exemplos:

* alimentação;
* salário;
* lazer;
* transporte.

---

## Calendário

Visualização dos dias do mês em formato de calendário.

---

## Orçamento

Permite definir limites de gastos por categoria e acompanhar os valores utilizados no mês.

---

## Metas

Sistema para criação de metas financeiras com:

* valor;
* prazo;
* acompanhamento do progresso.

---

## Recorrentes

Criação de despesas fixas mensais, como:

* aluguel;
* internet;
* transporte;
* assinaturas.

---

## Resumo Anual

Visualização do desempenho financeiro anual através de gráficos e indicadores.

---

## Meses

Resumo rápido dos valores mensais e histórico financeiro.

---

## Progresso do Mês

Acompanhamento do progresso mensal e semanal com:

* animações;
* indicadores;
* contagem regressiva personalizada.

---

# Recursos Extras

* tema dark/light;
* relógio em tempo real;
* separação por mês, semana e ano;
* troca de meses;
* gráficos interativos;
* dashboards modernos.

---

# Exportação e Backup

A aplicação possui:

* exportação em XLSX;
* backup em JSON;
* restauração de dados via JSON.

---

# Armazenamento

Os dados são armazenados utilizando:

```txt id="h9wuv9"
localStorage
>>>>>>> 8276a656bc640028e618020ae3a7b0c5fa3b979d
```

---

<<<<<<< HEAD
## Modelo de dados

### Transação

```js
{
  id: 1,
  descricao: "Supermercado",
  valor: 450,
  data: "2024-04-08",       // YYYY-MM-DD
  categoria: "Alimentação",
  tipo: "despesa",          // receita | despesa | investimento
  nota: null
}
```

As transações são agrupadas por mês (`"2024-04"`) em `appState.transactions`.

### Categorias

| Categoria | Uso | Cor |
| --- | --- | --- |
| Moradia | Aluguel, condomínio, contas da casa | Azul |
| Alimentação | Mercado, restaurante, delivery | Verde |
| Transporte | Combustível, Uber, pedágio | Âmbar |
| Lazer | Streaming, cinema, viagens | Roxo |
| Outros | Farmácia, saúde, demais gastos | Rosa |
| Investimentos | Tesouro, ações, etc. | Ciano |
| Receita | Salário, freelance | Verde |

### Score de saúde financeira (0–100)

| Fator | Peso | Critério alto |
| --- | --- | --- |
| Taxa de poupança | 40 | ≥ 30% da receita |
| Investimentos | 25 | ≥ 15% da receita |
| Orçamento | 35 | Nenhuma categoria estourada |

Faixas: **Excelente** (≥ 80) · **Bom** (≥ 60) · **Atenção** (≥ 40) · **Crítico** (< 40).

Fórmula do saldo do período:

```text
saldo = receitas − despesas − investimentos
poupanca% = saldo / receitas
```

---

## Atalhos

| Atalho | Ação |
| --- | --- |
| `Ctrl` + `N` | Nova transação |
| `Esc` | Fecha modal / menu de contexto |

No celular: **swipe para a esquerda** exclui, **long-press** abre o menu (editar, duplicar, excluir).

---

## Temas e períodos

- **Tema claro / escuro** — botão de lua/sol no header; a preferência é persistida
- **Mensal / semanal / anual** — os cards de estatística agregam o recorte escolhido
- Relógio compacto no header (horas, minutos e segundos com anéis de progresso)

---

## Configuração opcional de e-mail

O app pode avisar vencimentos por e-mail via [EmailJS](https://www.emailjs.com/). Preencha:

- Service ID
- Template ID
- Public Key
- E-mail pessoal (e, se quiser, corporativo)
- Janela de alerta em dias (padrão: 3)

Sem essas credenciais, os alertas continuam visíveis na interface e, se autorizado, nas notificações do navegador.

---

## Requisitos

- Navegador moderno (Chrome, Edge, Firefox, Safari)
- JavaScript habilitado
- Conexão na primeira carga (CDNs: fontes, ícones, Chart.js, SheetJS)

---

## Personalização rápida

No topo de `function.js`:

```js
const categoriasConfig = {
  'Moradia':      { cor: '#3b82f6', icone: 'fa-home' },
  'Alimentação':  { cor: '#10b981', icone: 'fa-utensils' },
  // ...
};
```

Limites padrão de orçamento e metas de exemplo também ficam em `appState`.

---

## Licença

Uso pessoal. Adapte livremente para o seu controle financeiro.

---

**Gestão Financeira Completa** · Eduardo Esser
=======
# Extras

* botão flutuante para adicionar transações;
* opção para limpar todos os dados;
* interface responsiva;
* foco em organização financeira.

---

# Objetivo do Projeto

Projeto desenvolvido com foco em:

* aprendizado;
* prática em desenvolvimento web;
* dashboards financeiros;
* experiência do usuário;
* evolução como desenvolvedor frontend.

---

# Futuras Implementações

Planejamento futuro para:

* banco de dados;
* autenticação;
* integração com Supabase;
* sincronização online;
* versão mobile/PWA.
>>>>>>> 8276a656bc640028e618020ae3a7b0c5fa3b979d
