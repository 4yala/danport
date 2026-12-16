import * as ProjectManager from "./project-manager.js";
import * as MainUtil from "../main-modules/main.js"
import {SITE_ROOT} from "../paths.js";
import "../utility-modules/extension-functions.js"

const TagFactory = await import(new URL("./components/multi-type/tags/tags-factory.js", SITE_ROOT));


//================ Variables ================

//=== Elements ===
const catalogue = document.querySelector('[data-catalogue]');
const cardContainer = loadCardContainer();
const cardTemplate = await loadCardTemplate();
const projectInspector = await loadInspector();


//================ Functions ================
//==== Element loading ====
async function loadCardTemplate(){
    const response = await fetch (
        new URL ("./components/project-card.html", SITE_ROOT ));
    const html = await response.text();

    const template = document.createElement('template');
    template.innerHTML = html;

    return template;
}
async function loadInspector(){
    const response = await fetch(
        new URL ("./components/project-inspector.html", SITE_ROOT ));
    const html = await response.text();
    
    const template = document.createElement('template');
    template.innerHTML = html;
    
    const inspectorElem = template.content.firstElementChild;
    MainUtil.overlayContainer.append(inspectorElem);
    
    //Bind exit logic
    const inspectorPanel = inspectorElem.querySelector('#inspector-panel');
    
    inspectorElem.addCustomEventListener('tracked-click', (event) =>{
        if(!inspectorPanel.contains(event.releaseEvent.target)){
            hideInspector();
        }
    })
    
    return inspectorElem;
}

function loadCardContainer(){
    const listElem = catalogue.querySelector('.card-listing');
    
    listElem.addEventListener('click', processCardInteraction);
    
    return listElem;
}

//Init
export function initRenderer(){
    if(!catalogue || !cardContainer) {return;}
    
    loadUnfilteredList();
}

//==== Generic functions ====
function populateTags(tags = [], listContainer){
    listContainer.replaceChildren();
    
    tags.forEach(tag =>{
        const tagLabel = TagFactory.createDefaultTag(tag);
        TagFactory.toggleBorder(tagLabel, true);
        listContainer.append(tagLabel);
    })
}

//==== Catalogue functions ====
function processCardInteraction(event){
    const card = event.target.closest('[data-project-id]');
    
    if(!card)return;
    
    const project = ProjectManager.getProject(card.dataset.projectId);
    
    if(!project){
        console.error(`Project = ${card.dataset.projectId} not found in the database`);
        return;
    }
    renderInspector(project);
}

export function loadUnfilteredList(){
    let projectList = [];
    switch (catalogue.dataset.catalogue){
        case 'featured':
            projectList = ProjectManager.getFeaturedProjects();
            break;
        case 'all':
            projectList = ProjectManager.getProjects();
            break;
    }
    
    renderCatalogue(projectList)
}
export function renderCatalogue(projectList){
    if(!Array.isArray(projectList)){
        throw new Error('No project data provided');}
    
    cardContainer.replaceChildren();
    
    if(projectList.length === 0){
        cardContainer.textContent = "No results found";
        return;
    }
    
    for (const project of projectList){
        cardContainer.append(createCard(project, cardTemplate));
    }
}
function createCard(project, template){
    const cardElem = template.content.firstElementChild.cloneNode(true);
    cardElem.style.setProperty('--card-colour', `rgb(${project.colour})`);
    
    const thumbnail = cardElem.querySelector('[data-thumbnail]');
    thumbnail.src = new URL(project.thumbnail, SITE_ROOT);
    thumbnail.alt = project.title;

    const title = cardElem.querySelector('[data-title]');
    title.textContent = project.title;

    const desc = cardElem.querySelector('[data-desc]');
    desc.textContent = project.description;
    
    const tagContainer = cardElem.querySelector('[data-tags]');
    populateTags(project.tags, tagContainer);
    
    cardElem.dataset.projectId = project.id;

    return cardElem;
}

//Inspector functions

function renderInspector(project){
    if(!projectInspector){
        console.error("Inspector elem invalid");
        return;
    }
    
    populateInspector(project);
    
    MainUtil.enableOverlay(projectInspector);
    document.querySelector('body').classList.add('overlay-active');
    projectInspector.classList.add('active');
}

function populateInspector(project){
    const title = projectInspector.querySelector('[data-title]');
    title.textContent = project.title;

    const thumbnail = projectInspector.querySelector('[data-thumbnail]');
    thumbnail.src = new URL(project.thumbnail, SITE_ROOT);
    thumbnail.alt = project.title;

    const tagContainer = projectInspector.querySelector('[data-tags]');
    populateTags(project.tags, tagContainer);

    const status = projectInspector.querySelector('[data-status]');
    status.textContent = project.status;

    const date = projectInspector.querySelector('[data-date]');
    date.textContent = project.uploadDate;

    const desc = projectInspector.querySelector('[data-desc]');
    desc.textContent = project.description;

    const highlightContainer = projectInspector.querySelector('[data-highlights]');
    highlightContainer.replaceChildren();

    for (const highlight of project.highlights){
        const listElem = document.createElement('li');
        listElem.textContent = highlight;

        highlightContainer.append(listElem);
    }

    const linkContainer = projectInspector.querySelector('[data-links]');
    linkContainer.replaceChildren();

    const svgNs = "http://www.w3.org/2000/svg";
    for (const link of project.links){
        const linkElem = document.createElement('a');
        linkElem.textContent = link.label;
        linkElem.href = link.url;

        if(link.icon){
            const iconContainer = document.createElementNS(svgNs, 'svg');
            const iconElem = document.createElementNS(svgNs,'use');
            iconElem.setAttribute("href", new URL(link.icon, SITE_ROOT).href);
            
            //iconElem.src = new URL(link.icon, SITE_ROOT).href;
            //iconElem.alt = "Link icon";

            iconContainer.classList.add("inline-icon");
            iconContainer.append(iconElem);
            
            linkElem.append(iconContainer);
        }

        const listElem = document.createElement('li');
        listElem.append(linkElem);

        linkContainer.append(listElem);
    }
}
function hideInspector(){
    MainUtil.disableOverlay(projectInspector);
}