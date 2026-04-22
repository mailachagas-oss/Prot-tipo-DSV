import React, { useMemo, useState } from "react";
import Login from "./Login";

const stakeholders = [
  {
    id: 1,
    nome: "Maila Fernandes",
    cargo: "Secretária",
    instituicao: "Secretaria de Segurança Pública de São Bernardo do Campo",
    tipo: "Município",
    municipio: "São Bernardo do Campo",
    endereco: "Paço Municipal nº 31",
    email: "maila.fernandes@saobernardo.sp.gov.br",
    telefone: "(11) 97845-4545",
    projetos: ["Programa Respeito à Vida", "Direção Segura", "Campanha de Educação no Trânsito"],
    ultimaInteracao: "15/04/2026",
    status: "Engajado",
    pendencias: 2,
  },
  {
    id: 2,
    nome: "Ana Souza",
    cargo: "Coordenadora de Mobilidade",
    instituicao: "Prefeitura de Campinas",
    tipo: "Município",
    municipio: "Campinas",
    endereco: "Av. Anchieta, 200",
    email: "ana.souza@campinas.sp.gov.br",
    telefone: "(19) 99999-1111",
    projetos: ["Plano de Segurança Viária", "Oficina Regional"],
    ultimaInteracao: "12/04/2026",
    status: "Em acompanhamento",
    pendencias: 1,
  },
  {
    id: 3,
    nome: "Carlos Mendes",
    cargo: "Representante Institucional",
    instituicao: "ONSV",
    tipo: "OSC",
    municipio: "São Paulo",
    endereco: "Rua Augusta, 1200",
    email: "c.mendes@onsv.org.br",
    telefone: "(11) 98888-2222",
    projetos: ["Parceria Institucional", "Capacitação"],
    ultimaInteracao: "10/04/2026",
    status: "Acompanhar",
    pendencias: 1,
  },
  {
    id: 4,
    nome: "Juliana Lima",
    cargo: "Assessora Técnica",
    instituicao: "SES-SP",
    tipo: "Estado",
    municipio: "São Paulo",
    endereco: "Av. Dr. Enéas Carvalho de Aguiar, 188",
    email: "juliana.lima@saude.sp.gov.br",
    telefone: "(11) 97777-3333",
    projetos: ["PrAvida", "Dados Estratégicos"],
    ultimaInteracao: "08/04/2026",
    status: "Sem pendência",
    pendencias: 0,
  },
];

const municipios = [
  {
    id: 1,
    nome: "São Bernardo do Campo",
    regiao: "Grande São Paulo",
    codigoIbge: "3548708",
    sistran: "Integrado",
    snt: "Vinculado",
    convenio: "Ativo",
    projetos: ["Respeito à Vida", "Direção Segura", "Campanha Educativa"],
    capacitacoes: 4,
    pendencias: 2,
    status: "Em acompanhamento",
    ultimaReuniao: "15/04/2026",
  },
  {
    id: 2,
    nome: "Campinas",
    regiao: "Região Administrativa de Campinas",
    codigoIbge: "3509502",
    sistran: "Integrado",
    snt: "Vinculado",
    convenio: "Ativo",
    projetos: ["Plano de Segurança Viária", "Oficina Regional"],
    capacitacoes: 3,
    pendencias: 1,
    status: "Estável",
    ultimaReuniao: "12/04/2026",
  },
  {
    id: 3,
    nome: "Sorocaba",
    regiao: "Região Administrativa de Sorocaba",
    codigoIbge: "3552205",
    sistran: "Parcial",
    snt: "Vinculado",
    convenio: "Em análise",
    projetos: ["Direção Segura", "Capacitação em Fiscalização"],
    capacitacoes: 1,
    pendencias: 3,
    status: "Atenção",
    ultimaReuniao: "05/04/2026",
  },
  {
    id: 4,
    nome: "São Paulo",
    regiao: "Região Metropolitana de São Paulo",
    codigoIbge: "3550308",
    sistran: "Integrado",
    snt: "Vinculado",
    convenio: "Ativo",
    projetos: ["PrAvida", "Dados Estratégicos", "Capacitação"],
    capacitacoes: 5,
    pendencias: 1,
    status: "Estável",
    ultimaReuniao: "10/04/2026",
  },
];

const interacoes = [
  {
    id: 1,
    data: "15/04/2026",
    tipo: "Reunião",
    municipio: "São Bernardo do Campo",
    instituicao: "Secretaria de Segurança Pública de São Bernardo do Campo",
    pessoas: ["Maila Fernandes", "Equipe DIST", "Representante da DSV"],
    tema: "Programa Respeito à Vida",
    encaminhamento: "Validar cronograma da campanha.",
    status: "Concluído",
  },
  {
    id: 2,
    data: "12/04/2026",
    tipo: "E-mail",
    municipio: "Campinas",
    instituicao: "Prefeitura de Campinas",
    pessoas: ["Ana Souza", "Equipe DIST"],
    tema: "Oficina Regional",
    encaminhamento: "Aguardar confirmação de participantes.",
    status: "Em aberto",
  },
  {
    id: 3,
    data: "10/04/2026",
    tipo: "Evento",
    municipio: "São Paulo",
    instituicao: "SES-SP",
    pessoas: ["Juliana Lima", "Equipe DSV", "Equipe DIST"],
    tema: "Capacitação em Segurança Viária",
    encaminhamento: "Mapear novos municípios.",
    status: "Concluído",
  },
  {
    id: 4,
    data: "08/04/2026",
    tipo: "Ligação",
    municipio: "Sorocaba",
    instituicao: "Prefeitura de Sorocaba",
    pessoas: ["Marcos Vieira", "Equipe DIST"],
    tema: "Convênio municipal",
    encaminhamento: "Reenviar documentação.",
    status: "Pendente",
  },
  {
    id: 5,
    data: "03/04/2026",
    tipo: "Reunião",
    municipio: "São Bernardo do Campo",
    instituicao: "Secretaria de Segurança Pública de São Bernardo do Campo",
    pessoas: ["Maila Fernandes", "Coordenadoria Geral de Segurança Viária"],
    tema: "Direção Segura",
    encaminhamento: "Formalizar proposta de adesão.",
    status: "Concluído",
  },
];

const pendencias = [
  {
    id: 1,
    municipio: "Sorocaba",
    acao: "Aguardar retorno sobre convênio",
    registradoPor: "Ana Paula - DIST",
    responsavel: "Marcos Vieira",
    prazo: "22/04/2026",
    status: "Em aberto",
  },
  {
    id: 2,
    municipio: "Campinas",
    acao: "Confirmar presença em oficina regional",
    registradoPor: "Carlos Nunes - DSV",
    responsavel: "Ana Souza",
    prazo: "25/04/2026",
    status: "Em andamento",
  },
  {
    id: 3,
    municipio: "São Bernardo do Campo",
    acao: "Enviar minuta da campanha",
    registradoPor: "Maila Fernandes",
    responsavel: "Equipe DIST",
    prazo: "24/04/2026",
    status: "Pendente",
  },
];

const notificacoes = [
  {
    id: 1,
    titulo: "Pendência próxima do vencimento",
    detalhe: "Enviar minuta da campanha vence em 24/04/2026.",
  },
  {
    id: 2,
    titulo: "Acompanhamento necessário",
    detalhe: "Convênio de Sorocaba aguarda retorno até 22/04/2026.",
  },
];

const indicadores = [
  { titulo: "Stakeholders", valor: "248" },
  { titulo: "Municípios", valor: "83" },
  { titulo: "Pendências", valor: "17" },
  { titulo: "Interações Semanal", valor: "126" },
];

const paineis = [
  { titulo: "Território mais Engajado", valor: "Grande ABC" },
  { titulo: "Contato Sem Interações Recente", valor: "12" },
  { titulo: "Projetos com Maior Adesão", valor: "Respeito à Vida" },
  { titulo: "Instituições mais Acionadas", valor: "Prefeituras" },
];

export default function App() {
  const [logado, setLogado] = useState(false);
  const [tela, setTela] = useState("painel");
  const [buscaStakeholder, setBuscaStakeholder] = useState("");
  const [buscaMunicipio, setBuscaMunicipio] = useState("");
  const [mostrarNotificacoes, setMostrarNotificacoes] = useState(false);
  const [mostrarResumoInteracoes, setMostrarResumoInteracoes] = useState(false);
  const [municipioTimeline, setMunicipioTimeline] = useState("São Bernardo do Campo");

  const stakeholdersFiltrados = useMemo(() => {
    return stakeholders.filter((item) =>
      [item.nome, item.instituicao, item.municipio, item.tipo, item.cargo]
        .join(" ")
        .toLowerCase()
        .includes(buscaStakeholder.toLowerCase())
    );
  }, [buscaStakeholder]);

  const municipiosFiltrados = useMemo(() => {
    return municipios.filter((item) =>
      [item.nome, item.regiao, item.convenio, item.sistran, item.projetos.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(buscaMunicipio.toLowerCase())
    );
  }, [buscaMunicipio]);

  const timelineFiltrada = useMemo(() => {
    return interacoes.filter((item) => item.municipio === municipioTimeline);
  }, [municipioTimeline]);

  if (!logado) {
    return <Login onLogin={() => setLogado(true)} />;
  }

  return (
    <div style={styles.app}>
      <aside style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <div style={styles.logoContainer}>
            <div style={styles.logoBox}>DSV</div>
            <p style={styles.logoDescription}>Diretoria de Segurança Viária</p>
          </div>
          <div>
            <h2 style={styles.sidebarTitle}>Relacionamento Institucional</h2>
          </div>
        </div>

        <button style={menuButton(tela === "painel")} onClick={() => setTela("painel")}>
          Painel Estratégico
        </button>
        <button style={menuButton(tela === "municipios")} onClick={() => setTela("municipios")}>
          Municípios
        </button>
        <button style={menuButton(tela === "stakeholders")} onClick={() => setTela("stakeholders")}>
          Stakeholders
        </button>
        <button style={menuButton(tela === "interacoes")} onClick={() => setTela("interacoes")}>
          Interações
        </button>
        <button style={menuButton(tela === "pendencias")} onClick={() => setTela("pendencias")}>
          Pendências
        </button>
        <button style={menuButton(tela === "indicadores")} onClick={() => setTela("indicadores")}>
          Indicadores
        </button>

        <div style={styles.sidebarFooter}>
          Navegue pelas telas para validar estrutura, filtros e fluxo de trabalho.
        </div>
      </aside>

      <main style={styles.main}>
        <div style={styles.topBar}>
          <div>
            <p style={styles.topBarLabel}>Bem-vinda</p>
            <h1 style={styles.topBarTitle}>Gestão de Relacionamento Institucional</h1>
          </div>

          <div style={styles.topBarActions}>
            <button
              style={styles.notificationButton}
              onClick={() => setMostrarNotificacoes((v) => !v)}
            >
              🔔
              <span style={styles.notificationBadge}>{notificacoes.length}</span>
            </button>
            {mostrarNotificacoes && (
              <div style={styles.notificationPopover}>
                {notificacoes.map((item) => (
                  <div key={item.id} style={styles.notificationItem}>
                    <p style={styles.notificationItemTitle}>{item.titulo}</p>
                    <p style={styles.notificationItemText}>{item.detalhe}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {tela === "painel" && (
          <div>
            <SectionTitle titulo="Painel Estratégico" subtitulo="Visão resumida da operação." />

            <div style={styles.cardGridCompact}>
              {indicadores.map((item) => (
                <InfoCard key={item.titulo} titulo={item.titulo} valor={item.valor} />
              ))}
            </div>

            <div style={styles.cardGridCompact}>
              {paineis.map((item) => (
                <PanelPreview key={item.titulo} titulo={item.titulo} valor={item.valor} />
              ))}
              <MacroMunicipioCard />
            </div>

            <div style={styles.panelRowCompact}>
              <div style={styles.iconPanel}>
                <div style={styles.iconCircleSmall}>🗂️</div>
                <div>
                  <p style={styles.iconPanelTitle}>Pendências prioritárias</p>
                  <p style={styles.iconPanelText}>3 itens críticos em acompanhamento.</p>
                </div>
              </div>

              <button
                style={styles.iconPanelButton}
                onClick={() => setMostrarResumoInteracoes((v) => !v)}
              >
                <span style={styles.iconCircleSmall}>💬</span>
                <span>Últimas interações</span>
              </button>
            </div>

            {mostrarResumoInteracoes && (
              <div style={styles.compactListPanel}>
                {interacoes.slice(0, 3).map((item) => (
                  <div key={item.id} style={styles.compactListItem}>
                    <div>
                      <p style={styles.itemMeta}>
                        {item.data} • {item.tipo}
                      </p>
                      <p style={styles.itemTitle}>{item.tema}</p>
                    </div>
                    <StatusBadge status={item.status} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tela === "municipios" && (
          <div>
            <SectionTitle titulo="Municípios" subtitulo="Visão consolidada por município." />

            <div style={styles.filterBar}>
              <input
                style={styles.input}
                placeholder="Buscar por município, região, convênio ou SISTRAN"
                value={buscaMunicipio}
                onChange={(e) => setBuscaMunicipio(e.target.value)}
              />
              <button style={styles.secondaryButton}>Filtros</button>
              <button style={styles.primaryButton}>Novo município</button>
            </div>

            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Município</th>
                    <th style={styles.th}>Região</th>
                    <th style={styles.th}>SISTRAN</th>
                    <th style={styles.th}>Convênio</th>
                    <th style={styles.th}>Projetos</th>
                    <th style={styles.th}>Pendências</th>
                    <th style={styles.th}>Última reunião</th>
                    <th style={styles.th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {municipiosFiltrados.map((item) => (
                    <tr key={item.id}>
                      <td style={styles.td}>{item.nome}</td>
                      <td style={styles.td}>{item.regiao}</td>
                      <td style={styles.td}>{item.sistran}</td>
                      <td style={styles.td}>{item.convenio}</td>
                      <td style={styles.td}>{item.projetos.join(", ")}</td>
                      <td style={styles.td}>{item.pendencias}</td>
                      <td style={styles.td}>{item.ultimaReuniao}</td>
                      <td style={styles.td}>
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tela === "stakeholders" && (
          <div>
            <SectionTitle
              titulo="Stakeholders"
              subtitulo="Cadastro centralizado de contatos institucionais."
            />

            <div style={styles.filterBar}>
              <input
                style={styles.input}
                placeholder="Buscar por nome, instituição, município ou tipo"
                value={buscaStakeholder}
                onChange={(e) => setBuscaStakeholder(e.target.value)}
              />
              <button style={styles.secondaryButton}>Filtros</button>
              <button style={styles.primaryButton}>Novo stakeholder</button>
            </div>

            <div style={styles.formPanel}>
              <h3 style={styles.panelTitle}>Registrar novo contato</h3>
              <div style={styles.formGridResponsive}>
                <input style={styles.input} defaultValue="Maila Fernandes" placeholder="Nome" />
                <input style={styles.input} defaultValue="Secretária" placeholder="Cargo" />
                <input
                  style={styles.input}
                  defaultValue="Secretaria de Segurança Pública de São Bernardo do Campo"
                  placeholder="Instituição"
                />
                <input
                  style={styles.input}
                  defaultValue="São Bernardo do Campo"
                  placeholder="Município"
                />
                <input style={styles.input} defaultValue="Paço Municipal nº 31" placeholder="Endereço" />
                <input style={styles.input} defaultValue="(11) 97845-4545" placeholder="Telefone" />
                <input
                  style={styles.input}
                  defaultValue="maila.fernandes@saobernardo.sp.gov.br"
                  placeholder="E-mail"
                />
                <input
                  style={styles.input}
                  defaultValue="Programa Respeito à Vida, Direção Segura, Campanha de Educação no Trânsito"
                  placeholder="Projetos relacionados"
                />
              </div>
              <div style={styles.actionRow}>
                <button style={styles.secondaryButton}>Cancelar</button>
                <button style={styles.primaryButton}>Salvar contato</button>
              </div>
            </div>

            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Nome</th>
                    <th style={styles.th}>Instituição</th>
                    <th style={styles.th}>Município</th>
                    <th style={styles.th}>Contato</th>
                    <th style={styles.th}>Projetos</th>
                    <th style={styles.th}>Última interação</th>
                    <th style={styles.th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stakeholdersFiltrados.map((item) => (
                    <tr key={item.id}>
                      <td style={styles.td}>
                        <strong>{item.nome}</strong>
                        <div style={styles.cellSubtext}>{item.cargo}</div>
                      </td>
                      <td style={styles.td}>{item.instituicao}</td>
                      <td style={styles.td}>{item.municipio}</td>
                      <td style={styles.td}>
                        <div>{item.telefone}</div>
                        <div style={styles.cellSubtext}>{item.email}</div>
                      </td>
                      <td style={styles.td}>{item.projetos.join(", ")}</td>
                      <td style={styles.td}>{item.ultimaInteracao}</td>
                      <td style={styles.td}>
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tela === "interacoes" && (
          <div>
            <SectionTitle
              titulo="Interações"
              subtitulo="Registro completo e linha do tempo por município."
            />

            <div style={styles.twoColumnResponsive}>
              <div style={styles.panel}>
                <h3 style={styles.panelTitle}>Nova interação</h3>
                <div style={styles.formGridResponsive}>
                  <input style={styles.input} placeholder="Tipo de interação" />
                  <input style={styles.input} placeholder="Município / instituição" />
                  <input style={styles.input} placeholder="Pessoas envolvidas" />
                  <input style={styles.input} placeholder="Tema" />
                  <input style={styles.input} placeholder="Data" />
                  <textarea style={styles.textarea} placeholder="Descrição e encaminhamentos" />
                </div>
                <div style={styles.actionRow}>
                  <button style={styles.secondaryButton}>Salvar rascunho</button>
                  <button style={styles.primaryButton}>Registrar interação</button>
                </div>
              </div>

              <div style={styles.panel}>
                <div style={styles.panelHeader}>
                  <h3 style={styles.panelTitle}>Linha do tempo</h3>
                  <select
                    value={municipioTimeline}
                    onChange={(e) => setMunicipioTimeline(e.target.value)}
                    style={styles.select}
                  >
                    {municipios.map((item) => (
                      <option key={item.id} value={item.nome}>
                        {item.nome}
                      </option>
                    ))}
                  </select>
                </div>

                {timelineFiltrada.map((item) => (
                  <div key={item.id} style={styles.timelineItemLarge}>
                    <div style={styles.timelineDot}></div>
                    <div style={styles.timelineContent}>
                      <p style={styles.itemMeta}>
                        {item.data} • {item.tipo}
                      </p>
                      <p style={styles.itemTitle}>{item.tema}</p>
                      <p style={styles.itemText}>{item.instituicao}</p>
                      <p style={styles.itemText}>Pessoas: {item.pessoas.join(", ")}</p>
                    </div>
                    <StatusBadge status={item.status} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tela === "pendencias" && (
          <div>
            <SectionTitle
              titulo="Pendências e Follow-ups"
              subtitulo="Acompanhamento das ações abertas."
            />

            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Município</th>
                    <th style={styles.th}>Ação pendente</th>
                    <th style={styles.th}>Registrado por</th>
                    <th style={styles.th}>Responsável</th>
                    <th style={styles.th}>Prazo</th>
                    <th style={styles.th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {pendencias.map((item) => (
                    <tr key={item.id}>
                      <td style={styles.td}>{item.municipio}</td>
                      <td style={styles.td}>{item.acao}</td>
                      <td style={styles.td}>{item.registradoPor}</td>
                      <td style={styles.td}>{item.responsavel}</td>
                      <td style={styles.td}>{item.prazo}</td>
                      <td style={styles.td}>
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tela === "indicadores" && (
          <div>
            <SectionTitle titulo="Indicadores" subtitulo="Painéis fictícios para validação visual." />

            <div style={styles.cardGridCompact}>
              {paineis.map((item) => (
                <ReportCard key={item.titulo} titulo={item.titulo} destaque={item.valor} />
              ))}
              <MacroMunicipioCard />
            </div>

            <div style={styles.twoColumnResponsive}>
              <div style={styles.panel}>
                <h3 style={styles.panelTitle}>Engajamento por território</h3>
                <div style={styles.fakeChartRow}>
                  <span>Grande São Paulo</span>
                  <div style={{ ...styles.fakeBar, width: "88%" }}></div>
                </div>
                <div style={styles.fakeChartRow}>
                  <span>Campinas</span>
                  <div style={{ ...styles.fakeBar, width: "72%" }}></div>
                </div>
                <div style={styles.fakeChartRow}>
                  <span>Sorocaba</span>
                  <div style={{ ...styles.fakeBar, width: "54%" }}></div>
                </div>
                <div style={styles.fakeChartRow}>
                  <span>Baixada Santista</span>
                  <div style={{ ...styles.fakeBar, width: "39%" }}></div>
                </div>
              </div>

              <div style={styles.panel}>
                <h3 style={styles.panelTitle}>Pendências por instituição</h3>
                <div style={styles.fakeMetricCard}>
                  <strong>Prefeituras</strong>
                  <span>11</span>
                </div>
                <div style={styles.fakeMetricCard}>
                  <strong>Secretarias Estaduais</strong>
                  <span>4</span>
                </div>
                <div style={styles.fakeMetricCard}>
                  <strong>OSCs</strong>
                  <span>2</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function SectionTitle({ titulo, subtitulo }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h2 style={styles.pageTitle}>{titulo}</h2>
      <p style={styles.pageSubtitle}>{subtitulo}</p>
    </div>
  );
}

function InfoCard({ titulo, valor }) {
  return (
    <div style={styles.infoCard}>
      <p style={styles.infoCardTitle}>{titulo}</p>
      <h3 style={styles.infoCardValue}>{valor}</h3>
    </div>
  );
}

function PanelPreview({ titulo, valor }) {
  return (
    <div style={styles.reportCard}>
      <p style={styles.itemTitle}>{titulo}</p>
      <h3 style={styles.previewValueSmall}>{valor}</h3>
    </div>
  );
}

function ReportCard({ titulo, destaque }) {
  return (
    <div style={styles.reportCard}>
      <p style={styles.itemTitle}>{titulo}</p>
      <div style={styles.highlightPill}>{destaque}</div>
    </div>
  );
}

function MacroMunicipioCard() {
  return (
    <div style={styles.reportCard}>
      <p style={styles.itemTitle}>Visão macro por município</p>
      <select style={styles.selectFull} defaultValue="São Bernardo do Campo">
        <option>São Bernardo do Campo</option>
        <option>Campinas</option>
        <option>Sorocaba</option>
        <option>São Paulo</option>
      </select>
      <div style={styles.macroList}>
        <div style={styles.macroRow}>
          <span>Agendas realizadas</span>
          <strong>24</strong>
        </div>
        <div style={styles.macroRow}>
          <span>Contatos feitos</span>
          <strong>63</strong>
        </div>
        <div style={styles.macroRow}>
          <span>Retornos recebidos</span>
          <strong>31</strong>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  let bg = "#e2e8f0";
  let color = "#334155";

  if (["Engajado", "Concluído", "Estável", "Integrado", "Ativo"].includes(status)) {
    bg = "#dcfce7";
    color = "#166534";
  }
  if (["Acompanhar", "Em acompanhamento", "Em andamento", "Em análise"].includes(status)) {
    bg = "#fef3c7";
    color = "#92400e";
  }
  if (["Atenção", "Pendente", "Em aberto"].includes(status)) {
    bg = "#fee2e2";
    color = "#991b1b";
  }

  return (
    <span
      style={{
        background: bg,
        color,
        padding: "6px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      {status}
    </span>
  );
}

const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    background: "#f8fafc",
    color: "#0f172a",
    overflow: "hidden",
  },
  sidebar: {
    width: 280,
    minWidth: 280,
    background: "linear-gradient(180deg, #0f172a 0%, #172554 100%)",
    color: "#fff",
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    boxSizing: "border-box",
  },
  sidebarHeader: {
    display: "flex",
    alignItems: "flex-start",
    gap: 16,
    marginBottom: 24,
  },
  logoContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    minWidth: 80,
  },
  logoBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    background: "#2563eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    boxShadow: "0 8px 20px rgba(37,99,235,0.35)",
    flexShrink: 0,
  },
  logoDescription: {
    margin: 0,
    fontSize: 11,
    color: "#cbd5e1",
    textAlign: "center",
    lineHeight: 1.3,
  },
  sidebarTitle: {
    margin: 0,
    fontSize: 17,
    lineHeight: 1.2,
    color: "#ffffff",
  },
  sidebarSubtitle: {
    margin: "4px 0 0 0",
    fontSize: 12,
    color: "#cbd5e1",
  },
  sidebarFooter: {
    marginTop: "auto",
    padding: 16,
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 14,
    fontSize: 12,
    color: "#dbeafe",
    lineHeight: 1.6,
    background: "rgba(255,255,255,0.04)",
  },
  main: {
    flex: 1,
    padding: 28,
    boxSizing: "border-box",
    overflowY: "auto",
    overflowX: "hidden",
    minWidth: 0,
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
    marginBottom: 24,
    position: "relative",
  },
  topBarActions: {
    position: "relative",
    flexShrink: 0,
  },
  topBarLabel: {
    margin: 0,
    color: "#64748b",
    fontSize: 13,
  },
  topBarTitle: {
    margin: "6px 0 0 0",
    fontSize: 28,
    lineHeight: 1.1,
    color: "#0f172a",
  },
  notificationButton: {
    position: "relative",
    width: 44,
    height: 44,
    borderRadius: 12,
    border: "1px solid #dbeafe",
    background: "#ffffff",
    cursor: "pointer",
    fontSize: 18,
    boxShadow: "0 10px 25px rgba(15,23,42,0.06)",
  },
  notificationBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    borderRadius: 999,
    background: "#ef4444",
    color: "#fff",
    fontSize: 11,
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 5px",
  },
  notificationPopover: {
    position: "absolute",
    top: 52,
    right: 0,
    width: 320,
    background: "#fff",
    border: "1px solid #dbeafe",
    borderRadius: 16,
    padding: 12,
    boxShadow: "0 18px 40px rgba(15,23,42,0.12)",
    zIndex: 20,
  },
  notificationItem: {
    padding: 12,
    borderBottom: "1px solid #eef2f7",
  },
  notificationItemTitle: {
    margin: 0,
    fontWeight: 700,
    fontSize: 14,
    color: "#0f172a",
  },
  notificationItemText: {
    margin: "6px 0 0 0",
    color: "#475569",
    lineHeight: 1.5,
    fontSize: 13,
  },
  pageTitle: {
    margin: 0,
    fontSize: 24,
    color: "#0f172a",
  },
  pageSubtitle: {
    marginTop: 6,
    color: "#64748b",
    maxWidth: 700,
    lineHeight: 1.5,
    fontSize: 14,
  },
  cardGridCompact: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 16,
    marginBottom: 20,
  },
  infoCard: {
    background: "#fff",
    borderRadius: 18,
    padding: 18,
    boxShadow: "0 10px 25px rgba(15,23,42,0.06)",
    border: "1px solid #e2e8f0",
    minWidth: 0,
  },
  infoCardTitle: {
    margin: 0,
    color: "#64748b",
    fontSize: 13,
  },
  infoCardValue: {
    margin: "10px 0 0 0",
    fontSize: 28,
    color: "#0f172a",
  },
  panelRowCompact: {
    display: "grid",
    gridTemplateColumns: "1fr auto",
    gap: 16,
    marginBottom: 16,
    alignItems: "center",
  },
  iconPanel: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: 18,
    padding: 16,
    boxShadow: "0 10px 25px rgba(15,23,42,0.06)",
    minWidth: 0,
  },
  iconPanelButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    padding: "14px 16px",
    borderRadius: 18,
    border: "1px solid #dbeafe",
    background: "#fff",
    cursor: "pointer",
    fontWeight: 700,
    boxShadow: "0 10px 25px rgba(15,23,42,0.06)",
  },
  iconCircleSmall: {
    display: "inline-flex",
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    background: "#eff6ff",
    flexShrink: 0,
  },
  iconPanelTitle: {
    margin: 0,
    fontWeight: 700,
    color: "#0f172a",
  },
  iconPanelText: {
    margin: "4px 0 0 0",
    color: "#64748b",
    fontSize: 13,
  },
  compactListPanel: {
    background: "#fff",
    borderRadius: 18,
    padding: 16,
    boxShadow: "0 10px 25px rgba(15,23,42,0.06)",
    border: "1px solid #e2e8f0",
    marginBottom: 20,
  },
  compactListItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    padding: "12px 0",
    borderBottom: "1px solid #eef2f7",
  },
  twoColumnResponsive: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
    gap: 20,
  },
  panel: {
    background: "#fff",
    borderRadius: 18,
    padding: 20,
    boxShadow: "0 10px 25px rgba(15,23,42,0.06)",
    border: "1px solid #e2e8f0",
    minWidth: 0,
    overflow: "hidden",
  },
  formPanel: {
    background: "#fff",
    borderRadius: 18,
    padding: 20,
    boxShadow: "0 10px 25px rgba(15,23,42,0.06)",
    border: "1px solid #e2e8f0",
    marginBottom: 20,
    minWidth: 0,
  },
  panelHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    gap: 12,
    flexWrap: "wrap",
  },
  panelTitle: {
    margin: 0,
    fontSize: 18,
    color: "#0f172a",
  },
  timelineItemLarge: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    padding: 14,
    borderLeft: "3px solid #2563eb",
    borderRadius: 14,
    marginBottom: 12,
    background: "#f8fafc",
    borderTop: "1px solid #e2e8f0",
    borderRight: "1px solid #e2e8f0",
    borderBottom: "1px solid #e2e8f0",
    minWidth: 0,
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: "#2563eb",
    marginTop: 6,
    flexShrink: 0,
  },
  timelineContent: {
    flex: 1,
    minWidth: 0,
  },
  itemMeta: {
    margin: 0,
    fontSize: 12,
    color: "#64748b",
  },
  itemTitle: {
    margin: "6px 0 6px 0",
    fontSize: 15,
    fontWeight: 700,
    color: "#0f172a",
  },
  itemText: {
    margin: "2px 0",
    color: "#475569",
    fontSize: 14,
    lineHeight: 1.5,
    wordBreak: "break-word",
  },
  filterBar: {
    display: "flex",
    gap: 12,
    marginBottom: 18,
    flexWrap: "wrap",
  },
  input: {
    flex: 1,
    minWidth: 220,
    maxWidth: "100%",
    padding: 12,
    borderRadius: 12,
    border: "1px solid #cbd5e1",
    fontSize: 14,
    background: "#fff",
    outline: "none",
    boxSizing: "border-box",
  },
  textarea: {
    gridColumn: "1 / -1",
    minHeight: 110,
    padding: 12,
    borderRadius: 12,
    border: "1px solid #cbd5e1",
    fontSize: 14,
    background: "#fff",
    resize: "vertical",
    boxSizing: "border-box",
    width: "100%",
  },
  select: {
    minWidth: 220,
    padding: 10,
    borderRadius: 12,
    border: "1px solid #cbd5e1",
    fontSize: 14,
    background: "#fff",
  },
  selectFull: {
    width: "100%",
    maxWidth: "100%",
    padding: 10,
    borderRadius: 12,
    border: "1px solid #cbd5e1",
    fontSize: 14,
    background: "#fff",
    boxSizing: "border-box",
  },
  tableWrapper: {
    background: "#fff",
    borderRadius: 18,
    overflowX: "auto",
    boxShadow: "0 10px 25px rgba(15,23,42,0.06)",
    border: "1px solid #e2e8f0",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: 1040,
  },
  th: {
    textAlign: "left",
    background: "#f8fafc",
    padding: 14,
    fontSize: 13,
    color: "#475569",
    borderBottom: "1px solid #e2e8f0",
  },
  td: {
    padding: 14,
    borderBottom: "1px solid #eef2f7",
    fontSize: 14,
    color: "#0f172a",
    verticalAlign: "top",
    lineHeight: 1.5,
  },
  cellSubtext: {
    color: "#64748b",
    fontSize: 12,
    marginTop: 4,
  },
  primaryButton: {
    padding: "11px 16px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    cursor: "pointer",
    fontWeight: 700,
    boxShadow: "0 8px 18px rgba(37,99,235,0.22)",
    whiteSpace: "nowrap",
  },
  secondaryButton: {
    padding: "11px 16px",
    background: "#fff",
    color: "#334155",
    border: "1px solid #cbd5e1",
    borderRadius: 12,
    cursor: "pointer",
    fontWeight: 700,
    whiteSpace: "nowrap",
  },
  reportCard: {
    background: "#fff",
    borderRadius: 18,
    padding: 18,
    border: "1px solid #e2e8f0",
    boxShadow: "0 10px 25px rgba(15,23,42,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    minWidth: 0,
  },
  highlightPill: {
    alignSelf: "flex-start",
    padding: "8px 12px",
    background: "#eff6ff",
    color: "#1d4ed8",
    borderRadius: 999,
    fontWeight: 700,
    fontSize: 13,
  },
  previewValueSmall: {
    margin: 0,
    fontSize: 20,
    color: "#0f172a",
    lineHeight: 1.2,
  },
  macroList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  macroRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 12px",
    borderRadius: 12,
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    fontSize: 14,
  },
  formGridResponsive: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 12,
    marginTop: 16,
  },
  actionRow: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 16,
    flexWrap: "wrap",
  },
  fakeChartRow: {
    display: "grid",
    gridTemplateColumns: "140px minmax(0, 1fr)",
    gap: 12,
    alignItems: "center",
    marginBottom: 16,
    color: "#334155",
    fontSize: 14,
  },
  fakeBar: {
    height: 12,
    background: "linear-gradient(90deg, #2563eb 0%, #60a5fa 100%)",
    borderRadius: 999,
    minWidth: 0,
  },
  fakeMetricCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    border: "1px solid #e2e8f0",
    borderRadius: 14,
    marginBottom: 12,
    background: "#f8fafc",
    gap: 12,
  },
};

function menuButton(active) {
  return {
    display: "block",
    width: "100%",
    textAlign: "left",
    padding: "12px 14px",
    marginBottom: 6,
    borderRadius: 12,
    border: active ? "1px solid rgba(255,255,255,0.18)" : "1px solid transparent",
    background: active ? "rgba(255,255,255,0.12)" : "transparent",
    color: "#fff",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: active ? 700 : 500,
  };
}