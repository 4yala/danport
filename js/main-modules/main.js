import {SITE_ROOT} from "../paths.js";
import {initHeader} from "./header-handler.js";
import {initViewportScaler} from "./viewport-scaler.js";

/*
//================ Generic elements ================
export const overlayContainer = loadOverlay();
const overlaidElems = [];

//================ Functions ================

//==== Element loaders ====
function loadOverlay(){
    const container = document.createElement('div');
    
    container.id = 'overlay-container';
    container.classList.add('overlay-root');
    
    document.body.append(container);
    
    return container;
}

//==== Public API ====

//== Overlaying ==
export function enableOverlay(elem){
    if(!(elem instanceof Element)){
        console.error("Requested item to overlay is not a valid element");
        return;
    }
    if(overlaidElems.includes(elem)){
        console.error("Requested item to overlay is already enabled");
        return;
    }
    
    if(elem instanceof  HTMLDialogElement){
        elem.addEventListener('close', disposeOverlay);
        elem.showModal();
    }
    else{
        elem.classList.add('active');
    }
    
    document.body.classList.add('overlay-active');
    overlaidElems.push(elem);
}

export function disableOverlay(elem){
    if(elem instanceof HTMLDialogElement){
        elem.close();
        return;
    }
    const index = overlaidElems.indexOf(elem);
    if(index === -1){
        console.error("Requested item to disable from overlay is not registered as enabled");
        return;
    }
    
    elem.classList.remove('active');
    overlaidElems.splice(index, 1);
    
    if(overlaidElems.length <= 0){
        document.body.classList.remove('overlay-active');
    }
}

export function disableAllOverlays(){
    if(overlaidElems.length <= 0){
        console.error("No overlay elements found enabled");
        return;
    }
    
    for (const overlay of overlaidElems){
        if(overlay instanceof HTMLDialogElement)
            overlay.close();
        else
            overlay.classList.remove('active');
        
    }
    
    overlaidElems.length = 0;
    document.body.classList.remove('overlay-active');
}

function disposeOverlay(event){
    const elem = event.currentTarget;
    const index = overlaidElems.indexOf(elem);
    
    overlaidElems.splice(index, 1);
    elem.removeEventListener('close', disposeOverlay);

    if(overlaidElems.length === 0){
        document.body.classList.remove('overlay-active');
    }
}
*/

//==== Init ====
async function initPage(){
    await initHeader();
    initViewportScaler();
}

await initPage();

