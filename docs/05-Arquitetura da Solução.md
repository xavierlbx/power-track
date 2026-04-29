# Arquitetura da Solução
A imagem mostra o funcionamento básico de uma integração entre uma aplicação mobile (front-end) e um sistema back-end através de uma API.

Na estrutura:

- Aplicação Mobile: O usuário interage com a interface do aplicativo, enviando uma solicitação (request) para o back-end.

- API: A API serve como intermediária entre a aplicação mobile e o servidor. Ela recebe as requisições do app, processa os dados e faz a comunicação com o sistema de back-end.

- Server (Back-end System): O servidor, onde os dados e lógicas de negócio estão armazenados, processa as informações e retorna uma resposta (response) através da API.

- Resposta: A resposta processada pelo servidor é enviada de volta ao aplicativo mobile pela API, que exibe as informações solicitadas ao usuário, como dados atualizados ou resultados de ações realizadas.

Esse ciclo de requisição e resposta garante que o aplicativo mobile funcione de maneira eficiente, conectando-se com o sistema back-end para fornecer funcionalidades dinâmicas, como login, atualizações de dados e sincronização de informações.

![Arquitetura da Solução](img/how-do-apis-work.jpg)

## Diagrama de Classes

O diagrama de classes oferece uma representação gráfica da estrutura do software, destacando a interconexão entre as diversas classes que o compõem. Essas classes atuam como modelos fundamentais para a criação dos objetos que serão instanciados e executados em memória, facilitando a compreensão da arquitetura e das relações entre os componentes do sistema.

![Diagrama de Classes](img/DiagramaClasse.png)

## Modelo ER

O Modelo ER (Entidade-Relacionamento) utiliza um diagrama para ilustrar de forma clara como as entidades, que representam objetos ou conceitos relevantes, se interrelacionam dentro da aplicação interativa. Este modelo facilita a visualização das conexões e interações entre os diferentes componentes do sistema, proporcionando uma compreensão abrangente da estrutura de dados subjacente.

![Modelo de Entidade e Relacionamento](img/ModeloER.png)

## Esquema Relacional

O Esquema Relacional do sistema é uma representação estruturada dos dados, organizada em tabelas que refletem as entidades e os relacionamentos identificados durante a fase de modelagem conceitual. Cada tabela no esquema contém colunas que representam os atributos das entidades, além de chaves primárias que garantem a unicidade dos registros. As restrições de integridade são aplicadas para assegurar a consistência e a validade dos dados, incluindo chaves estrangeiras que mantêm a integridade referencial entre as tabelas relacionadas. Este esquema serve como base para a implementação do banco de dados relacional, permitindo operações eficientes de armazenamento, recuperação e manipulação dos dados.

![Esquema Relacional](img/EsquemaRelacional.png)

## Modelo Físico

Arquivo banco.sql que consta na pasta src\bd e que contém Script SQL para criação e estruturação do banco de dados do sistema. Contém definições de tabelas, índices, chaves e relacionamentos. Deve ser executado no SQL Server.

[Arquivo banco.sql](../src/bd/banco.sql)

## Tecnologias Utilizadas

As ferramentas empregadas no projeto são:

- Editor de código : Visual Studio Code;
- Emulador da aplicação: Android Studio, NPM;
- Ferramentas de comunicação: Whatsapp, Teams;
- Gerenciamento do projeto: GitHub Desktop e GitHub Projects;
- Ferramentas de desenho de tela (_wireframing_): Figma;
- Ferramentas para diagramas (conceitual e lógico): Heflo, Lucid Charts, BRMW.

O editor de código foi escolhido pelo grupo pois é o mais prático e acessível para os integrantes, além de facilitar a alternação de quem está editando o código e salvando diretamente no reposítorio através do GitHub Desktop. Tem um bom dicionário de erros no código e permite acompanhar alterações em tempo real através do emulador do android studio.

## Hospedagem

### Infraestrutura do Servidor
- O back-end e o banco de dados são hospedados em um servidor privado.
- Esta escolha visa garantir maior segurança, controle e desempenho da aplicação.

### Aplicação Móvel
- A aplicação será disponibilizada na Google Play Store para dispositivos Android.
- Isso assegura fácil acesso aos usuários e atualizações simplificadas.

### Segurança
- A hospedagem em servidor privado permite implementar medidas de segurança robustas.
- Proteção dos dados dos usuários é uma prioridade.

### Considerações Futuras
- Monitoramento contínuo do desempenho e segurança.
- Possibilidade de expansão para outras plataformas conforme necessidade.

## Qualidade de Software
A qualidade de software é essencial no desenvolvimento de aplicações, refletindo o grau em que um sistema atende aos requisitos funcionais e não funcionais, além das expectativas dos usuários. Ela abrange diversos atributos, como funcionalidade, confiabilidade, usabilidade, eficiência, manutenibilidade e portabilidade. O PowerTrack foi desenvolvido com um rigoroso foco na qualidade, visando proporcionar uma experiência excepcional aos usuários em sua jornada de bem-estar. A seguir, detalhamos como o aplicativo atende a esses aspectos da qualidade de software:

### Funcionalidade

•	Conjunto Abrangente de Ferramentas: O PowerTrack oferece recursos completos para organizar, gerenciar e aprimorar a rotina de bem-estar. 

•	Controle de Hidratação: Implementa um sistema robusto que permite o estabelecimento e acompanhamento de metas personalizadas de hidratação. 

•	Monitoramento de Progresso: Fornece recursos avançados para analisar o progresso do usuário ao longo do tempo.

### Usabilidade

•	Interface Intuitiva: Apresenta uma navegação simples e acessível, adequada para usuários de todos os níveis de familiaridade tecnológica.

•	Design Responsivo: Garante uma experiência consistente em diversos dispositivos móveis.

•	Personalização da Interface: Oferece opções para que os usuários ajustem a interface conforme suas preferências individuais.

### Confiabilidade

•	Segurança de Dados: Implementa medidas de segurança avançadas para proteger as informações dos usuários.

•	Autenticação Robusta: Utiliza um sistema confiável de autenticação para garantir o acesso seguro às contas.

•	Backups Regulares: Realiza backups frequentes e oferece opções de recuperação de dados.

### Eficiência

•	Otimização de Recursos: Projetado para consumir o mínimo possível de recursos do dispositivo, garantindo desempenho mesmo em aparelhos mais antigos.

•	Carregamento Assíncrono: Utiliza técnicas de carregamento assíncrono para melhorar a velocidade de resposta da aplicação.

•	Cache Inteligente: Implementa um sistema de cache que reduz o consumo de dados e melhora a experiência offline.

### Manutenibilidade

•	Arquitetura Modular: Desenvolvido com uma estrutura modular que facilita atualizações e expansões futuras.

•	Padrões de Codificação: Segue práticas rigorosas de clean code, facilitando a manutenção do sistema.

•	Documentação Detalhada: Mantém uma documentação abrangente do código e dos processos de desenvolvimento.

### Portabilidade

•	Compatibilidade Multiplataforma: Disponível para diversas plataformas móveis, incluindo iOS e Android.

•	Funcionamento em Múltiplos Dispositivos: Projetado para funcionar em uma ampla gama de dispositivos, de smartphones a tablets.

•	Frameworks Cross-Platform: Utiliza frameworks que garantem consistência entre diferentes sistemas operacionais.

O PowerTrack não apenas atende, mas supera os padrões de qualidade esperados em aplicativos móveis modernos. Por meio de um ciclo contínuo de desenvolvimento, testes e feedback dos usuários, o aplicativo evolui constantemente, incorporando novas funcionalidades e melhorias. Esta abordagem holística à qualidade de software assegura que o PowerTrack seja não apenas uma ferramenta funcional, mas uma solução confiável, eficiente e agradável de usar, fazendo uma diferença real na vida dos usuários e apoiando-os em sua jornada rumo a uma vida mais saudável e equilibrada.










