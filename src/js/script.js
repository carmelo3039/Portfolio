window.addEventListener('scroll', () => {
  const header = document.querySelector('header')
  header.classList.toggle('sticky', window.scrollY > 0)
})

// Menu Mobile
const toggle = document.getElementById('toggle')
const menu = document.querySelector('.menu')
const menuItems = document.querySelectorAll('.menu li')

// Atribuir índice para animação escalonada
menuItems.forEach((item, index) => {
  item.style.setProperty('--i', index)
})

// Toggle menu
if (toggle) {
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active')
    menu.classList.toggle('active')
    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : ''
  })
}

// Fechar menu ao clicar em um link
menuItems.forEach(item => {
  item.addEventListener('click', () => {
    toggle.classList.remove('active')
    menu.classList.remove('active')
    document.body.style.overflow = ''
  })
})

// Fechar menu ao clicar fora dele
document.addEventListener('click', (e) => {
  if (menu.classList.contains('active') && 
      !menu.contains(e.target) && 
      !toggle.contains(e.target)) {
    toggle.classList.remove('active')
    menu.classList.remove('active')
    document.body.style.overflow = ''
  }
})

// Atualizar ano do copyright automaticamente
const currentYearElement = document.getElementById('currentYear')
if (currentYearElement) {
  currentYearElement.textContent = new Date().getFullYear()
}

// ScrollReveal Animations
window.addEventListener('load', () => {
  if (typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
      reset: false,
      distance: '5rem',
      duration: 2000,
      delay: 200,
      easing: 'ease-in-out'
    })

    // Banner Animation
    sr.reveal('.banner .textBx h2', {
      delay: 300,
      origin: 'left'
    })
    sr.reveal('.banner .textBx h3', {
      delay: 500,
      origin: 'left'
    })
    sr.reveal('.banner .textBx .btn', {
      delay: 700,
      origin: 'left'
    })

    // About Section
    sr.reveal('.about .heading', {
      delay: 300,
      origin: 'top'
    })
    sr.reveal('.about .contentBx', {
      delay: 400,
      origin: 'left'
    })
    sr.reveal('.about .w50 img', {
      delay: 500,
      origin: 'right'
    })

    // Services Section
    sr.reveal('.service .heading', {
      delay: 300,
      origin: 'top'
    })
    sr.reveal('.service .servicesBx', {
      delay: 400,
      origin: 'bottom',
      interval: 150
    })

    // Work Section
    sr.reveal('.work .heading', {
      delay: 300,
      origin: 'top'
    })
    sr.reveal('.work .workBx', {
      delay: 400,
      origin: 'bottom',
      interval: 200
    })
    sr.reveal('.work .heading .btn', {
      delay: 600,
      origin: 'bottom'
    })

    // Testimonial Section
    sr.reveal('.testimonial .heading', {
      delay: 300,
      origin: 'top'
    })
    sr.reveal('.testimonial .testimonialBx', {
      delay: 400,
      origin: 'bottom',
      interval: 200
    })

    // Contact Section
    sr.reveal('.contact .heading', {
      delay: 300,
      origin: 'top'
    })
    sr.reveal('.contact .contact-info', {
      delay: 400,
      origin: 'left'
    })
    sr.reveal('.contact .contact-info .box', {
      delay: 500,
      origin: 'left',
      interval: 150
    })
    sr.reveal('.contact .formBx', {
      delay: 500,
      origin: 'right'
    })

    // Footer
    sr.reveal('footer .copyright', {
      delay: 400,
      origin: 'bottom'
    })
    sr.reveal('footer .social a', {
      delay: 500,
      origin: 'bottom',
      interval: 100
    })
  }
})