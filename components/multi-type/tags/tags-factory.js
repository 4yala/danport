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
    const tagElem = baseTagElem.content.firstElementChild.cloneNode(true);

    const tagLabel = tagElem.querySelector('span');
    tagLabel.textContent = content;
    
    tagElem.classList.add('applicable');
    const stateImg = document.createElement('img');
    tagElem.prepend(stateImg);
    
    const tagClass = new ApplicableTag(tagElem);
    tagClass.applied = value;
    
    return tagClass;
}

//================ Class structures ================
class ApplicableTag {
    #_element;
    
    //Element properties
    #stateImg;
    #contentElem;
    
    //Shortcuts
    #applyIconSrc = new URL('./images/generic/add-symbol.png',SITE_ROOT);
    #removeIconSrc = new URL('./images/generic/remove-symbol.png', SITE_ROOT);
    
    constructor(element){
        this.#_element = element;
        this.#stateImg = element.querySelector('img');
        this.#contentElem = element.querySelector('span');
    }
    
    get element(){
        return this.#_element;
    }
    
    get content(){
        return this.#contentElem.textContent;
    }
    
    get applied(){
        return this.#stateImg.src === this.#removeIconSrc.href;
    }
    
    set applied(value){
        this.#_element.classList.toggle('applied',value);
        this.#stateImg.src = value ? this.#removeIconSrc.href : this.#applyIconSrc.href;
    }
    remove(){
        this.#_element.remove();
    }
}