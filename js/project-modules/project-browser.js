import * as SearchUtil from "../utility-modules/search-util.js"
import {PROJECT_TAGS, PROJECT_STATUS, ProjectSearchPackage, PROTECTED_TERMS} from "./project-definitions.js";
import {renderCatalogue, loadUnfilteredList} from "./project-renderer.js";
import {queryProjects} from "./project-manager.js";
import {SITE_ROOT} from "../paths.js";
import {ScaleState, ScaleOverride, ScaleStateListener, } from "../general-definitions/scale-definitions.js";
import {registerCatalogueStateListener} from "./catalogue-scaler.js";

const TagFactory = await import(new URL('./components/multi-type/tags/tags-factory.js', SITE_ROOT));

//================ Variables ================
//Data collections
const generalFilters = [];
const exclusiveFilterCollections = [];

//Elements 
const searchRoot = document.getElementById('search-interface');

const searchForm = loadSearchForm();
const searchInput = loadSearchInput();

const filterOptions = searchRoot?.querySelector('#filter-options');
const filterMenu = loadFilterMenu();
const filterBanner = loadFilterBanner();

//Dynamic
const searchPackage = new ProjectSearchPackage();
const appliedFilters = [];

//Misc classes
const interfaceState = new ScaleStateListener();

//================ Functions ================
//==== Element loading ====
function loadSearchForm(){
    if(!searchRoot) return;
    
    const element = searchRoot.querySelector('#search-bar');
    
    element.addEventListener('submit', handleSearchInteraction);
    
    return element;
}
function loadSearchInput(){
    if(!searchForm)return;
    
    const inputElem = searchForm.querySelector('#search-input');
    const clearButton = searchForm.querySelector('[data-bar-button="clear"]');

    //Init clear button state
    clearButton.hidden = true;
    
    //Bind to react with interactions
    
    //User naturally clears
    inputElem.addEventListener('input', () =>{
        clearButton.hidden = !searchInput.value;
    })
    //Search bar clears (When the button is interacted with)
    searchForm.addEventListener('reset', () =>{
        clearButton.hidden = true;
        searchPackage.searchTokens = [];
        submitSearchPackage();
    })
    
    return inputElem;
}

function loadFilterMenu(){
    if(!searchRoot)return;
    
    const menu = searchRoot.querySelector('[data-tag-list="applicable"]');
    
    //Switch
    const menuSwitch = searchRoot.querySelector('[data-switch-button="filter-menu"]');
    menuSwitch.addEventListener('click',() => {
        toggleFilterMenu();
    })
    
    //=== Filter collection setups ===
    
    //General
    const generalContainer = menu.querySelector('[data-filters="general"]');
    for (const tag of Object.values(PROJECT_TAGS)){
        const tagClass = TagFactory.createApplicableTag(tag, false);
        
        generalFilters.push(tagClass);
        
        generalContainer.append(tagClass.element);
    }
    generalContainer.addEventListener('click', handleFilterInteraction);
    
    //== Exclusive filter population ==
    //Status 
    const statusesContainer = menu.querySelector('[data-filters="status"]');
    const statusFilters =[];
    for (const status of Object.values(PROJECT_STATUS)){
        const tagClass = TagFactory.createApplicableTag(status, false);
        
        statusFilters.push(tagClass);
        
        statusesContainer.append(tagClass.element);
    }
    statusesContainer.addEventListener('click', handleExclusiveFilterInteraction);
    
    //Apply all to the "exclusives" collection
    exclusiveFilterCollections.push(statusFilters);
    
    return menu;
}

function loadFilterBanner(){
    if(!searchRoot)return;
    
    const banner = searchRoot.querySelector('[data-tag-list="applied"]');
    
    banner.addEventListener('click', handleQuickFilterRemoval);
    
    return banner;
}

//Init
export function initBrowser(){
    if(!searchRoot) return;
    
    bindScaleBehaviour();
}

function bindScaleBehaviour(){
    const interfaceOverride = new ScaleOverride({
        name: "moderate-search-interface",
        states: [ScaleState.COMPACT, ScaleState.MODERATE],
        onApply: () => {compressInterface(true)},
        onRemove: () => {compressInterface(false)}
    });
    
    interfaceState.registerOverride(interfaceOverride);
    
    registerCatalogueStateListener(interfaceState);
}

//General element functions
function compressInterface(toggle){
    searchRoot.classList.toggle('compact-mode',toggle);
}

//Search submission
function submitSearchPackage(){
    if(searchPackage.isEmpty()){
        loadUnfilteredList();
        return;
    }
    
    const results = queryProjects(searchPackage);
    renderCatalogue(results);
}

//==== Text search functions ====
function handleSearchInteraction(event){
    event.preventDefault();
    
    //Read and process input
    const input = searchInput.value;
    const processedResult = processSearchInput(input);
    
    if(processedResult.rejected){
        renderCatalogue([]);
        return;
    }
    
    searchPackage.searchTokens = processedResult.tokenCollection;
    
    submitSearchPackage();
}
function processSearchInput(input){
    let processedInput = input;
    const results ={
        rejected: false,
        tokenCollection: []
    }
    
    //Trim white spaces
    processedInput = processedInput.trim();
    if(processedInput.length <= 0){
        return results;
    }
    
    //Format letter characters into lowercase
    processedInput = processedInput.toLowerCase();
    
    //Process special characters
    processedInput = SearchUtil.processSpecialCharacters(processedInput, [], PROTECTED_TERMS);
    processedInput = processedInput.trim();
    if(processedInput.length <= 0){
        results.rejected = true;
        return results;
    }
    
    //Break into tokens
    results.tokenCollection = SearchUtil.generateTokens(processedInput);
    return results;
}

//==== Tag filtering functions ====

// == Filter management ==
function updateFilter(filter){
    if(filter.applied){
        if(appliedFilters.some(tag => tag.content === filter.content)){
            console.error(`Attempting to apply filter twice = ${filter.content}`);
            return;
        }
        const removableFilter = TagFactory.createApplicableTag(filter.content, true);
        
        appliedFilters.push(removableFilter);
        filterBanner.append(removableFilter.element);
        
        searchPackage.tagFilters.push(filter.content);
    }
    else{
        if(!appliedFilters.some(tag => tag.content === filter.content)){
            console.error(`Attempting to remove filter twice = ${filter.content}`);
            return;
        }
        
        const removableFilter = appliedFilters.find(tag => tag.content === filter.content);
        const filterIndex = appliedFilters.indexOf(removableFilter);
        
        removableFilter.remove();
        appliedFilters.splice(filterIndex, 1);
        
        const queryIndex = searchPackage.tagFilters.indexOf(filter.content);
        searchPackage.tagFilters.splice(queryIndex, 1);
    }
    
    submitSearchPackage();
}

// == Menu ==
function toggleFilterMenu(toggle){
    if(toggle === undefined){
        toggle = !filterMenu.classList.contains('active');
    }
    
    filterMenu.classList.toggle('active', toggle);

    if(toggle) 
        document.addEventListener('pointerdown', handleOutsideFilterMenuClick);
    else
        document.removeEventListener('pointerdown', handleOutsideFilterMenuClick);
    
}
function handleOutsideFilterMenuClick(event){
    if(!filterOptions.contains(event.target)){
        toggleFilterMenu(false);
    }
}

// == Interaction callbacks ==
function handleFilterInteraction(event){
    const filter = generalFilters.find(tag =>
        tag.element.contains(event.target));
    if(!filter) return;
    
    filter.applied = !filter.applied;
    updateFilter(filter);
}
function handleExclusiveFilterInteraction(event){
    //Find the list it belongs to
    const exclusiveList = exclusiveFilterCollections.find(collection =>
        collection.some(tag => tag.element.contains(event.target)));
    if(!exclusiveList)return;
    
    //Check again and cache the element we're working with
    const filter = exclusiveList.find(tag =>
        tag.element.contains(event.target));
    
    if(!filter.applied){
        //Unset all that are already applied, for exclusivity
        const overlappingFilters = exclusiveList.filter(filter => filter.applied);
        
        for (const filter of overlappingFilters){
            filter.applied = false;
            updateFilter(filter);
        }
        
    }
    
    //Finally process interaction
    filter.applied = !filter.applied;
    updateFilter(filter);
}

function handleQuickFilterRemoval(event){
    const filter = appliedFilters.find(tag => 
        tag.element.contains(event.target));
    if(!filter)return;
    
    filter.applied = false;
    updateFilter(filter);
    
    
    //Find original tag class
    const originalFilter = generalFilters.find(tag => tag.content === filter.content)
    ?? exclusiveFilterCollections.flat().find(tag => tag.content === filter.content);
    
    if(originalFilter) originalFilter.applied = false;
    else console.warn(`Removed tag filter ${filter.content} not found in any collection`);
}