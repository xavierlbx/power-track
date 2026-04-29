
# Metodologia

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Documentação de Especificação</a></span>

Descreva aqui a metodologia de trabalho do grupo para atacar o problema. Definições sobre os ambiente de trabalho utilizados pela  equipe para desenvolver o projeto. Abrange a relação de ambientes utilizados, a estrutura para gestão do código fonte, além da definição do processo e ferramenta através dos quais a equipe se organiza (Gestão de Times).

## Relação de Ambientes de Trabalho

Os atributos do projeto foram desenvolvidos a partir das plataformas GitHub e Figma, e a relação dos ambientes está apresentada na tabela abaixo.

| Ambiente	| Plataforma |
:--------- | :------ |
|Repositório de código fonte|	[GitHub](https://github.com/ICEI-PUC-Minas-PMV-ADS/PMV-ADS-2024-2-E3-PROJ-PowerTrack) |
|Documentos do projeto |	[Figma](https://www.figma.com/design/M0PLVuuTD2MRBGF3FnGshI/Power-Track?node-id=0-1&t=2Ky2hAd2v1LXPU59-1) |
|Gerenciamento de Projeto |	[Projects (GitHub)](https://github.com/orgs/ICEI-PUC-Minas-PMV-ADS/projects/1157/views/2) |
|Comunicação e Reuniões |	Teams, WhatsApp |

## Controle de Versão

A ferramenta de controle de versão adotada no projeto foi o
[Git](https://git-scm.com/), sendo que o [Github](https://github.com)
foi utilizado para hospedagem do repositório.

O projeto adota a seguinte convenção para nomeação de branches:

`main`: branch principal, contendo a versão estável e testada do software.

`develop`: branch de desenvolvimento, onde ocorrem as integrações e testes antes de ser fundida à main, será usada simultaneamente pelos desenvolvedores.

#### Gerência de Issues
As issues são criadas a partir das demandas exigidas da Etapa de Desenvolvimento, podendo mais de um desenvolvedor se responsabilizar pela mesma issue.

#### Tag: 
As tags serão alteradas conforme as modificações realizadas. A documentação será atualizada para refletir as alterações de cada módulo finalizado.

#### Merge: 
O processo de merge será validado por meio de pull requests. Todas as modificações devem ser revisadas e aprovadas por outro desenvolvedor antes de serem integradas ao repositório principal.

#### Commits: 
Seguiremos o padrão dos _Conventional Commits_ para manter a consistência e clareza na documentação do histórico de alterações. 
[documentação](https://www.conventionalcommits.org/en/v1.0.0/).

A mensagem de commit deve ser estruturada da seguinte forma: <br>
`< tipo >[ escopo opcional ] : < descrição >`

exemplo: `feat: permitir que o objeto de configuração fornecido estenda outras configurações`



## Gerenciamento de Projeto

### Divisão de Papéis

A metodologia ágil com Scrum foi escolhida para o desenvolvimento deste projeto devido à sua capacidade de adaptação às mudanças e foco em entregas rápidas e contínuas. Esse método permite que o time mantenha uma comunicação eficiente e priorize a entrega de valor em cada ciclo de trabalho, garantindo flexibilidade para ajustar o projeto conforme as necessidades dos usuários e do mercado evoluem.
A equipe se compõe:
- Scrum Master: Lucas Xavier;
- Product Owner: Ricado José Teixeira da Silva Junior;
- Equipe de Desenvolvimento: Felipe van Oorschot, Lucas Xavier, Ricado José Teixeira da Silva Junior, Joao Victor, Samuel de Jesus e Kenia Caires;
- Equipe de Design: Felipe van Oorschot, Lucas Xavier, Ricado José Teixeira da Silva Junior, Joao Victor, Samuel de Jesus e Kenia Caires.


### Processo

Estaremos implementando a metodologia Scrum com o apoio de um controle visual através da ferramenta de Kanban, alocada na aba "Projects" do GitHub. Essa abordagem nos permitirá organizar e acompanhar o progresso das tarefas de forma clara e estruturada, garantindo uma gestão eficiente do fluxo de trabalho e facilitando a colaboração entre os membros da equipe durante o desenvolvimento do projeto.
 

### Ferramentas

As ferramentas empregadas no projeto são:

- Visual Studio Code.
- Teams
- Figma
- GitHub

O Visual Studio Code foi escolhido porque ele possui uma integração com o sistema de versão. O Teams foi utilizado pois possuem integração semelhante e por isso foram selecionadas. Por fim, para criar diagramas utilizamos o Figma por melhor captar as necessidades da nossa solução. O Github foi escolhido como repositório para o desenvolvimento deste trabalho, pois a ferramenta contempla todas as funcionalidades necessárias.
