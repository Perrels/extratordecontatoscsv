1. Por que o "Nome" ainda é um número?
A nossa lógica atual é: Nome Salvo -> Nome de Perfil (pushname) -> Número de Telefone

O log que você enviou mostra o "plano C" em ação. Isso acontece quando:

O contato não está salvo na sua agenda (por isso não temos o "Nome Salvo").

O WhatsApp não forneceu o "Nome de Perfil" (pushname) para este contato.

As razões mais comuns para o "Nome de Perfil" não estar disponível são:

Configurações de Privacidade: O usuário 5511913216688 pode ter configurado a privacidade dele para que apenas os contatos salvos na agenda dele possam ver o nome de perfil.

Contato Bloqueado: Se você bloqueou o contato (ou ele te bloqueou), as informações de perfil geralmente não são compartilhadas.

Conta Inativa ou Antiga: Contas que não são usadas há muito tempo ou que foram deletadas podem não retornar dados de perfil.

Contas Comerciais Específicas: Algumas contas de business podem ter configurações diferentes.

Nesses casos, o script faz a coisa certa: como ele não encontrou nenhum nome, ele usa o número de telefone como o identificador final, garantindo que você não perca o registro daquele contato.

2. Por que a "Última Mensagem" está vazia?
A linha (16:37:26) 5511913216688: sem texto logo após os dois pontos significa que a última interação não foi uma mensagem de texto simples.

Isso geralmente acontece quando a última atividade foi:

Uma chamada de voz ou vídeo (realizada, recebida ou perdida).

Uma mensagem que continha apenas um anexo (foto, vídeo, documento, áudio) e nenhum texto junto.

Uma mensagem que foi apagada.

Uma reação a uma mensagem anterior.

Uma atualização de status de contato, etc.

O script foi programado para pegar apenas o corpo de texto (msg.body). Como essas interações não têm um body de texto, o campo aparece vazio, o que está correto dentro do que pedimos para o script fazer.

Conclusão:

O script está funcionando como esperado. Ele está lidando de forma robusta com os "casos de borda", onde a privacidade ou o tipo de interação limitam os dados disponíveis. Na sua planilha final, você poderá facilmente filtrar as linhas onde a coluna "Nome" é igual à coluna "Telefone" para identificar e, se necessário, tratar esses contatos manualmente.