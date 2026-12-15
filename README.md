# Lua de Cristal
### Lumina Web Studio

Projeto acadêmico desenvolvido com **HTML5, CSS3 e JavaScript puro**.

## Como executar

Abra o arquivo `dist/index.html` no navegador ou inicie um servidor local:

```bash
python3 -m http.server 4173 --directory dist
```

Acesse [localhost:4173](http://localhost:4173).

## Configuração

Edite `dist/config.js` para definir:

- **WhatsApp:** código do país (`55`) + DDD + número.
- **E-mail** de contato.
- **Endereço** da loja.
- **Redes sociais:** URLs HTTPS confirmadas.

> Sem um número comercial configurado, os botões oferecem acesso ao formulário local.

## Formulário e dados locais

O formulário inclui validação de nome completo, e-mail, telefone brasileiro com máscara e consentimento.

Os cadastros ficam no **localStorage deste navegador**, sem envio remoto. **Use dados fictícios.**

No rodapé, a opção **Meus dados locais** permite:

- Consultar a quantidade de cadastros.
- Exportar os registros em JSON.
- Excluir os dados armazenados.

O sistema avisa quando ocorre uma falha no armazenamento.

## Conteúdo e recursos

- Ilustrações SVG originais.
- Nenhuma dependência externa.
- Preços e depoimento identificados como ilustrativos.
- Mapa opcional omitido porque o endereço não foi fornecido.

## Validação

| Verificação | Resultado |
| --- | --- |
| Sintaxe JavaScript | Verificada |
| Envio do formulário vazio | Quatro erros exibidos |
| Cadastro fictício válido | Confirmação de sucesso |
| Menu mobile | Abre, fecha e fecha ao selecionar uma seção |
| Tela de 320 px | Sem rolagem horizontal |
| Desktop em 1440 px | Revisão realizada |

**Não testados:** Lighthouse, conexão 4G e matriz completa de navegadores.

## Entrega e publicação

A pasta `dist` pode ser publicada no **GitHub Pages**, **Netlify** ou **Vercel**.

- O Sites permanece privado por padrão.
- O Git do Sites não substitui o GitHub da equipe nem comprova a contribuição dos integrantes.
- O projeto no Figma não foi criado.

> **Antes do uso comercial:** atualize os contatos e a política de privacidade.
