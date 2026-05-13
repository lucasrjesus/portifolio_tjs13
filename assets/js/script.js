// =========================================
// ELEMENTOS
// =========================================

const about =
    document.querySelector('#about')

const swiperWrapper =
    document.querySelector('.swiper-wrapper')

const formulario =
    document.querySelector('#formulario')

const emailRegex =
    /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/

// =========================================
// CURSOR GLOW
// =========================================

const glow =
    document.querySelector('.cursor-glow')

window.addEventListener('mousemove', e => {

    if(!glow) return

    glow.style.left =
        e.clientX + 'px'

    glow.style.top =
        e.clientY + 'px'
})

// =========================================
// ANIMAÇÃO AO SCROLL
// =========================================

const observer =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.classList.add('show')
            }
        })

    }, {
        threshold: 0.1
    })

function observarElementos(){

    const elementos =
        document.querySelectorAll(
            '.hero-container, .about-container, .project-card, .contact-container'
        )

    elementos.forEach(el => {

        el.classList.add('hidden')

        observer.observe(el)
    })
}

// =========================================
// SOBRE MIM
// =========================================

async function getAboutGitHub(){

    try{

        const resposta =
            await fetch(
                'https://api.github.com/users/lucasrjesus'
            )

        const perfil =
            await resposta.json()

        about.innerHTML = `

            <figure class="about-image">
                <img
                    src="${perfil.avatar_url}"
                    alt="${perfil.name}"
                >
            </figure>

            <article class="about-content">

                <h2>Sobre mim</h2>

                <p>
                    Desenvolvedor Full Stack apaixonado
                    por tecnologia, interfaces modernas
                    e experiências digitais intuitivas.
                    Busco criar aplicações com design
                    limpo, performance e foco total
                    na experiência do usuário.
                </p>

                <p>
                    Atualmente estudo desenvolvimento
                    web utilizando JavaScript,
                    TypeScript, React, Node.js e
                    tecnologias modernas do ecossistema
                    Front-end e Back-end.
                </p>

                <div class="about-buttons-data">

                    <div class="buttons-container">

                        <a
                            href="${perfil.html_url}"
                            target="_blank"
                            class="botao"
                        >
                            GitHub
                        </a>

                        <a
                            href="./assets/docs/Lucas Jesus - Tecnologia.pdf"
                            target="_blank"
                            class="botao-outline"
                        >
                            Currículo
                        </a>

                    </div>

                    <div class="data-container">

                        <div class="data-item">
                            <span class="data-number">
                                ${perfil.followers}
                            </span>

                            <span class="data-label">
                                Seguidores
                            </span>
                        </div>

                        <div class="data-item">
                            <span class="data-number">
                                ${perfil.public_repos}
                            </span>

                            <span class="data-label">
                                Repositórios
                            </span>
                        </div>

                    </div>

                </div>

            </article>

        `

        observarElementos()

    }catch(error){

        console.error(
            'Erro ao buscar dados do GitHub',
            error
        )
    }
}

// =========================================
// PROJETOS
// =========================================

async function getProjectsGitHub(){

    try{

        const resposta =
            await fetch(
                'https://api.github.com/users/lucasrjesus/repos?sort=updated&per_page=6'
            )

        const repositorios =
            await resposta.json()

        swiperWrapper.innerHTML = ''

        const linguagens = {

            JavaScript: 'javascript',

            TypeScript: 'typescript',

            HTML: 'html',

            CSS: 'css',

            GitHub: 'github',
        }

        repositorios.forEach(repositorio => {

            const linguagem =
                repositorio.language || 'GitHub'

            const icone =
                linguagens[linguagem]
                ?? linguagens['GitHub']

            const urlIcone =
                `./assets/icons/languages/${icone}.svg`

            const nomeFormatado =
                repositorio.name
                    .replace(/[-_]/g, ' ')
                    .replace(/[^a-zA-Z0-9\s]/g, '')
                    .replace(/\s+t[a-z0-9]+$/i, '')
                    .toUpperCase()

            const truncar =
                (texto, limite) =>
                    texto.length > limite
                        ? texto.substring(0, limite) + '...'
                        : texto

            const descricao =
                repositorio.description
                    ? truncar(repositorio.description, 110)
                    : 'Projeto desenvolvido com tecnologias modernas.'

            const tags =
                repositorio.topics?.length > 0
                    ? repositorio.topics
                        .slice(0, 3)
                        .map(
                            topic =>
                                `<span class="tag">${topic}</span>`
                        )
                        .join('')
                    : `<span class="tag">${linguagem}</span>`

            const botaoDeploy =
                repositorio.homepage
                    ? `
                        <a
                            href="${repositorio.homepage}"
                            target="_blank"
                            class="botao-outline botao-sm"
                        >
                            Deploy
                        </a>
                    `
                    : ''

            swiperWrapper.innerHTML += `

                <div class="swiper-slide">

                    <article class="project-card">

                        <figure class="project-image">

                            <img
                                src="${urlIcone}"
                                alt="${linguagem}"
                            >

                        </figure>

                        <div class="project-content">

                            <h3>
                                ${nomeFormatado}
                            </h3>

                            <p>
                                ${descricao}
                            </p>

                            <div class="project-tags">
                                ${tags}
                            </div>

                            <div class="project-buttons">

                                <a
                                    href="${repositorio.html_url}"
                                    target="_blank"
                                    class="botao botao-sm"
                                >
                                    GitHub
                                </a>

                                ${botaoDeploy}

                            </div>

                        </div>

                    </article>

                </div>

            `
        })

        iniciarSwiper()

        iniciarCards3D()

        observarElementos()

    }catch(error){

        console.error(
            'Erro ao buscar projetos',
            error
        )
    }
}

// =========================================
// SWIPER
// =========================================

function iniciarSwiper(){

    new Swiper('.projects-swiper', {

        slidesPerView: 1,

        spaceBetween: 30,

        loop: true,

        speed: 900,

        autoplay: {

            delay: 4000,

            disableOnInteraction: false,

            pauseOnMouseEnter: true,
        },

        breakpoints: {

            768: {

                slidesPerView: 2,
            },

            1024: {

                slidesPerView: 3,
            }
        },

        pagination: {

            el: '.swiper-pagination',

            clickable: true,
        },

        navigation: {

            nextEl: '.swiper-button-next',

            prevEl: '.swiper-button-prev',
        },

        grabCursor: true,
    })
}

// =========================================
// EFEITO 3D + GLOW NOS CARDS
// =========================================

function iniciarCards3D(){

    const cards =
        document.querySelectorAll('.project-card')

    cards.forEach(card => {

        card.addEventListener('mousemove', e => {

            const rect =
                card.getBoundingClientRect()

            const x =
                e.clientX - rect.left

            const y =
                e.clientY - rect.top

            card.style.setProperty(
                '--x',
                `${x}px`
            )

            card.style.setProperty(
                '--y',
                `${y}px`
            )

            const rotateY =
                ((x / rect.width) - 0.5) * 10

            const rotateX =
                ((y / rect.height) - 0.5) * -10

            card.style.transform = `
                perspective(1000px)
                rotateY(${rotateY}deg)
                rotateX(${rotateX}deg)
                translateY(-10px)
            `
        })

        card.addEventListener('mouseleave', () => {

            card.style.transform = `
                perspective(1000px)
                rotateY(0)
                rotateX(0)
                translateY(0)
            `
        })
    })
}

// =========================================
// VALIDAÇÃO FORMULÁRIO
// =========================================

formulario.addEventListener('submit', function(event){

    event.preventDefault()

    document
        .querySelectorAll('form span')
        .forEach(span => span.innerHTML = '')

    let isValid = true

    const nome =
        document.querySelector('#nome')

    const erroNome =
        document.querySelector('#erro-nome')

    if(nome.value.trim().length < 3){

        erroNome.innerHTML =
            'Digite um nome válido'

        nome.focus()

        isValid = false
    }

    const email =
        document.querySelector('#email')

    const erroEmail =
        document.querySelector('#erro-email')

    if(!email.value.trim().match(emailRegex)){

        erroEmail.innerHTML =
            'Digite um e-mail válido'

        if(isValid) email.focus()

        isValid = false
    }

    const assunto =
        document.querySelector('#assunto')

    const erroAssunto =
        document.querySelector('#erro-assunto')

    if(assunto.value.trim().length < 5){

        erroAssunto.innerHTML =
            'O assunto deve ter no mínimo 5 caracteres'

        if(isValid) assunto.focus()

        isValid = false
    }

    const mensagem =
        document.querySelector('#mensagem')

    const erroMensagem =
        document.querySelector('#erro-mensagem')

    if(mensagem.value.trim().length === 0){

        erroMensagem.innerHTML =
            'Digite uma mensagem'

        if(isValid) mensagem.focus()

        isValid = false
    }

    if(isValid){

        const submitButton =
            formulario.querySelector(
                'button[type="submit"]'
            )

        submitButton.disabled = true

        submitButton.textContent =
            'Enviando...'

        formulario.submit()
    }
})

// =========================================
// INICIAR
// =========================================

getAboutGitHub()

getProjectsGitHub()