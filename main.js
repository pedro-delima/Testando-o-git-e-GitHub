let tagH1 = window.document.querySelector('h1');

const clicar = () => {
    tagH1.style.color = 'gray'; 
}

tagH1.addEventListener('click', clicar);