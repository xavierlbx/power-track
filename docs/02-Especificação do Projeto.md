# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="01-Documentação de Contexto.md"> Documentação de Contexto</a></span>

A definição do problema e os pontos mais relevantes a serem tratados neste projeto foram adquiridos com a participação dos usuários em um trabalho de imersão feita pelos membros da equipe a partir de conversas e entrevistas com potenciais usuários (amigos, familiares, colegas de trabalho). Os dados nesse processo foram consolidados na forma de histórias de usuários.

## Personas

Persona | Experience | BusinessCase
:--------- | :------ | :------
João,<br> 28 anos | Atleta amador que participa regularmente de competições de triatlo | Está em busca de um aplicativo que o ajude a monitorar seus treinos, hidratação e evolução física. João procura uma interface que ofereça uma forma de armazenar seu tempo de corrida para que possa atingir suas metas.
Maria,<br> 39 anos | Tem um estilo de vida ativo e recentemente começou a treinar para sua primeira meia maratona | Ela procura um aplicativo para monitorar sua ingestão de água, já que sabe que a hidratação é crucial para a resistência. Maria aprecia a capacidade de registrar cada detalhe de seus treinos, como o tempo de percurso e as séries de exercícios de fortalecimento, o que a ajudam a manter uma rotina equilibrada. Ela revisa seu histórico de treinos semanalmente para celebrar suas melhorias e ajustar seus objetivos.
Carlos,<br> 45 anos | Iniciando sua jornada em direção a um estilo de vida mais saudável | Ele procura um aplicativo fácil de usar que o ajude a manter a motivação para suas caminhadas diárias e a monitorar sua ingestão de água. Carlos precisa de uma interface simples que não exija conhecimentos técnicos avançados.
Ana, <br> 23 anos | Frequenta a academia regularmente e pratica musculação, utilizando ferramentas digitais para acompanhar seu progresso | Ela procura um aplicativo que ofereça funcionalidades avançadas para ajustar seus planos de treino. Ana valoriza a precisão dos dados e a possibilidade de personalizar as informações de acordo com suas necessidades.
Lucas, <br> 20 anos | Frequenta a academia diariamente, praticante de musculação | Ele busca um aplicativo com interface simples e de usabilidade simples, que permita acompanhar seu progresso entre os treinos.


## Histórias de Usuários

Com base na análise das personas forma identificadas as seguintes histórias de usuários:

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE`     |PARA ... `MOTIVO/VALOR`                 |
|-------------------- |------------------------------------   |----------------------------------------|
Carlos |Desejo que o aplicativo seja fácil de usar e intuitivo.	|Para que eu possa acompanhar minhas atividades físicas sem dificuldades. Um aplicativo que facilite o monitoramento de treinos, hidratação e evolução física de forma prática e eficiente.|
Maria / João |Desejo visualizar um resumo detalhado das minhas atividades físicas, incluindo o tipo de exercício, duração e intensidade. |	Para monitorar meu progresso, ajustar meus treinos e acompanhar a ingestão de água. Além disso, quero registrar cada detalhe para avaliar minhas melhorias e ajustar meus objetivos de forma eficaz.|
Lucas	|Quero definir metas de atividades físicas e visualizar meu progresso em relação a essas metas.| Para manter a motivação e alcançar meus objetivos de fitness de forma mais eficaz.|
Ana	| Desejo integrar o aplicativo com meu smartwatch e outros dispositivos de rastreamento.	| Para obter uma visão mais completa das minhas atividades e dados de saúde. Precisão de dados e a possibilidade de personalizar informações de acordo com as minhas  necessidades.|
Ana / Lucas |	Quero receber notificações sobre meus treinos e metas.	|Para não perder prazos e manter a consistência no meu regime de exercícios.|
Ana |	Quero poder cadastrar diferentes tipos de atividades físicas e criar rotinas personalizadas.| Para gerenciar melhor meus treinos e diversificar as atividades que faço.|

## Modelagem do Processo de Negócio 

O objetivo deste processo é proporcionar aos usuários uma plataforma centralizada e eficiente para gerenciar e acompanhar suas atividades de saúde e bem-estar. O aplicativo visa integrar o monitoramento de treinos físicos, ingestão de água e progresso físico ao longo do tempo, oferecendo uma solução completa e personalizável que atende às necessidades de diferentes perfis de usuários, desde iniciantes até atletas amadores e profissionais.

Este processo de negócio foi desenvolvido para atender à crescente demanda por ferramentas integradas de bem-estar, oferecendo uma experiência de usuário coesa e motivadora. Através da combinação de funcionalidades essenciais e uma interface intuitiva, o aplicativo busca melhorar a saúde e o bem-estar dos usuários de forma contínua e sustentável.

### Visão geral do processo

Registro e Configuração Inicial:
O usuário cria uma conta e configura suas preferências iniciais, incluindo metas de treino e hidratação.

Gestão de Treinos:
O usuário registra detalhes de suas atividades físicas, como número de séries, carga utilizada e tempo de percurso.
O sistema armazena esses dados e os organiza para fácil acesso e revisão.

Monitoramento de Hidratação:
O usuário registra sua ingestão diária de água.
O sistema monitora esses registros e pode enviar lembretes para incentivar a hidratação adequada.

Acompanhamento de Progresso:
O sistema gera relatórios de progresso com base nos dados de treino e hidratação, permitindo que o usuário visualize sua evolução ao longo do tempo. 
O usuário pode ajustar suas metas e rotinas com base nesses insights.

Interação Usuário-Sistema:
As interações entre o usuário e o sistema são facilitadas através de uma interface intuitiva, garantindo que o usuário possa facilmente inserir dados e acessar informações relevantes.

### Benefícios do Processo:
Integração Completa: Oferece uma solução unificada para monitoramento de saúde e bem-estar, eliminando a necessidade de múltiplas plataformas.

Personalização: Permite que os usuários ajustem o aplicativo de acordo com suas necessidades individuais, promovendo um maior engajamento e motivação.

Facilidade de Uso: Interface amigável que atende tanto a usuários iniciantes quanto a usuários avançados, garantindo acessibilidade e eficiência.

![Visão Geral do Processo](img/BPMN_2.png)

## Indicadores de Desempenho

| Indicador | Objetivos | Descrição | Cálculo | Fonte dados | Perspectiva |
| --- | --- | --- | --- | --- | --- |
| Número de usuários ativos diários | Avaliar o engajamento e a retenção do aplicativo | Mede a proporção de contas ativas em relação ao total de contas criadas | (Número de contas ativas / Número total de contas) x 100 | Banco de Dados + Nuvem | Retenção e satisfação dos clientes |
| Tempo médio de sessão | Avalia quanto tempo, em média, os usuários passam no aplicativo durante cada sessão | Mede o tempo médio de permanência no aplicativo durante cada sessão |Soma do tempo de sessão por usuário / Número total de sessões | Nuvem | Melhorar experiência do usuário |
| Feedback dos Usuários | Avaliar a satisfação dos usuários por meio dos feedbacks recebidos nas plataformas de download (Apple Store / Play Store) | Mede a qualidade da experiência do usuário para orientar melhorias contínuas | (Número de feedbacks positivos / Total de feedbacks) x 100 | Plataforma Host (Apple Store / Play Store) | Aprender e aprimorar |
| Taxa de Finalização de Treino | Avaliar a eficácia e a usabilidade da funcionalidade principal do aplicativo | Mede a porcentagem de treinos concluídos em relação aos iniciados | (Número de treinos finalizados / Número total de treinos) x 100 | Banco de Dados | Eficácia e engajamento com a funcionalidade principal  |
| Ingestão de água diária | Avaliar o impacto do aplicativo na criação de hábitos saudáveis | Mede o percentual de usuários que atingem suas metas diárias de ingestão de água em comparação aos que não atingem | (Número de metas diárias atingidas / Número total de usuários) x 100 | Banco de Dados | Influência positiva |
| Taxa de Engajamento com Funcionalidades Personalizáveis | Avaliar o uso de funcionalidades personalizáveis do aplicativo | Mede a porcentagem de usuários que utilizam as opções de personalização de treinos e ingestão de água | (Número de usuários que personalizam funcionalidades / Número total de usuários ativos) x 100 | Banco de Dados | Usabilidade aprimorada e personalização de experiências |


## Escopo

### Em Escopo
Título | Explicação 
:--------- | :------ 
Monitoramento de Rotinas de Treinamento | Acompanhar e registrar os treinos diários, permitindo ajustes e otimizações no plano de exercícios.
Cálculo e Incentivo à Hidratação | Oferecer lembretes e calcular a quantidade ideal de água a ser consumida diariamente, com base em parâmetros individuais.
Rastreamento de Evolução Física | Registrar e analisar a evolução física ao longo do tempo, ajudando o usuário a visualizar seu progresso e alcançar seus objetivos.
Plano de Treinos Personalizável | Oferecer ao usuário a liberdade de criar, modificar e adaptar seus planos de treino de acordo com suas necessidades e preferências pessoais.

### Fora de Escopo
Título | Explicação 
:--------- | :------ 
Gamificação de Treino e Incentivo à Hidratação | Implementação de mecânicas de jogo e recompensas para treinos e hidratação.
Ambiente para Cadastro de Monitoramento de Medidas | Funcionalidade para registrar e monitorar medidas corporais, como peso, altura, dobras e circunferências.

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto.

### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade |
|------|-----------------------------------------|----|
|__RF-001__| Permitir que o usuário registre treinos diários no aplicativo, incluindo detalhes como tipo de exercício, duração, intensidade e notas adicionais. | __ALTA__ | 
|__RF-002__| Permitir que o usuário registre dados sobre peso, medidas corporais e IMC. | __BAIXA__ |
|__RF-003__| Possibilitar que o usuário modifique e adapte seus planos de treino diretamente no aplicativo.  | __ALTA__ |
|__RF-004__| Exibir dados precisos e permitir que o usuário os altere e atualize manualmente.  | __MÉDIA__ |
|__RF-005__| Exibir o histórico dos treinos anteriores, permitindo que o usuário acompanhe sua progressão.   | __MÉDIA__ |
|__RF-006__| Exibir dados mais completos apenas por opção do usuário, evitando uma interface complexa e proporcionando uma experiência personalizada.  | __BAIXA__ |
|__RF-007__| Permitir que o usuário se cadastre, faça login e recupere senhas esquecidas.   | __ALTA__ |
|__RF-008__| Permitir que o usuário registre sua ingestão diária de água. | __ALTA__ |
|__RF-009__| Enviar notificações automáticas para lembrar o usuário de beber água em intervalos de tempo configuráveis, com base nas metas de hidratação diária definidas pelo usuário. | __BAIXA__ |

### Requisitos não Funcionais

|ID     | Descrição do Requisito  |Prioridade |
|-------|-------------------------|----|
|RNF-001| Garantir que o sistema seja responsivo para rodar em um dispositivo móvel. | ALTA | 
|RNF-002| Assegurar que o sistema processe requisições do usuário em no máximo 3 segundos, garantindo uma experiência fluida. |  BAIXA | 
|RNF-003| Garantir que o sistema seja escalável para suportar um grande número de usuários simultâneos sem degradação de desempenho. | BAIXA |
|RNF-004| Proteger os dados dos usuários utilizando criptografia. | MÉDIA |
|RNF-005| Assegurar a compatibilidade do aplicativo com as versões mais recentes dos sistemas operacionais iOS e Android. | ALTA |
|RNF-006| Proporcionar uma interface simples e intuitiva no aplicativo, priorizando a usabilidade do usuário.   | __MÉDIA__ |


## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01|  O projeto deverá ser entregue até o final do semestre.|
|02|  Não será possível realizar transações no aplicativo sem conexão com internet.|
|03|  A interface do aplicativo deve ser adaptável para diferentes tamanhos de tela, garantindo usabilidade tanto em smartphones quanto em tablets.|
|04|  O sistema de notificações deverá funcionar apenas se o usuário permitir o acesso durante a configuração inicial.|
|05|  O aplicativo deverá ser compatível com as plataformas Android e iOS  desde a versão Android 12 e IOS 15 respectivamente.|



## Diagrama de Casos de Uso

O diagrama de casos de uso é o próximo passo após a elicitação de requisitos, que utiliza um modelo gráfico e uma tabela com as descrições sucintas dos casos de uso e dos atores. Ele contempla a fronteira do sistema e o detalhamento dos requisitos funcionais com a indicação dos atores, casos de uso e seus relacionamentos. 
![POWE TRACK WML](https://github.com/user-attachments/assets/589f309d-3152-4f2d-b5fb-05778ded9a09)




# Matriz de Rastreabilidade

A matriz de rastreabilidade é uma ferramenta usada para facilitar a visualização dos relacionamento entre requisitos e outros artefatos ou objetos, permitindo a rastreabilidade entre os requisitos e os objetivos de negócio. 

A matriz deve contemplar todos os elementos relevantes que fazem parte do sistema, conforme a figura meramente ilustrativa apresentada a seguir.

![matriz de rastreabilidade](https://github.com/user-attachments/assets/3388d464-9f5c-46bc-aba2-044326f61942)


# Gerenciamento de Projeto

De acordo com o PMBoK v6 as dez áreas que constituem os pilares para gerenciar projetos, e que caracterizam a multidisciplinaridade envolvida, são: Integração, Escopo, Cronograma (Tempo), Custos, Qualidade, Recursos, Comunicações, Riscos, Aquisições, Partes Interessadas. Para desenvolver projetos um profissional deve se preocupar em gerenciar todas essas dez áreas. Elas se complementam e se relacionam, de tal forma que não se deve apenas examinar uma área de forma estanque. É preciso considerar, por exemplo, que as áreas de Escopo, Cronograma e Custos estão muito relacionadas. Assim, se eu amplio o escopo de um projeto eu posso afetar seu cronograma e seus custos.

## Gerenciamento de Tempo

Com diagramas bem organizados, apresentamos o planejamento e a gestão do tempo para o projeto PowerTrack. Utilizamos ferramentas visuais como o diagrama de rede e o gráfico de Gantt para garantir uma compreensão clara das etapas do projeto, suas interdependências e o cronograma geral.

O diagrama de rede é uma representação gráfica das atividades do projeto e suas interdependências. Ele ajuda a identificar o caminho crítico, que é a sequência de etapas que determina a duração total do projeto. 

![Diagrama de rede simplificado notação francesa (método francês)](img/Rede.png)

O gráfico de Gantt ou diagrama de Gantt também é uma ferramenta visual utilizada para controlar e gerenciar o cronograma de atividades de um projeto. Com ele, é possível listar tudo que precisa ser feito para colocar o projeto em prática, dividir em atividades e estimar o tempo necessário para executá-las.

![Diagrama de Gantt](https://github.com/user-attachments/assets/480f3a70-466d-425a-97c0-714aac56954f)

![Diagrama de rede simplificado notação francesa (método francês)](img/Gantt.png)



## Macro Cronograma de Desenvolvimento

Uma planilha de Orçamento x Cronograma criada para orientação de alocação de esforço e valor para relização do projeto:

![](img/PowerTrack_MacroCronograma.png)

