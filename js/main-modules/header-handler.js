import {SITE_ROOT} from "../paths.js";
import "../utility-modules/extension-functions.js"
import * as OverlayManager from "./overlay-manager.js";
import {ScaleState,ScaleOverride, ScaleStateListener} from "../general-definitions/scale-definitions.js";
import {registerViewportStateListener} from "./viewport-scaler.js";

//================ Variables ================
//=== Elements ===
const {header, headerMenu} = await loadHeaderFile();
const collapsibleElems = header.querySelectorAll('[data-visibility="conditional"]');

//=== Services ===
const headerState = new ScaleStateListener();

//================ Functions ================

//==== Element loaders ====
async function loadHeaderFile(){
    const container = document.querySelector("#site-header");
    if(!container)return null;

    const response = await fetch(
        new URL ('./components/header.html', SITE_ROOT));
    const html = await response.text();

    const template = document.createElement('template');
    template.innerHTML = html;

    const headerElem = template.content.querySelector('header');
    const overlayElem = template.content.querySelector('dialog');

    container.replaceChildren(headerElem);
    OverlayManager.overlayContainer.append(overlayElem);

    //Handle overlay menu functions
    const menuPromptButton = headerElem.querySelector('[data-header-button="menu-prompter"]');
    menuPromptButton.addEventListener('click', processMenuButton);
    
    const optionsPanel = overlayElem.querySelector('#header-options-panel');
    
    overlayElem.addCustomEventListener('tracked-click', (event) =>{
        if(!optionsPanel.contains(event.releaseEvent.target)){
            OverlayManager.disableOverlay(overlayElem);
        }
    });
    
    //Finally return both elements
    return {header: headerElem, 
        headerMenu: overlayElem};
}

//==== Init functions ====
export async function initHeader(){
    await bindScalingBehaviour();
}

async function bindScalingBehaviour(){
    //Prepare listener class
    const headerOverride = new ScaleOverride({
        name: "compact-header",
        states: [ScaleState.COMPACT],
        onApply: () =>{compressHeader(true)},
        onRemove: () => {compressHeader(false)}
    })
    headerState.registerOverride(headerOverride);
    
    //Find broadcaster through priority
    let registerStateListener;
    const catalogue = document.querySelector("[data-catalogue]");
    if(catalogue){
        const { registerCatalogueStateListener } = await import("../project-modules/catalogue-scaler.js");
        registerStateListener = registerCatalogueStateListener;
    }
    else{
        registerStateListener = registerViewportStateListener;
    }
    registerStateListener(headerState);
}

//==== Interaction functions ====
function processMenuButton(event){
    OverlayManager.enableOverlay(headerMenu);
}
//==== Update functions ====
function compressHeader(toggle){
    header.classList.toggle("compact-mode",toggle);
    for (const element of collapsibleElems){
        element.classList.toggle("concealed",toggle);
    }
}