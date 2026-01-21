const formulario = document.querySelector('#form-post');
const titulo = document.querySelector('#titulo-post');
const conteudo = document.querySelector('#conteudo-post');

const tituloRenderizar = document.querySelector('#titulo-renderizado');
const conteudoRenderizar = document.querySelector('#conteudo-renderizado');


formulario.addEventListener('submit', function (event) {
    event.preventDefault();

    const data = {
        title: titulo.value,
        body: conteudo.value,
        userId: 1
    };

    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-type': 'application/json; charset=UTF-8'
        }
    })
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        
        tituloRenderizar.innerHTML = data.title;
        conteudoRenderizar.innerHTML = data.body;

        formulario.reset();
    })
    .catch(function (error) {
        console.error('Erro ao enviar o post:', error);
    });
});
