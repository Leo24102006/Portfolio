/* --- DICTIONNAIRE DE TRADUCTION COMPLET --- */
const dictionnaireTraductions = {
    fr: {
        nav_accueil: "Vestiaire", nav_competences: "Atouts", nav_parcours: "Carrière", nav_projets: "Tactiques", nav_contact: "Recrutement",
        hero_sous_titre: "Plan de jeu :", hero_titre: 'ÉTUDIANT <span class="texte-surligne">DÉVELOPPEUR</span>',
        hero_desc: "Actuellement en 2ème année de <strong>BUT Informatique</strong>.<br>Discipline du <strong>Judo</strong>. Précision des <strong>Fléchettes</strong>. Esprit d'équipe du <strong>Football</strong>.",
        btn_projets: "Voir les Stratégies", btn_contact: "Me Recruter",
        titre_section_competences: "Inventaire Technique", competence_titre_web: '<i class="fas fa-globe"></i> Web & Scripting', competence_titre_logiciel: '<i class="fas fa-desktop"></i> Logiciel & Objet', competence_titre_donnees: '<i class="fas fa-database"></i> Données & Outils',
        titre_section_parcours: "Historique des Saisons",
        parcours_1_titre: "BUT Informatique (2ème Année)", parcours_1_desc: "Spécialisation développement. Java avancé et Agile.",
        parcours_2_titre: "BUT Informatique (1ère Année)", parcours_2_desc: "Bases : C, Java, Web, BDD et Réseaux.",
        parcours_3_titre: "Obtention du Baccalauréat", parcours_3_desc: "Diplôme obtenu. Début de la spécialisation numérique.",
        titre_section_projets: "Mes Tactiques (Projets)", indice_clic_projet: 'Cliquez pour analyser <i class="fas fa-search"></i>', badge_statut_en_cours: "EN COURS",
        projet_1_titre: "Pacman Legacy", projet_2_titre: "Music Platform", projet_3_titre: "Music Synthesizer", projet_4_titre: "Projet Marathon (Ska)", projet_5_titre: "Quiz Cocktail", projet_6_titre: "CinéHub (Avis Films)", projet_7_titre: "Code Game Jam",
        titre_section_contact: "Zone de Transfert", sous_titre_contact: "Prêt pour un stage ou une alternance ?",
        texte_bouton_cv_fr: "CV Français", texte_bouton_cv_en: "English Resume",
        texte_pied_page_droits: "Tous droits réservés.", texte_pied_page_technique: "Fait Main (HTML/CSS/JS) - Thème Tactique", 
        texte_bouton_github: "Voir le code GitHub"
    },
    en: {
        nav_accueil: "Locker Room", nav_competences: "Assets", nav_parcours: "Career", nav_projets: "Tactics", nav_contact: "Recruitment",
        hero_sous_titre: "Game Plan:", hero_titre: 'STUDENT <span class="texte-surligne">DEVELOPER</span>',
        hero_desc: "Currently in 2nd year of <strong>Computer Science Degree</strong>.<br>Discipline of <strong>Judo</strong>. Precision of <strong>Darts</strong>. Team spirit of <strong>Football</strong>.",
        btn_projets: "View Tactics", btn_contact: "Scout Me",
        titre_section_competences: "Technical Inventory", competence_titre_web: '<i class="fas fa-globe"></i> Web & Scripting', competence_titre_logiciel: '<i class="fas fa-desktop"></i> Software & Object', competence_titre_donnees: '<i class="fas fa-database"></i> Data & Tools',
        titre_section_parcours: "Season History",
        parcours_1_titre: "CS Degree (2nd Year)", parcours_1_desc: "Specialization in dev. Advanced Java and Agile.",
        parcours_2_titre: "CS Degree (1st Year)", parcours_2_desc: "Basics: C, Java, Web, DB and Networks.",
        parcours_3_titre: "High School Diploma", parcours_3_desc: "Graduated. Start of digital specialization.",
        titre_section_projets: "My Tactics (Projects)", indice_clic_projet: 'Click to analyze <i class="fas fa-search"></i>', badge_statut_en_cours: "WIP",
        projet_1_titre: "Pacman Legacy", projet_2_titre: "Music Platform", projet_3_titre: "Music Synthesizer", projet_4_titre: "Marathon Project (Ska)", projet_5_titre: "Cocktail Quiz", projet_6_titre: "CinéHub (Movie Reviews)", projet_7_titre: "Game Jam Code",
        titre_section_contact: "Transfer Zone", sous_titre_contact: "Ready for an internship?",
        texte_bouton_cv_fr: "French CV", texte_bouton_cv_en: "English Resume",
        texte_pied_page_droits: "All rights reserved.", texte_pied_page_technique: "Handmade (HTML/CSS/JS) - Tactical Theme", 
        texte_bouton_github: "View on GitHub"
    },
    es: {
        nav_accueil: "Vestuario", nav_competences: "Ventajas", nav_parcours: "Carrera", nav_projets: "Tácticas", nav_contact: "Reclutamiento",
        hero_sous_titre: "Plan de Juego:", hero_titre: 'ESTUDIANTE <span class="texte-surligne">DESARROLLADOR</span>',
        hero_desc: "Actualmente en 2º año de <strong>Grado en Informática</strong>.<br>Disciplina del <strong>Judo</strong>. Precisión de los <strong>Dardos</strong>. Espíritu de equipo del <strong>Fútbol</strong>.",
        btn_projets: "Ver Tácticas", btn_contact: "Reclutarme",
        titre_section_competences: "Inventario Técnico", competence_titre_web: '<i class="fas fa-globe"></i> Web y Scripting', competence_titre_logiciel: '<i class="fas fa-desktop"></i> Software y Objeto', competence_titre_donnees: '<i class="fas fa-database"></i> Datos y Herramientas',
        titre_section_parcours: "Historial de Temporadas",
        parcours_1_titre: "Grado Informática (2º Año)", parcours_1_desc: "Especialización en desarrollo. Java avanzado y Agile.",
        parcours_2_titre: "Grado Informática (1er Año)", parcours_2_desc: "Fundamentos: C, Java, Web, BD y Redes.",
        parcours_3_titre: "Bachillerato", parcours_3_desc: "Graduado. Inicio de la especialización digital.",
        titre_section_projets: "Mis Tácticas (Proyectos)", indice_clic_projet: 'Clic para analizar <i class="fas fa-search"></i>', badge_statut_en_cours: "EN CURSO",
        projet_1_titre: "Clon de Pacman", projet_2_titre: "Plataforma de Música", projet_3_titre: "Sintetizador Musical", projet_4_titre: "Proyecto Maratón (Ska)", projet_5_titre: "Quiz Coctel", projet_6_titre: "CinéHub (Reseñas)", projet_7_titre: "Code Game Jam",
        titre_section_contact: "Zona de Traspasos", sous_titre_contact: "¿Listo para una pasantía?",
        texte_bouton_cv_fr: "CV Francés", texte_bouton_cv_en: "CV Inglés",
        texte_pied_page_droits: "Todos los derechos reservados.", texte_pied_page_technique: "Hecho a mano (HTML/CSS/JS) - Tema Táctico", 
        texte_bouton_github: "Ver en GitHub"
    }
};

/* --- FONCTION : CHANGER LA LANGUE --- */
function changerLaLangueDuSite(langue) {
    document.getElementById('bouton-langue').innerHTML = langue.toUpperCase() + ' <i class="fas fa-caret-down"></i>';
    
    const elementsTraductibles = document.querySelectorAll('[data-traduction]');
    elementsTraductibles.forEach(element => {
        const cle = element.getAttribute('data-traduction');
        if (dictionnaireTraductions[langue][cle]) {
            element.innerHTML = dictionnaireTraductions[langue][cle];
        }
    });
}

/* --- GESTION DE LA MODALE PROJET --- */
function ouvrirFenetreProjet(id) {
    const fenetreModale = document.getElementById('ecran-sombre-modale');
    
    // Récupération des informations cachées (Variables Github)
    const titre = document.getElementById(`info-projet-${id}-titre`).value;
    const description = document.getElementById(`info-projet-${id}-description`).value;
    const technologies = document.getElementById(`info-projet-${id}-technologies`).value;
    const lienGithub = document.getElementById(`info-projet-${id}-lien-github`).value;

    // Remplissage de la fenêtre
    document.getElementById('titre-projet-modale').innerText = titre;
    document.getElementById('description-projet-modale').innerText = description;
    document.getElementById('technologies-projet-modale').innerText = technologies;
    document.getElementById('lien-github-modale').href = lienGithub;

    // Affichage
    fenetreModale.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Empêche le défilement de l'arrière-plan
}

function fermerFenetreProjet() {
    document.getElementById('ecran-sombre-modale').style.display = 'none';
    document.body.style.overflow = 'auto'; // Réactive le défilement
}

// Fermeture en cliquant à l'extérieur de la fenêtre
document.getElementById('ecran-sombre-modale').addEventListener('click', function(e) {
    if (e.target === this) {
        fermerFenetreProjet();
    }
});

/* --- LE RESTE (MACHINE À ÉCRIRE, SCROLL...) EST IDENTIQUE --- */
/* (Je le remets pour que le fichier soit complet) */

const boutonMenuMobile = document.querySelector('.bouton-menu-mobile');
const listeLiensNavigation = document.querySelector('.liste-liens-navigation');

if(boutonMenuMobile) {
    boutonMenuMobile.addEventListener('click', () => {
        if(listeLiensNavigation.style.display === 'flex') {
            listeLiensNavigation.style.display = 'none';
        } else {
            listeLiensNavigation.style.display = 'flex';
            listeLiensNavigation.style.flexDirection = 'column';
            listeLiensNavigation.style.position = 'absolute';
            listeLiensNavigation.style.top = '70px';
            listeLiensNavigation.style.right = '0';
            listeLiensNavigation.style.background = '#1a237e'; 
            listeLiensNavigation.style.width = '100%';
            listeLiensNavigation.style.padding = '20px';
            listeLiensNavigation.style.zIndex = '999';
        }
    });
}

const curseurPrincipal = document.querySelector('.curseur-principal');
const curseurSecondaire = document.querySelector('.curseur-secondaire-point');

document.addEventListener('mousemove', e => {
    if(curseurPrincipal && curseurSecondaire) {
        curseurPrincipal.style.left = e.clientX + 'px';
        curseurPrincipal.style.top = e.clientY + 'px';
        curseurSecondaire.style.left = e.clientX + 'px';
        curseurSecondaire.style.top = e.clientY + 'px';
    }
});

const elementsInteractifs = document.querySelectorAll('a, button, .bouton-menu-mobile, .carte-projet-tactique');
elementsInteractifs.forEach(element => {
    element.addEventListener('mouseenter', () => {
        if(curseurPrincipal) {
            curseurPrincipal.classList.add('hovered');
            curseurSecondaire.style.opacity = '0';
        }
    });
    element.addEventListener('mouseleave', () => {
        if(curseurPrincipal) {
            curseurPrincipal.classList.remove('hovered');
            curseurSecondaire.style.opacity = '1';
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('affichage-annee').textContent = new Date().getFullYear();
    const observateurIntersection = new IntersectionObserver((entrees) => {
        entrees.forEach(entree => {
            if (entree.isIntersecting) {
                entree.target.classList.add('visible');
                observateurIntersection.unobserve(entree.target);
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.animate-on-scroll').forEach(el => observateurIntersection.observe(el));
});