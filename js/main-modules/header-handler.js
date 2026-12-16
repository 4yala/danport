import {SITE_ROOT} from "../paths.js";
import {ScaleState,ScaleOverride, ScaleStateListener} from "../general-definitions/scale-definitions.js";
import {registerViewportStateListener} from "./viewport-scaler.js";

//================ Variables ================
//=== Elements ===
const header = await loadHeader();
const headerMenu = undefined;
const collapsibleElems = header.querySelectorAll('[data-visibility="conditional"]');

//=== Services ===
const headerState = new ScaleStateListener();

//================ Functions ================

//==== Element loaders ====
async function loadHeader(){
    const container = document.querySelector("#site-header");
    if(!container)return null;

    const response = await fetch(
        new URL ('./components/header.html', SITE_ROOT));
    const html = await response.text();

    const template = document.createElement('template');
    template.innerHTML = html;

    const headerElem = template.content.firstElementChild;
    container.replaceChildren(headerElem);

    return headerElem;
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

//==== Update functions ====
function compressHeader(toggle){
    header.classList.toggle("compact-mode",toggle);
    for (const element of collapsibleElems){
        element.classList.toggle("concealed",toggle);
    }
}