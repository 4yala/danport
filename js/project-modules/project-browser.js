import * as SearchUtil from "../utility-modules/search-util.js"
import {ProjectSearchPackage, PROTECTED_TERMS} from "./project-definitions.js";
import {renderCatalogue, loadUnfilteredList} from "./project-renderer.js";
import {queryProjects} from "./project-manager.js";


//================ Variables ================
//Elements 
const searchRoot = document.getElementById('search-interface');

const searchForm = loadSearchForm();
const searchInput = loadSearchInput();

const filterOptions = searchRoot?.querySelector('#filter-options');
const filterMenu = loadFilterMenu();
const filterBanner = loadFilterBanner();


//Dynamic 
const searchPackage = new ProjectSearchPackage();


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
    })
    
    return inputElem;
}

function loadFilterMenu(){
    if(!searchRoot)return;
    
    const menu = searchRoot.querySelector('[data-tag-list="applicable"]');
    
    const menuSwitch = searchRoot.querySelector('[data-switch-button="filter-menu"]');
    menuSwitch.addEventListener('click',() => {
        toggleTagMenu();
    })
    
    return menu;
}

function loadFilterBanner(){
    if(!searchRoot)return;
    
    const banner = searchRoot.querySelector('[data-tag-list="applied"]');
    
    
    return banner;
}

//Init
export function initBrowser(){
    if(!searchRoot) return;
    
    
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
function toggleTagMenu(toggle){
    if(toggle === undefined){
        toggle = !filterMenu.classList.contains('active');
    }
    
    filterMenu.classList.toggle('active', toggle);

    if(toggle) 
        document.addEventListener('pointerdown', handleOutsideTagMenuClick);
    else
        document.removeEventListener('pointerdown', handleOutsideTagMenuClick);
    
}

function handleOutsideTagMenuClick(event){
    if(!filterOptions.contains(event.target)){
        toggleTagMenu(false);
    }
}

