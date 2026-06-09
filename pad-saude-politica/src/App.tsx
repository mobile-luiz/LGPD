import React, { useState, useEffect, useMemo } from 'react';
// IMPORTAÇÃO CORRETA VOLTANDO UM NÍVEL PARA A RAIZ DO PROJETO
// import logo from '../logo.png'; // REMOVIDO

// ==========================================
// INTERFACES DE TIPAGEM (TYPESCRIPT)
// ==========================================
interface PolicySection {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: string;
}

interface FaqItem {
  q: string;
  a: string;
}

// ==========================================
// PALETA DE CORES CORPORATIVA E PREMIUM
// ==========================================
const THEME = {
  primary: '#2A3B8F',       // Azul Magnético (Confiança e Saúde)
  primaryLight: '#F0F3FF',  // Azul de Destaque Suave
  accent: '#10B981',        // Verde Esmeralda Comercial (Sucesso e Vitalidade)
  accentLight: '#E6F4EA',   // Fundo Verde Suave
  textDark: '#0F172A',      // Slate 900 (Leitura Confortável)
  textLight: '#475569',     // Slate 600 (Subtítulos e Apoio)
  bgLight: '#F8FAFC',       // Slate 50 (Fundo Limpo e Moderno)
  white: '#FFFFFF',
  border: '#E2E8F0',        // Slate 200 (Divisores Finos)
  shadowSmooth: '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
  shadowCard: '0 10px 15px -3px rgb(0 0 0 / 0.05), 0 4px 6px -4px rgb(0 0 0 / 0.05)'
};

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('introducao');
  const [showCookieBanner, setShowCookieBanner] = useState<boolean>(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Conteúdo Estruturado da Política de Privacidade
  const sections: PolicySection[] = useMemo(() => [
    {
      id: 'introducao',
      title: 'Introdução e Compromisso',
      icon: (
        <svg style={{ width: '20px', height: '20px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      content: `A CLÍNICA PAD SAÚDE (PAD Saúde), acessível pelo site oficial https://www.padsaude.com.br/, tem como prioridade máxima assegurar a privacidade, a confidencialidade e a segurança das informações de seus pacientes, associados e usuários do Cartão PAD Saúde. Esta política foi elaborada em estrito alinhamento com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) e explica de forma clara como tratamos seus dados pessoais em ambiente digital.`
    },
    {
      id: 'dados-coletados',
      title: '1. Quais Dados Coletamos',
      icon: (
        <svg style={{ width: '20px', height: '20px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      content: `Para processar as assinaturas e garantir os atendimentos médicos, necessitamos coletar:
      • Dados Cadastrais: Nome completo, CPF (obrigatório para emissão de notas e carteiras de benefícios), data de nascimento, endereço completo, e-mail e telefone de contato/WhatsApp.
      • Dados de Saúde (Sensíveis): Histórico clínico simplificado necessário para triagens do "Médico na Tela" e "Médico em Casa", histórico de agendamentos e especialidades de interesse.
      • Dados Financeiros: Dados criptografados de faturamento para os planos Inicial, Essencial e Confort. Não retemos chaves completas de pagamento.`
    },
    {
      id: 'finalidades',
      title: '2. Finalidades e Bases Legais',
      icon: (
        <svg style={{ width: '20px', height: '20px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
      content: `De acordo com a LGPD, o tratamento dos seus dados fundamenta-se estritamente nas seguintes bases legais:
      • Execução de Contrato: Processar sua adesão ao Cartão PAD Saúde, gerenciar mensalidades e aplicar descontos exclusivos nas consultas e exames presenciais.
      • Tutela da Saúde: Execução de consultas de telemedicina instantâneas ("Médico na Tela") e visitas domiciliares de suporte ("Médico em Casa").
      • Cumprimento de Obrigação Legal: Manutenção de prontuários médicos conforme regras do Conselho Federal de Medicina (CFM).`
    },
    {
      id: 'compartilhamento',
      title: '3. Compartilhamento de Dados',
      icon: (
        <svg style={{ width: '20px', height: '20px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 10.742l4.74 2.42m0 0a3 3 0 104.243-4.243 3 3 0 00-4.243 4.243zm0 0L8.684 13.258m0 0a3 3 0 11-4.243-4.242 3 3 0 014.243 4.242z" />
        </svg>
      ),
      content: `A PAD Saúde proíbe a comercialização de dados pessoais. O compartilhamento ocorre de forma segura e controlado para viabilização operacional dos planos:
      • Clínicas e Rede Credenciada: Envio exclusivo dos dados do associado e CPF para validação dos descontos especiais e tabelas diferenciadas em exames.
      • Profissionais de Saúde Conveniados: Acesso restrito aos dados de prontuário pelos médicos plantonistas que prestam atendimento domiciliar ou online.
      • Provedores de Hospedagem: Dados salvos em servidores de nuvem de alta segurança com criptografia integrada.`
    },
    {
      id: 'direitos',
      title: '4. Direitos do Associado',
      icon: (
        <svg style={{ width: '20px', height: '20px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      content: `Você tem total controle sobre suas informações. Através do canal oficial privacidade@padsaude.com.br, você pode solicitar a qualquer momento:
      • Confirmação da existência de tratamento de dados e acesso facilitado ao histórico cadastral.
      • Retificação ou correção imediata de dados incompletos ou incorretos (ex: e-mail e telefone celular).
      • Anonimização, bloqueio ou eliminação de informações consideradas desnecessárias para a prestação do serviço contratado.`
    },
  ], []);

  // Perguntas Frequentes (FAQ) - COM DUAS NOVAS PERGUNTAS ADICIONADAS
  const faqs: FaqItem[] = useMemo(() => [
    {
      q: 'Quais dados são usados para o "Médico na Tela" e "Médico em Casa"?',
      a: 'Para o atendimento online e presencial, utilizamos dados de identificação, localização (para o suporte do Médico em Casa) e sintomas básicos relatados no agendamento. Essas informações de saúde são confidenciais e protegidas por sigilo médico profissional.'
    },
    {
      q: 'Como são protegidos meus dados de pagamento?',
      a: 'A mensalidade do seu plano do Cartão PAD Saúde é processada usando criptografia ponta a ponta (SSL/HTTPS). Seus dados financeiros não são visualizados por nossa equipe nem ficam salvos de forma legível em nossos servidores locais.'
    },
    {
      q: 'Posso pedir exclusão dos meus dados cadastrais?',
      a: 'Sim. No entanto, por razões de obrigações legais impostas pelo Conselho Federal de Medicina (CFM), certas informações clínicas de prontuário devem ser retidas pelo prazo obrigatório por lei antes da destruição final.'
    },
    {
      q: 'Por quanto tempo a PAD Saúde armazena meus dados pessoais?',
      a: 'Seus dados são armazenados pelo tempo necessário para cumprir as finalidades descritas nesta política, respeitando os prazos legais estabelecidos pelo CFM e pela LGPD. Dados cadastrais de clientes ativos são mantidos durante a vigência do contrato. Após o término da relação contratual, os dados são retidos por no mínimo 5 anos para cumprimento de obrigações fiscais e regulatórias, e posteriormente anonimizados ou eliminados de forma segura, salvo disposição legal em contrário.'
    },
    {
      q: 'A PAD Saúde compartilha meus dados com terceiros para fins comerciais?',
      a: 'Não. A PAD Saúde NÃO comercializa dados pessoais ou sensíveis de seus associados sob nenhuma circunstância. O compartilhamento ocorre exclusivamente para viabilizar os serviços contratados (como rede credenciada, profissionais de saúde e parceiros operacionais), sempre sob contratos que garantam a proteção e confidencialidade das informações, em estrita conformidade com a LGPD.'
    }
  ], []);

  // Instancia uma janela em memória isolada e renderiza o PDF nativo com segurança
  const handleDownloadPdfDirect = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    let htmlContent = `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="utf-8">
        <title>politica-privacidade-pad-saude</title>
        <style>
          body { font-family: -apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0F172A; padding: 50px; line-height: 1.6; background-color: #ffffff; }
          h1 { color: #2A3B8F; border-bottom: 2px solid #E2E8F0; padding-bottom: 14px; font-size: 26px; margin-bottom: 25px; font-weight: 700; }
          h2 { color: #0F172A; font-size: 18px; margin-top: 35px; border-bottom: 1px solid #E2E8F0; padding-bottom: 8px; font-weight: 600; }
          p { font-size: 14px; color: #334155; white-space: pre-line; margin-bottom: 18px; }
          .footer { margin-top: 70px; padding-top: 25px; border-top: 1px dashed #CBD5E1; font-size: 12px; color: #64748B; text-align: center; }
          @media print { body { padding: 0; } footer { page-break-inside: avoid; } }
        </style>
      </head>
      <body>
        <h1>POLÍTICA DE PRIVACIDADE E PROTEÇÃO DE DADOS - PAD SAÚDE<br><span style="font-size:13px;color:#64748B;font-weight:normal;">Última atualização: Junho de 2026</span></h1>
    `;

    sections.forEach(sec => {
      htmlContent += `<h2>${sec.title}</h2>`;
      htmlContent += `<p>${sec.content.replace(/\n/g, '<br>')}</p>`;
    });

    htmlContent += `
        <div class="footer">
          <strong>Clínica PAD Saúde</strong><br>
          Central de Atendimento: (81) 3180-7300 | Canal Oficial: contato@padsaude.com.br
        </div>
        <script>
          window.onload = function() {
            setTimeout(function() { 
              window.print();
              window.close();
            }, 300);
          };
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  // Verificação de Cookies via localStorage
  useEffect(() => {
    const consent = localStorage.getItem('pad_saude_lgpd_consent');
    if (!consent) {
      setShowCookieBanner(true);
    }
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem('pad_saude_lgpd_consent', 'accepted');
    setShowCookieBanner(false);
  };

  return (
    <div style={{ backgroundColor: THEME.bgLight, minHeight: '100vh', padding: '0 0 100px 0', fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif', color: THEME.textDark }}>
      
      {/* Estilos encapsulados para pseudo-classes e responsividade básica */}
      <style dangerouslySetInnerHTML={{__html: `
        .interactive-btn:hover { background-color: ${THEME.primaryLight} !important; color: ${THEME.primary} !important; }
        .action-btn:hover { opacity: 0.95; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(42, 59, 143, 0.2); }
        .faq-card:hover { border-color: #CBD5E1 !important; }
        @media (max-width: 992px) {
          .main-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .sidebar-sticky { display: none !important; }
          .hero-container { padding: 50px 24px !important; }
          .hero-title { font-size: 28px !important; }
        }
      `}} />

      {/* HEADER PRINCIPAL - SEM LOGO, APENAS TÍTULO CORPORATIVO */}
      <header style={{ backgroundColor: THEME.white, borderBottom: `1px solid ${THEME.border}`, padding: '16px 0', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.02)' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          
          {/* HEADER COM NOME DA EMPRESA NO LUGAR DA LOGO */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ fontSize: '18px', fontWeight: '700', color: THEME.primary, letterSpacing: '-0.3px' }}>PAD Saúde</span>
          </div>

        </div>
      </header>

      {/* HERO SECTION DESIGN */}
      <section style={{ backgroundColor: THEME.white, borderBottom: `1px solid ${THEME.border}`, padding: '70px 24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-150px', right: '-150px', width: '400px', height: '40px', backgroundColor: THEME.primaryLight, borderRadius: '50%', filter: 'blur(80px)', opacity: 0.5 }}></div>
        <div className="hero-container" style={{ maxWidth: '840px', margin: '0 auto', textAlign: 'center' }}>
          <span style={{ backgroundColor: THEME.primaryLight, color: THEME.primary, padding: '6px 16px', borderRadius: '99px', fontSize: '12px', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
            Segurança da Informação LGPD
          </span>
          <h1 className="hero-title" style={{ fontSize: '38px', fontWeight: '800', color: THEME.textDark, margin: '18px 0 16px 0', letterSpacing: '-0.5px', lineHeight: 1.2 }}>
            Política de Privacidade e Proteção de Dados
          </h1>
          <p style={{ fontSize: '16px', color: THEME.textLight, lineHeight: 1.6, margin: 0, maxWidth: '720px', margin: '0 auto' }}>
            Este documento demonstra de forma transparente como a Clínica PAD Saúde protege, trata e gerencia as informações e dados sensíveis de seus associados.
          </p>
        </div>
      </section>

      {/* CONTEÚDO PRINCIPAL (GRID SISTÊMICO) */}
      <main style={{ maxWidth: '1240px', margin: '48px auto 0 auto', padding: '0 24px' }}>
        <div className="main-grid" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '48px' }}>
          
          {/* PAINEL DE CONTROLE LATERAL FIXO */}
          <aside className="sidebar-sticky" style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
            {/* CARD NAVEGAÇÃO INTERNA */}
            <div style={{ backgroundColor: THEME.white, borderRadius: '16px', border: `1px solid ${THEME.border}`, padding: '20px', boxShadow: THEME.shadowSmooth }}>
              <span style={{ fontSize: '11px', fontWeight: '700', color: THEME.textLight, textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '14px', paddingLeft: '8px' }}>
                Seções do Documento
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {sections.map((section) => {
                  const isSelected = activeSection === section.id;
                  return (
                    <button
                      key={section.id}
                      onClick={() => {
                        setActiveSection(section.id);
                        document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      className="interactive-btn"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '10px',
                        border: 'none',
                        backgroundColor: isSelected ? THEME.primary : 'transparent',
                        color: isSelected ? THEME.white : THEME.textLight,
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontWeight: isSelected ? '600' : '500',
                        fontSize: '14px',
                        transition: 'all 0.2s ease-in-out',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', color: isSelected ? THEME.white : '#94A3B8' }}>
                        {section.icon}
                      </span>
                      {section.title}
                    </button>
                  );
                })}
              </div>
            </div>
            
            {/* CARD UTILIÁRIO EXPORTADOR */}
            <div style={{ marginTop: '20px', backgroundColor: THEME.white, borderRadius: '16px', border: `1px solid ${THEME.border}`, padding: '24px', boxShadow: THEME.shadowSmooth }}>
              <h4 style={{ margin: '0 0 6px 0', color: THEME.textDark, fontSize: '14px', fontWeight: '700' }}>Arquivo Oficial</h4>
              <p style={{ margin: '0 0 18px 0', fontSize: '13px', color: THEME.textLight, lineHeight: 1.5 }}>
                Gerencie ou guarde uma cópia impressa autenticada desta regulação.
              </p>
              <button
                onClick={handleDownloadPdfDirect}
                className="action-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  width: '100%',
                  backgroundColor: THEME.primary,
                  color: THEME.white,
                  border: 'none',
                  padding: '12px',
                  borderRadius: '10px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease-in-out',
                  boxShadow: '0 2px 4px rgb(0 0 0 / 0.02)'
                }}
              >
                <svg style={{ width: '18px', height: '18px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download em PDF
              </button>
            </div>
          </aside>

          {/* FLUXO PRINCIPAL DE ARTIGOS */}
          <article style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {sections.map((section) => {
              const isSelected = activeSection === section.id;
              return (
                <section
                  key={section.id}
                  id={section.id}
                  style={{
                    backgroundColor: THEME.white,
                    borderRadius: '16px',
                    border: '1px solid',
                    borderColor: isSelected ? THEME.primary : THEME.border,
                    padding: '36px',
                    scrollMarginTop: '120px',
                    boxShadow: isSelected ? THEME.shadowCard : THEME.shadowSmooth,
                    transition: 'all 0.25s ease-in-out'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px', borderBottom: `1px solid ${THEME.border}`, paddingBottom: '16px' }}>
                    <div style={{ color: THEME.primary, backgroundColor: THEME.primaryLight, padding: '8px', borderRadius: '8px', display: 'flex', alignItems: 'center' }}>
                      {section.icon}
                    </div>
                    <h2 style={{ fontSize: '20px', fontWeight: '700', color: THEME.textDark, margin: 0, letterSpacing: '-0.3px' }}>
                      {section.title}
                    </h2>
                  </div>
                  <p style={{ color: THEME.textLight, fontSize: '15px', lineHeight: 1.75, margin: 0, whiteSpace: 'pre-line' }}>
                    {section.content}
                  </p>
                </section>
              );
            })}

            {/* SEÇÃO PERGUNTAS FREQUENTES - COM 5 PERGUNTAS NO TOTAL */}
            <section style={{ backgroundColor: THEME.white, padding: '36px', borderRadius: '16px', border: `1px solid ${THEME.border}`, boxShadow: THEME.shadowSmooth }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: THEME.textDark, marginBottom: '6px', marginTop: 0, letterSpacing: '-0.3px' }}>
                Perguntas Frequentes (FAQ)
              </h3>
              <p style={{ color: THEME.textLight, fontSize: '14px', margin: '0 0 24px 0' }}>
                Respostas rápidas sobre privacidade e a sua conta digital PAD Saúde.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {faqs.map((faq, index) => {
                  const isExpanded = expandedFaq === index;
                  return (
                    <div key={index} className="faq-card" style={{ backgroundColor: THEME.bgLight, borderRadius: '12px', border: `1px solid ${THEME.border}`, overflow: 'hidden', transition: 'border-color 0.2s' }}>
                      <button
                        onClick={() => setExpandedFaq(isExpanded ? null : index)}
                        style={{
                          width: '100%',
                          padding: '18px 24px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          background: 'none',
                          border: 'none',
                          textAlign: 'left',
                          cursor: 'pointer',
                          color: THEME.textDark,
                          fontWeight: '600',
                          fontSize: '15px'
                        }}
                      >
                        <span>{faq.q}</span>
                        <svg
                          style={{
                            width: '16px',
                            height: '16px',
                            color: THEME.textLight,
                            transition: 'transform 0.2s ease',
                            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0)'
                          }}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {isExpanded && (
                        <div style={{ padding: '4px 24px 20px 24px', fontSize: '14px', color: THEME.textLight, lineHeight: 1.65, borderTop: `1px solid ${THEME.border}`, backgroundColor: THEME.white }}>
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* HISTÓRICO DE AUDITORIA - SEM O RESPONSÁVEL */}
            <section style={{ backgroundColor: THEME.white, borderRadius: '16px', border: `1px solid ${THEME.border}`, padding: '28px', boxShadow: THEME.shadowSmooth }}>
              <h4 style={{ margin: '0 0 6px 0', fontSize: '16px', fontWeight: '700', color: THEME.textDark }}>Histórico de Governança</h4>
              <p style={{ color: THEME.textLight, fontSize: '13px', margin: '0 0 16px 0' }}>Controle de versionamento público do documento.</p>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left', minWidth: '500px' }}>
                  <thead>
                    <tr style={{ borderBottom: `2px solid ${THEME.border}`, color: THEME.textLight, fontWeight: '600' }}>
                      <th style={{ padding: '10px 8px' }}>Versão</th>
                      <th>Data</th>
                      <th>Alterações Realizadas</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ color: THEME.textDark, borderBottom: `1px solid ${THEME.border}` }}>
                      <td style={{ padding: '14px 8px', fontWeight: '600' }}>1.0</td>
                      <td>08/06/2026</td>
                      <td>Redação inicial e conformidade com a Clínica PAD Saúde</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

          </article>

        </div>
      </main>

      {/* FOOTER CORPORATIVO */}
      <footer style={{ marginTop: '100px', borderTop: `1px solid ${THEME.border}`, backgroundColor: THEME.white, padding: '48px 24px', textAlign: 'center' }}>
        <p style={{ fontSize: '14px', color: THEME.textLight, margin: '0 0 8px 0', fontWeight: '500' }}>
          © 2026 Clínica PAD Saúde. Todos os direitos reservados.
        </p>
        <p style={{ fontSize: '12px', color: '#94A3B8', margin: 0 }}>
          Central de Atendimento: (81) 3180-7300 | Canal de Privacidade: contato@padsaude.com.br
        </p>
      </footer>

      {/* BANNER DE COOKIES */}
      {showCookieBanner && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          left: '24px',
          right: '24px',
          backgroundColor: THEME.white,
          border: `1px solid ${THEME.border}`,
          borderRadius: '16px',
          padding: '20px 24px',
          boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
          zIndex: 1000,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <h5 style={{ margin: '0 0 4px 0', fontSize: '15px', fontWeight: '700', color: THEME.textDark }}>Controle de Privacidade</h5>
            <p style={{ margin: 0, fontSize: '13px', color: THEME.textLight, lineHeight: 1.5 }}>
              Utilizamos cookies essenciais para processar agendamentos e garantir o funcionamento seguro da plataforma. Ao continuar, você concorda com nossa regulação.
            </p>
          </div>
          <div>
            <button
              onClick={handleAcceptCookies}
              style={{
                backgroundColor: THEME.primary,
                color: THEME.white,
                border: 'none',
                padding: '10px 22px',
                borderRadius: '10px',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              Aceitar e Prosseguir
            </button>
          </div>
        </div>
      )}

    </div>
  );
}