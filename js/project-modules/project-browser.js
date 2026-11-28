import {ProjectSearchPackage, PROTECTED_TERMS} from "./project-definitions.js";
import * as SearchUtil from "../utility-modules/search-util.js"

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
    
    element.addEventListener('submit', handleTextInteraction);
    
    return element;
}

//Init
export function initBrowser(){
    if(!searchRoot) return;
    
    
}

//==== Text search functions ====
function handleTextInteraction(event){
    event.preventDefault();
    
    const processedInput = processTextInput();
    
    
}

function processTextInput(){
    let processedInput = searchInput.value;
    
    //Trim white spaces
    processedInput = processedInput.trim();
    
    //Format letter characters into lowercase
    processedInput = processedInput.toLowerCase();
    
    //Process special characters
    processedInput = SearchUtil.processSpecialCharacters(processedInput, [], PROTECTED_TERMS);
    
    //Break into tokens
    const tokenCollection = SearchUtil.generateTokens(processedInput);
    
    return tokenCollection;
}