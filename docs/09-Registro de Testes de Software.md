# Registro de Testes de Software

<span style="color:red">Pré-requisitos: <a href="3-Projeto de Interface.md"> Projeto de Interface</a></span>, <a href="8-Plano de Testes de Software.md"> Plano de Testes de Software</a>

Relatório com as evidências dos testes de software realizados no sistema pela equipe, baseado em um plano de testes pré-definido.
## Plano de Teste de Software 1
| Teste tela de Login | Status | Evidências |
|------|-----------------------------------------|----|
| Quando o usuário insere dados de login incorretos, uma mensagem de erro é exibida informando que os dados são inválidos.| OK | ![Dados incorretos](https://github.com/ICEI-PUC-Minas-PMV-ADS/PMV-ADS-2024-2-E3-PROJ-PowerTrack/blob/main/docs/img/Dados%20incorretos.png) | 
| Se o usuário não preencher todos os campos, uma mensagem será exibida alertando que todos os campos são obrigatórios. | OK | ![Todos os campos preenchidos](https://github.com/ICEI-PUC-Minas-PMV-ADS/PMV-ADS-2024-2-E3-PROJ-PowerTrack/blob/main/docs/img/Todos%20os%20campos%20preenchidos.png) |
| A senha deve ter mais de 4 caracteres; caso contrário, uma mensagem de erro será exibida informando que a senha é inválida. | OK | ![Senha inválida](https://github.com/ICEI-PUC-Minas-PMV-ADS/PMV-ADS-2024-2-E3-PROJ-PowerTrack/blob/main/docs/img/Senha%20inv%C3%A1lida.png) |
| Se a senha ou o usuário forem digitados incorretamente, será exibida uma mensagem informando que os dados não conferem. | OK | ![Dados não conferem](https://github.com/ICEI-PUC-Minas-PMV-ADS/PMV-ADS-2024-2-E3-PROJ-PowerTrack/blob/main/docs/img/Dados%20n%C3%A3o%20conferem.png) |

| Teste tela de Registre-se | Status | Evidências |
|------|-----------------------------------------|----|
| na tela inicial, selecionando a opção inscreva-se o usuário será direcionado a tela de registro.  | OK  | ![opção inscreva-se](https://github.com/user-attachments/assets/df38c527-9c45-4973-9756-662aa93ff3ad) |
| a tela registre-se permite o usuário realizar seu cadastro.| OK obs:Tela funcionando apenas em ações de front end porém não executa ações no banco de dados ainda. |  ![tela cadastro](https://github.com/user-attachments/assets/cb2dec22-7c7b-4ae3-9519-050749de2412)|
| ao preencher os dados, será direcionado a tela de login.| OK | ![tela login](https://github.com/user-attachments/assets/b08bea39-f185-4271-ba47-a2753b757984)|
| Tentar cadastrar usuário com uma senha abaixo de 8 digitos resultando em erro de caracteres minimos.| OK | ![3](https://github.com/user-attachments/assets/66bb3a9a-2d9c-4bd0-84e2-e21ef43d9029)|
| Tentar cadastrar usuário com um email invalido resultando em erro de email inválido.| OK | ![4](https://github.com/user-attachments/assets/4181f5da-aacd-4f61-a2e0-7f3c96749d84)|
| Tentar cadastrar usuário sem preencher completamente os campos obrigatórios e resultar erro.| OK | ![5](https://github.com/user-attachments/assets/08eb5f49-9acb-4beb-a9f4-2ceda33a99b5)|

## Plano de Teste de Software 2
| Teste de Adição de Atividades Físicas	| Status | Evidências |
|------|-----------------------------------------|----|
| O usuário poderá adicionar ativdades tipificando-as, inserindo imagem, links e obersavações.| OK	 |![image](https://github.com/user-attachments/assets/adc01ab9-67b5-4f61-b694-c82fbb601813) |
| Quando o usuário preencher os campos que desejar, poderá salvar a atividade ou cancelar essa operação. | OK	|![image](https://github.com/user-attachments/assets/e6a5e573-62bd-4359-8771-9bb021719f9e) |

## Plano de Teste de Software 3
| Teste de Edição de Atividades Físicas	| Status | Evidências |
|------|-----------------------------------------|----|
| Quando o usuário selecionar a atividade que já foi cadastrada, apareça a tela com as informações já preenchidas anteriormente pelo usuário, poderá editar, salvar e excluir a atividade. | OK | ![image](https://github.com/user-attachments/assets/32be2c58-2e06-4a34-bdae-b1ab7479ac25)|
| Quando o usuário apertar em salvar após fazer as alterações, aparecerá um modal pedindo para que confirme suas alterações.| OK | ![image](https://github.com/user-attachments/assets/b405aa84-7d4b-4776-8dd1-9701a7003e11)|

## Plano de Teste de Software 4
| Teste de Remoção de Atividades Físicas		| Status | Evidências |
|------|-----------------------------------------|----|
| Quando o usuário selecionar a atividade que já foi cadastrada, apareça a tela com as informações já preenchidas anteriormente pelo usuário, poderá editar, salvar e excluir a atividade | OK obs:Tela funcionando apenas em ações de front end porém não executa ações no banco de dados ainda.	 | ![image](https://github.com/user-attachments/assets/8a961502-5319-423d-85c6-401332f4fd2a)|
| Quando o usuário apertar em excluir , aparecerá um modal pedindo para que confirme se deseja realmente excluir atividade.| OK obs:Tela funcionando apenas em ações de front end porém não executa ações no banco de dados ainda.	 |![image](https://github.com/user-attachments/assets/62f62777-58f3-44fa-8d47-bf08ddfa2156)|

## Plano de Teste de Software 5
| Teste de Adição de ingestão de água | Status | Evidências |
|------|-----------------------------------------|----|
| Sistema criará todo dia uma nova meta de água com o dado de “Meta de Hidratação” referente ao dia anterior, até que o usuário mude o “Objetivo de Hidratação”: | OK | ![Módulo Hidratação](https://github.com/ICEI-PUC-Minas-PMV-ADS/PMV-ADS-2024-2-E3-PROJ-PowerTrack/blob/main/docs/img/Evidencia%20Hidrata%C3%A7%C3%A3o/Cira%C3%A7%C3%A3o_de_Meta_Hidrata%C3%A7%C3%A3o.png) | 
| Método para seleção de ml ingerido: | OK | ![Seleção mL](https://github.com/ICEI-PUC-Minas-PMV-ADS/PMV-ADS-2024-2-E3-PROJ-PowerTrack/blob/main/docs/img/Evidencia%20Hidrata%C3%A7%C3%A3o/Mudar_Ml_de_Registro.png) |
| Método para cadastrar hidratação realizada exibir informações de hidratação: | OK | ![Registro de Hidratação](https://github.com/ICEI-PUC-Minas-PMV-ADS/PMV-ADS-2024-2-E3-PROJ-PowerTrack/blob/main/docs/img/Evidencia%20Hidrata%C3%A7%C3%A3o/Tomar_Agua.png) |

## Plano de Teste de Software 6
| Teste Definição de Metas	| Status | Evidências |
|------|-----------------------------------------|----|
| O usuário acessa a tela de edição de treino para selecionar o treino a ser realizado.|  OK | ![1 2](https://github.com/user-attachments/assets/328f79bd-5280-4534-8e33-451196df9506)|
|Em seguida, altera os dados de atividade como peso, séries e repetições.  |  OK | ![1 3 1](https://github.com/user-attachments/assets/dfb21d03-312b-412a-93ec-c69bfe041d04)|
|Após preencher as informações,salve as alterações.|  OK | ![1 5](https://github.com/user-attachments/assets/ecc36290-6fe6-4394-9486-7f73c2d019fb)|
| Os dados alterados serão atualizados automaticamente na tela de treino .|  OK | ![2](https://github.com/user-attachments/assets/ee59c486-79e3-4524-8f48-60ccee6b3b22)|

## Plano de Teste de Software 7
| Teste de Notificações	| Status | Evidências |
|------|-----------------------------------------|----|
| O usuário acessa as configurações na tela de hidratação.|  OK obs:Tela funcionando apenas em ações de front end porém não executa ações no banco de dados ainda. | ![0](https://github.com/user-attachments/assets/8e489a1c-c231-463a-b957-485c84ad4b5f)|
|ativa a opção lembrete de hidtação|  OK obs:Tela funcionando apenas em ações de front end porém não executa ações no banco de dados ainda.| ![1](https://github.com/user-attachments/assets/00d4da00-acc1-4ae3-b24a-a198581fdd85)|
|o usuário configura de acordo com suas preferências início, fim e intervalo das notificações.|  OK obs:Tela funcionando apenas em ações de front end porém não executa ações no banco de dados ainda. | ![2](https://github.com/user-attachments/assets/ba1c6959-99dd-480c-9b7e-a22398cecd0b) ![3](https://github.com/user-attachments/assets/729f6e38-54cd-4663-98c0-2e4e49bd7715)|
|Após configurar clicar em salvar.|  OK obs:Tela funcionando apenas em ações de front end porém não executa ações no banco de dados ainda. | ![4](https://github.com/user-attachments/assets/cb476c5b-8b84-4b3e-9c88-8328e1cd9bf2)|

## Plano de Teste de Software 8
| Teste progresso diante dos exercícios praticados | Status | Evidências |
|------|-----------------------------------------|----|
|Ao acessar o menu superior, o usuário seleciona a opção 'Progresso' .|  OK | ![1](https://github.com/user-attachments/assets/5428131e-4ae1-4c44-bf93-9fd4b1181c5c)  |
| Escolher data inicial, data final e o nome do exercício para realizar a consulta. | OK  | ![2 0](https://github.com/user-attachments/assets/c3298a85-b68f-4acc-b5ff-c44cad52fbaa)|
| Gráfico de progresso e histórico devidamente apresentados. | OK  | ![2 4](https://github.com/user-attachments/assets/beb44a59-a8d8-4303-bb6f-4ef7524b1c46)|

## Plano de Teste de Software 9
| Teste Definir uma data final inferior a inicial ou uma data inicial superior a final | Status | Evidências |
|------|-----------------------------------------|----|
| Ao acessar o menu superior, o usuário seleciona a opção 'Progresso' | OK  | ![1](https://github.com/user-attachments/assets/98b5a400-6b95-426c-ba6c-2632e7e90566)|
| selecionar uma data  inicial. |  OK | ![1 0](https://github.com/user-attachments/assets/d023cbb7-7f1a-4b9f-897d-ee4d6d3c6676)|
| ser impossibilitado de selecionar uma data final inferior a inicial. |  OK |![1 1](https://github.com/user-attachments/assets/d9bbaa1d-d5d0-4230-858f-6a52ae6042d2)|
|selecionar uma data final.|  OK | ![2 0](https://github.com/user-attachments/assets/7ef6831a-20c2-4a44-a4a7-10db2a92b186)|
|ser impossibilitado de selecionar uma data inicial superior a final.|  OK |  ![2 1](https://github.com/user-attachments/assets/03c5c069-bf1c-4c7e-8114-e49da0c23865)|

## Plano de Teste de Software 10
| Teste período de progresso | Status | Evidências |
|------|-----------------------------------------|----|
|Ao acessar o menu superior, o usuário seleciona a opção 'Progresso' e escolhe a data inicial, a data final e o nome do exercício para realizar a consulta.|  OK | ![2 0](https://github.com/user-attachments/assets/722d20f8-3c4c-45fd-b266-e3e60da7efbd)|
|Ser impedido de selecionar uma data inicial ou final posterior ao dia atual.|  OK | ![2 1](https://github.com/user-attachments/assets/2fb48f25-727e-4ab5-bbbf-8963a424a9d5)|
|Ser impedido de selecionar uma data inicial ou final posterior ao dia atual.|  OK | ![2 2](https://github.com/user-attachments/assets/dd3c6359-3f18-418e-af47-ae5890d5ed96)|

## Plano de Teste de Software 11
| Teste histórico da atividade | Status | Evidências |
|------|-----------------------------------------|----|
|Ao acessar o menu superior, o usuário seleciona a opção 'Progresso' escolhe  data inicial, data final e o nome do exercício para realizar a consulta.|  OK | ![1](https://github.com/user-attachments/assets/e5b0ba48-52d5-44fd-bd34-91e61ddf032c)|
|ao clicar na seta os registros do mais antigo ao mais recente e vice versa serão alternados.| OK | ![1 1](https://github.com/user-attachments/assets/4efc0445-b700-46f6-a822-3eb0d92c7db9)|
|ordem exibição alterada.| OK | ![1 2](https://github.com/user-attachments/assets/baa2e472-de5e-426b-a22a-10eebc0b5bee)|

## Plano de Teste de Software 12
| Teste esqueci senha | Status | Evidências |
|------|-----------------------------------------|----|
|acessar na tela de login a opção esqueci senha. |  OK obs:Tela funcionando apenas em ações de front end porém não executa ações no banco de dados ainda. | ![2](https://github.com/user-attachments/assets/7da867b1-77f8-41cf-a910-e7e85acb3a6d)|
|preencher todos os campos e clique em salvar. |  OK obs:Tela funcionando apenas em ações de front end porém não executa ações no banco de dados ainda. | ![3](https://github.com/user-attachments/assets/3517e1f4-4d32-4eef-b0f7-9901daf1069d)|
|senha alterada com sucesso.|  OK obs:Tela funcionando apenas em ações de front end porém não executa ações no banco de dados ainda. | ![4](https://github.com/user-attachments/assets/31934311-d0ac-497f-85be-58e678ae3a8d)|

## Plano de Teste de Software 13
| Teste de senhas concordantes | Status | Evidências |
|------|-----------------------------------------|----|
|acessar na tela de login a opção esqueci senha. | OK obs:Tela funcionando apenas em ações de front end porém não executa ações no banco de dados ainda. | ![2](https://github.com/user-attachments/assets/7da867b1-77f8-41cf-a910-e7e85acb3a6d)|
|preencher os campos de nova senha de forma que não coincidam e tentar salvar. |  OK obs:Tela funcionando apenas em ações de front end porém não executa ações no banco de dados ainda. | ![3](https://github.com/user-attachments/assets/e8585118-6f28-4df2-9a85-dc8f2cf7238a)|
| ser impedido de salvar, pois a nova senha deve ser ser concordante nos dois campos preenchidos. |  OK obs:Tela funcionando apenas em ações de front end porém não executa ações no banco de dados ainda.| ![2](https://github.com/user-attachments/assets/99821ec8-0346-47c4-88a4-81be854e841f)|

## Plano de Teste de Software 14
| Teste percentual de hidratação | Status | Evidências |
|------|-----------------------------------------|----|
|Acessar na tela inicial a opção de aquatrack.|  OK | ![1](https://github.com/user-attachments/assets/d04e329d-2227-4cd7-b92d-718d8542b3da)|
|informar ingestão de água.|  OK | ![3](https://github.com/user-attachments/assets/b1f11491-deef-4397-bc3e-f39dfe715aae)|
|Conforme as informações de consumo de água a porcentagem de água ingerida será alterada. |  OK | ![4](https://github.com/user-attachments/assets/610c51b3-de77-4198-b233-38ddc02ee40a)|


## Avaliação
Os resultados dos testes foram satisfatórios. Entre os pontos fortes, destaca-se a abrangência das funcionalidades e a identificação de regras de negócios relacionados ao nosso projeto, que foram devidamente contemplados. No entanto, os principais pontos a serem aprimorados incluem a elaboração de planos de teste mais detalhados e o refinamento do fluxo das telas e suas formatações, devido ao fato de as telas ainda não estarem totalmente concluídas.

O grupo se compromete a trabalhar na criação de novos planos de teste e na atualização contínua do registro de testes, garantindo maior cobertura e qualidade nos próximos ciclos.

