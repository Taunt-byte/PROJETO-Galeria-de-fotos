/*
 * Galeria de Fotos — JavaScript puro, sem dependências.
 * Funciona abrindo o index.html direto no navegador.
 */
(function () {
    'use strict'

    const grid = document.getElementById('grid')
    const filtersEl = document.getElementById('filters')
    const searchEl = document.getElementById('search')
    const emptyEl = document.getElementById('empty')
    const favToggle = document.getElementById('favToggle')
    const favCount = document.getElementById('favCount')

    const state = {
        city: null,          // null = todas
        query: '',
        onlyFavs: false,
        favs: loadFavs()
    }

    // ---------- Favoritos (salvos no navegador) ----------
    function loadFavs() {
        try {
            return new Set(JSON.parse(localStorage.getItem('galeria:favs')) || [])
        } catch (e) {
            return new Set()
        }
    }

    function saveFavs() {
        try {
            localStorage.setItem('galeria:favs', JSON.stringify([...state.favs]))
        } catch (e) { /* navegador sem localStorage: ignora */ }
    }

    // ---------- Utilidades ----------
    const normalize = text => text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')

    function el(tag, attrs = {}, children = []) {
        const node = document.createElement(tag)
        Object.entries(attrs).forEach(([key, value]) => {
            if (key === 'class') node.className = value
            else if (key === 'text') node.textContent = value
            else node.setAttribute(key, value)
        })
        children.forEach(child => node.append(child))
        return node
    }

    const heartSvg = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-10-9.3C.4 8.6 2.2 4.5 6 4.5c2.2 0 3.6 1.2 4.5 2.5h3c.9-1.3 2.3-2.5 4.5-2.5 3.8 0 5.6 4.1 4 7.2C19.5 16.4 12 21 12 21Z" transform="translate(0 -.5)"/></svg>'

    // ---------- Montagem do mosaico ----------
    function renderGrid() {
        PHOTOS.forEach((photo, index) => {
            const img = el('img', {
                src: photo.src,
                alt: `${photo.title} — ${photo.city}`,
                loading: 'lazy'
            })

            const favBtn = el('button', {
                class: 'pin__fav',
                type: 'button',
                'aria-label': 'Favoritar',
                'data-index': index
            })
            favBtn.innerHTML = heartSvg + '<span>Salvar</span>'

            const info = el('div', { class: 'pin__info' }, [
                el('strong', { text: photo.title }),
                el('span', { class: 'tag', text: photo.city })
            ])

            const pin = el('article', {
                class: `pin pin--${photo.shape || 'square'}`,
                'data-index': index,
                tabindex: '0'
            }, [el('div', { class: 'pin__media' }, [img, favBtn]), info])

            pin.style.animationDelay = `${index * 60}ms`
            grid.append(pin)
        })
    }

    // ---------- Botões de filtro (um por cidade) ----------
    function renderFilters() {
        const cities = [...new Set(PHOTOS.map(p => p.city))]
        const options = [null, ...cities]

        options.forEach(city => {
            const count = city === null
                ? PHOTOS.length
                : PHOTOS.filter(p => p.city === city).length

            const btn = el('button', {
                class: 'chip',
                type: 'button',
                'aria-pressed': String(city === state.city)
            }, [
                city || 'Todas',
                el('span', { class: 'chip__count', text: String(count) })
            ])

            btn.addEventListener('click', () => {
                state.city = city
                filtersEl.querySelectorAll('.chip').forEach(chip =>
                    chip.setAttribute('aria-pressed', String(chip === btn)))
                applyFilters()
            })
            filtersEl.append(btn)
        })
    }

    // ---------- Aplica cidade + busca + favoritos ----------
    function isVisible(photo, index) {
        const matchCity = state.city === null || photo.city === state.city
        const q = normalize(state.query)
        const matchQuery = !q || normalize(`${photo.title} ${photo.city}`).includes(q)
        const matchFav = !state.onlyFavs || state.favs.has(index)
        return matchCity && matchQuery && matchFav
    }

    function applyFilters() {
        let visible = 0
        grid.querySelectorAll('.pin').forEach(pin => {
            const index = Number(pin.dataset.index)
            const show = isVisible(PHOTOS[index], index)
            pin.hidden = !show
            if (show) visible++
        })
        emptyEl.hidden = visible > 0
    }

    function updateFavUI() {
        grid.querySelectorAll('.pin__fav').forEach(btn => {
            const saved = state.favs.has(Number(btn.dataset.index))
            btn.classList.toggle('is-saved', saved)
            btn.querySelector('span').textContent = saved ? 'Salva' : 'Salvar'
        })
        favCount.textContent = state.favs.size
        favCount.hidden = state.favs.size === 0
    }

    // ---------- Visualizador (lightbox) ----------
    const lightbox = document.getElementById('lightbox')
    const lightboxImg = document.getElementById('lightboxImg')
    const lightboxTitle = document.getElementById('lightboxTitle')
    const lightboxCity = document.getElementById('lightboxCity')
    let current = -1

    function visibleIndexes() {
        return [...grid.querySelectorAll('.pin:not([hidden])')]
            .map(pin => Number(pin.dataset.index))
    }

    function openLightbox(index) {
        current = index
        const photo = PHOTOS[index]
        lightboxImg.src = photo.src
        lightboxImg.alt = `${photo.title} — ${photo.city}`
        lightboxTitle.textContent = photo.title
        lightboxCity.textContent = photo.city
        lightbox.hidden = false
        document.body.classList.add('no-scroll')
    }

    function closeLightbox() {
        lightbox.hidden = true
        document.body.classList.remove('no-scroll')
        const pin = grid.querySelector(`.pin[data-index="${current}"]`)
        if (pin) pin.focus()
    }

    function step(direction) {
        const list = visibleIndexes()
        if (!list.length) return
        const pos = list.indexOf(current)
        const next = list[(pos + direction + list.length) % list.length]
        openLightbox(next)
    }

    // ---------- Eventos ----------
    grid.addEventListener('click', event => {
        const fav = event.target.closest('.pin__fav')
        if (fav) {
            const index = Number(fav.dataset.index)
            state.favs.has(index) ? state.favs.delete(index) : state.favs.add(index)
            saveFavs()
            updateFavUI()
            applyFilters()
            return
        }
        const pin = event.target.closest('.pin')
        if (pin) openLightbox(Number(pin.dataset.index))
    })

    grid.addEventListener('keydown', event => {
        const pin = event.target.closest('.pin')
        if (pin && event.target === pin && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault()
            openLightbox(Number(pin.dataset.index))
        }
    })

    lightbox.addEventListener('click', event => {
        const action = event.target.dataset.action
        if (action === 'close' || event.target === lightbox) closeLightbox()
        if (action === 'prev') step(-1)
        if (action === 'next') step(1)
    })

    document.addEventListener('keydown', event => {
        if (lightbox.hidden) return
        if (event.key === 'Escape') closeLightbox()
        if (event.key === 'ArrowLeft') step(-1)
        if (event.key === 'ArrowRight') step(1)
    })

    searchEl.addEventListener('input', () => {
        state.query = searchEl.value.trim()
        applyFilters()
    })

    favToggle.addEventListener('click', () => {
        state.onlyFavs = !state.onlyFavs
        favToggle.setAttribute('aria-pressed', String(state.onlyFavs))
        applyFilters()
    })

    // Painel "Sobre"
    const aboutToggle = document.getElementById('aboutToggle')
    const about = document.getElementById('about')
    aboutToggle.addEventListener('click', () => {
        const open = about.hidden
        about.hidden = !open
        aboutToggle.setAttribute('aria-expanded', String(open))
    })

    // ---------- Início ----------
    renderFilters()
    renderGrid()
    updateFavUI()
    applyFilters()
})()
