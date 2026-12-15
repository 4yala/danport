import {SITE_ROOT} from "../../../js/paths.js";

//================ Variables ================
const baseTagElem = await loadTagTemplate();

//================ Element loading ================
async function loadTagTemplate(){
    const response = await fetch(new URL('./tags.html', import.meta.url));
    const html = await response.text();
    
    const template = document.createElement('template');
    template.innerHTML = html;
    
    return template;
}

//================ Public API ================
export function createDefaultTag(label){
    const tagElem = baseTagElem.content.firstElementChild.cloneNode(true);
    
    const tagLabel = tagElem.querySelector('span');
    tagLabel.textContent = label;
    
    return tagElem;
}

export function createApplicableTag(content, value){
    const svgNs = "http://www.w3.org/2000/svg";
    const tagElem = baseTagElem.content.firstElementChild.cloneNode(true);

    const tagLabel = tagElem.querySelector('span');
    tagLabel.textContent = content;
    
    tagElem.classList.add('applicable');
    const stateImgContainer = document.createElementNS(svgNs, 'svg');
    const stateImg = document.createElementNS(svgNs, 'use');
    
    tagElem.prepend(stateImgContainer);
    stateImgContainer.append(stateImg);
    
    const tagClass = new ApplicableTag(tagElem);
    tagClass.applied = value;
    
    return tagClass;
}

export function toggleBorder(tagElem, toggle){
    if(!tagElem.classList.contains("tag")){
        console.error("Attempting to modify an element that isn't a tag");
    }
    tagElem.classList.toggle("bordered", toggle);
}
//================ Class structures ================
class ApplicableTag {
    #_element;
    
    //Element properties
    #stateImg;
    #contentElem;
    
    //Shortcuts
    #applyIconSrc = new URL('./images/svgs/symbols.svg#add',SITE_ROOT);
    #removeIconSrc = new URL('./images/svgs/symbols.svg#clear', SITE_ROOT);
    
    constructor(element){
        this.#_element = element;
        this.#stateImg = element.querySelector('use');
        this.#contentElem = element.querySelector('span');
    }
    
    get element(){
        return this.#_element;
    }
    
    get content(){
        return this.#contentElem.textContent;
    }
    
    get applied(){
        return this.#stateImg.getAttribute('href') === this.#removeIconSrc.href;
    }
    
    set applied(value){
        this.#_element.classList.toggle('applied',value);
        const stateGraphic = value ? this.#removeIconSrc : this.#applyIconSrc;
        
        this.#stateImg.setAttribute('href', stateGraphic.href);
    }
    remove(){
        this.#_element.remove();
    }
}