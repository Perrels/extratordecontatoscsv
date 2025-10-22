const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { createObjectCsvWriter } = require('csv-writer');
const fs = require('fs');

console.log('Iniciando o script de backup do WhatsApp...');

// --> MUDANÇA: Adiciona os campos de Mês e Ano ao cabeçalho
const csvWriter = createObjectCsvWriter({
    path: 'backup_contatos_whatsapp.csv',
    header: [
        { id: 'nome', title: 'Nome' },
        { id: 'telefone', title: 'Telefone' },
        { id: 'ultimaData', title: 'Data do Último Contato' },
        { id: 'mes', title: 'Mês' },
        { id: 'ano', title: 'Ano' },
        { id: 'ultimasMensagens', title: 'Últimas Mensagens' }
    ]
});

// Inicializa o cliente do WhatsApp
const client = new Client({
    authStrategy: new LocalAuth()
});

console.log('Cliente do WhatsApp inicializado.');

client.on('qr', (qr) => {
    console.log('QR Code recebido, escaneie com seu celular:');
    qrcode.generate(qr, { small: true });
});

client.on('authenticated', () => {
    console.log('Autenticado com sucesso!');
});

client.on('auth_failure', msg => {
    console.error('Falha na autenticação!', msg);
});

client.on('ready', async () => {
    console.log('Cliente pronto! Buscando suas conversas...');
    console.log('Isso pode levar alguns minutos dependendo da quantidade de conversas.');

    try {
        const chats = await client.getChats();
        const individualChats = chats.filter(chat => !chat.isGroup);
        const totalChats = individualChats.length;
        
        const records = [];

        console.log(`\nTotal de ${totalChats} conversas individuais encontradas. Iniciando processamento...`);
        let contador = 0;

        for (const chat of individualChats) {
            contador++;
            const contact = await chat.getContact();
            const nomeDoContato = contact.name || contact.pushname || chat.id.user;

            console.log(`\n[${contador}/${totalChats}] Processando: ${nomeDoContato}`);
            
            // Cria um objeto de Data a partir do timestamp
            const dataObjeto = new Date(chat.timestamp * 1000);

            // Formata a data completa e extrai mês e ano
            const ultimaDataFormatada = dataObjeto.toLocaleString('pt-BR');
            // --> NOVO: Extrai o mês (getMonth() é base 0, por isso +1)
            const mes = dataObjeto.getMonth() + 1;
            // --> NOVO: Extrai o ano
            const ano = dataObjeto.getFullYear();
            
            const messages = await chat.fetchMessages({ limit: 5 });
            const ultimasMensagens = messages
                .map(msg => `(${new Date(msg.timestamp * 1000).toLocaleTimeString('pt-BR')}) ${msg.fromMe ? 'Eu' : nomeDoContato}: ${msg.body}`)
                .join('\n');

            const record = {
                nome: nomeDoContato,
                telefone: contact.number,
                ultimaData: ultimaDataFormatada,
                mes: mes, // Adiciona o mês ao objeto
                ano: ano,   // Adiciona o ano ao objeto
                ultimasMensagens: ultimasMensagens
            };

            // Log detalhado, agora com os novos campos
            console.log('   |-- Nome:', record.nome);
            console.log('   |-- Telefone:', record.telefone);
            console.log('   |-- Último Contato:', record.ultimaData);
            console.log('   |-- Mês:', record.mes);
            console.log('   |-- Ano:', record.ano);
            console.log('   |-- Últimas Mensagens: \n' + record.ultimasMensagens.split('\n').map(line => `   |     ${line}`).join('\n'));
            console.log('----------------------------------------------------');

            records.push(record);
        }

        console.log('\nProcessamento de contatos finalizado. Escrevendo dados no arquivo CSV...');
        await csvWriter.writeRecords(records);
        console.log('Backup concluído com sucesso! O arquivo "backup_contatos_whatsapp.csv" foi criado.');
        console.log('Pode fechar este processo (Ctrl+C).');

    } catch (error) {
        console.error('Ocorreu um erro ao processar as conversas:', error);
    }
});

client.initialize();