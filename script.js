const historyData = [
    { year: "1950 - 1974", title: "Contexto Nacional y Modelo Desarrollista", image: "img/CL.jpg", desc: "Este periodo marcó la adopción de la 'Tecnología Educativa' bajo el Frente Nacional. El docente era visto como un técnico y la educación como una herramienta de capital humano para la industria, priorizando la eficiencia sobre el pensamiento crítico.", type: "Hito Social" },
    { year: "1975 - 1980", title: "La Crisis de la Práctica Pedagógica", image: "img/Cond.jpg", desc: "Se impone la figura del maestro administrador. La tecnificación generó una crisis de identidad en el magisterio, lo que impulsó a los docentes a organizarse para recuperar su estatus como intelectuales y sujetos de saber pedagógico.", type: "Crisis de Identidad" },
    { year: "1982", title: "Surgimiento del Movimiento Pedagógico", image: "img/Sind.jpg", desc: "Hito fundamental ocurrido en el XI Congreso de FECODE en Bucaramanga. Aquí se declara que la lucha del magisterio es pedagógica. El movimiento nace para defender la educación pública y transformar la sociedad desde el aula.", type: "Hito Fundacional" },
    { year: "1984 - 1993", title: "Formación del Maestro en Investigación", image: "img/prof.jpg", desc: "Se promueve la 'Investigación-Acción'. El docente se convierte en un investigador de su propia práctica, rompiendo con la idea de ser un simple transmisor y empezando a producir conocimiento desde su realidad escolar.", type: "Innovación Académica" },
    { year: "1994", title: "Consolidación: Ley General de Educación", image: "img/Ly1.jpg", desc: "La Ley 115 representa el logro legislativo más importante del movimiento. Introdujo la autonomía escolar, el Proyecto Educativo Institucional (PEI) y reconoció legalmente la importancia del gobierno escolar participativo.", type: "Logro Legislativo" },
    { year: "Siglo XXI", title: "La Educación en la Sociedad del Cambio", image: "img/crit.jpg", desc: "Los desafíos actuales incluyen la globalización y la estandarización. Se defiende la escuela como un territorio de paz y democracia, donde se formen ciudadanos con ética y capacidad crítica ante los cambios del nuevo siglo.", type: "Perspectiva Futura" }
];

const pensadores = [
    { n: "Paulo Freire", i: "img/Paulo.jpg", a: "Inspirador de la pedagogía crítica, propuso la educación como diálogo." },
    { n: "Estanislao Zuleta", i: "img/zuleta.jpg", a: "Defendió el derecho a la duda y el pensamiento crítico en la escuela colombiana." },
    { n: "Abel Rodríguez", i: "img/abel.jpg", a: "Líder fundamental en la unificación de la lucha docente y el saber académico." },
    { n: "Martha C. Herrera", i: "img/Martha.jfif", a: "Historiadora esencial para comprender el papel del docente en Colombia." }
];

function load() {
    const tl = document.getElementById('timeline');
    historyData.forEach((item, index) => {
        const side = index % 2 === 0 ? 'left' : 'right';
        const div = document.createElement('div');
        div.className = `event ${side}`;
        div.innerHTML = `
            <div class="content">
                <div class="img-box"><img src="${item.image}" alt="${item.title}"></div>
                <div class="text-box">
                    <h3>${item.year}</h3>
                    <h4>${item.title}</h4>
                    <p>${item.desc.substring(0, 100)}...</p>
                </div>
            </div>
        `;
        div.onclick = () => {
            document.getElementById('modal-img-holder').innerHTML = `<img src="${item.image}">`;
            document.getElementById('modal-title').innerText = item.title;
            document.getElementById('modal-desc').innerText = item.desc;
            document.getElementById('modal-meta').innerHTML = `<strong>Enfoque:</strong> ${item.type}`;
            document.getElementById('modal').style.display = 'block';
        };
        tl.appendChild(div);
        new IntersectionObserver(e => { if(e[0].isIntersecting) div.classList.add('visible'); }).observe(div);
    });

    const pg = document.getElementById('pensadores');
    pensadores.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card-pensador';
        card.innerHTML = `<img src="${p.i}"><h3>${p.n}</h3><p>${p.a}</p>`;
        pg.appendChild(card);
    });
}

const fab = document.getElementById('btn-flotante');
const gal = document.getElementById('galeria-section');
const tsec = document.getElementById('timeline-section');

fab.onclick = () => {
    const isShowingGallery = gal.style.display === 'block';
    gal.style.display = isShowingGallery ? 'none' : 'block';
    tsec.style.display = isShowingGallery ? 'block' : 'none';
    window.scrollTo(0,0);
};

document.querySelector('.close').onclick = () => document.getElementById('modal').style.display = 'none';
window.onclick = (e) => { if (e.target == document.getElementById('modal')) document.getElementById('modal').style.display = 'none'; };

load();