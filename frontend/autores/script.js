// URL base do módulo de autores da API NestJS
const API_URL = 'http://localhost:3000/autores';

// Elementos do HTML
const formAutor = document.querySelector('#form-autor');
const inputNome = document.querySelector('#nome');
const inputNacionalidade = document.querySelector('#nacionalidade');
const inputAnoNascimento = document.querySelector('#ano_nascimento');
const listaAutores = document.querySelector('#lista-autores');
const mensagem = document.querySelector('#mensagem');

// Variável para identificar se estamos editando um autor
let autorEmEdicao = null;

// Função para recuperar o token JWT salvo no localStorage após o login
function obterToken() {
    return localStorage.getItem('token_biblioteca'); 
}

// Função que busca todos os autores (GET /autores)
async function buscarAutores(){
    try {
        const resposta = await fetch(API_URL);
        if (!resposta.ok){
            throw new Error('Não foi possível buscar os autores');
        }
        const autores = await resposta.json();
        mostrarAutores(autores);
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

// Função responsável por exibir os autores na tabela
function mostrarAutores(autores){
    listaAutores.innerHTML = '';
    
    if (autores.length === 0){
        listaAutores.innerHTML = `
        <tr class="linha-vazia">
            <td colspan="5">Nenhum autor cadastrado.</td>
        </tr> 
        `;
        return;
    }

    autores.forEach((autor) => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${autor.id}</td>
            <td>${autor.nome}</td>
            <td>${autor.nacionalidade || 'Não informada'}</td>
            <td>${autor.ano_nascimento || 'Não informado'}</td>
            <td>
                <button class="botao botao-editar" onclick="editarAutor(${autor.id})"> Editar </button>
                <button class="botao botao-excluir" onclick="excluirAutor(${autor.id})"> Excluir </button>
            </td>
        `;
        listaAutores.appendChild(linha);
    });
}

// Função para cadastrar ou atualizar autores no banco de dados (POST / PUT)
async function cadastrarAutor(event){
    event.preventDefault();

    // Monta o objeto com as chaves exatas mapeadas
    const autor = {
        nome: inputNome.value,
        nacionalidade: inputNacionalidade.value,
        ano_nascimento: inputAnoNascimento.value ? Number(inputAnoNascimento.value) : null
    };

    try {
        if (autorEmEdicao !== null){
            await atualizarAutor(autorEmEdicao, autor);
            return;
        }

        const token = obterToken();
        if (!token) {
            throw new Error('Você precisa estar logado para cadastrar um autor.');
        }

        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(autor)
        });

        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.message || 'Não foi possível cadastrar o autor');
        }

        mostrarMensagem('Autor cadastrado com sucesso', 'sucesso');
        formAutor.reset();
        buscarAutores();
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

// Função para buscar dados para edição (GET /autores/id)
async function editarAutor(id){
    try{
        const resposta = await fetch(`${API_URL}/${id}`);
        if(!resposta.ok){
            throw new Error('Autor não encontrado.');
        }
        const autor = await resposta.json();
        
        inputNome.value = autor.nome;
        inputNacionalidade.value = autor.nacionalidade || '';
        inputAnoNascimento.value = autor.ano_nascimento || '';
        
        autorEmEdicao = id;
        document.querySelector('#botao-salvar').textContent = 'Salvar alterações';
    } catch(erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

// Função para atualizar dados do autor (PUT /autores/id)
async function atualizarAutor(id, autor){
    try {
        const token = obterToken();
        if (!token) {
            throw new Error('Você precisa estar logado para atualizar um autor.');
        }

        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(autor)
        });

        if(!resposta.ok){
            const erro = await resposta.json();
            throw new Error(erro.message || 'Não foi possível atualizar o autor');
        }

        mostrarMensagem('Autor atualizado com sucesso!', 'sucesso');
        autorEmEdicao = null;
        formAutor.reset();
        document.querySelector('#botao-salvar').textContent = 'Cadastrar autor';
        buscarAutores();
    } catch(erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

// Função para remover um autor (DELETE /autores/id)
async function excluirAutor(id){
    const confirmar = confirm('Deseja realmente excluir este autor?');
    if (!confirmar){
        return;
    }
    
    try {
        const token = obterToken();
        if (!token) {
            throw new Error('Você precisa estar logado para excluir um autor.');
        }

        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!resposta.ok){
            const erro = await resposta.json();
            throw new Error(erro.message || 'Não foi possível excluir o autor.');
        }

        mostrarMensagem('Autor excluído com sucesso!', 'sucesso');
        buscarAutores();
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

// Função para exibir os balões de mensagens em tela (Sucesso / Erro)
function mostrarMensagem(texto, tipo){
    mensagem.textContent = texto;
    
    // Aplica as classes dinamicamente baseadas no seu CSS padrão
    if (tipo === 'sucesso') {
        mensagem.className = 'mensagem mensagem-sucesso';
    } else {
        mensagem.className = 'mensagem mensagem-erro';
    }
    
    mensagem.style.display = 'block';
    
    setTimeout(() => {
        mensagem.textContent = '';
        mensagem.style.display = 'none';
        mensagem.className = 'mensagem';
    }, 4000);
}

// Inicializadores globais
formAutor.addEventListener('submit', cadastrarAutor);

buscarAutores();
