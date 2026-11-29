import * as SearchUtil from "../utility-modules/search-util.js"
import {ProjectSearchPackage, PROTECTED_TERMS} from "./project-definitions.js";
import {renderCatalogue, loadUnfilteredList} from "./project-renderer.js";
import {queryProjects} from "./project-manager.js";


//================ Variables ================
//Elements 
const searchRoot = document.getElementById('search-interface');
const searchForm = loadSearchForm();
const searchInput = searchForm.querySelector('#search-input');

//Dynamic 
const searchPackage = new ProjectSearchPackage();

//================ Functions ================
//==== Element loading ====
function loadSearchForm(){
    const element = searchRoot.querySelector('[data-search-form]');
    
    element.addEventListener('submit', handleSearchInteraction);
    
    return element;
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