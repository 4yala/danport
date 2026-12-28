//Utility imports
import * as SearchUtil from "../utility-modules/search-util.js";

//Data classes
export class Project{
    constructor({
        id,
        colour,
        title,
        thumbnail,
        description,
        tags = [],
        status,
        uploadDate,
        highlights = [],
        links = []}) 
    {
        this.id = id;
        this.colour= colour;
        this.title = title;
        this.thumbnail = thumbnail;
        this.description = description;
        this.tags = tags;
        this.status = status;
        this.uploadDate = uploadDate;
        this.highlights = highlights;
        this.links = links;
    }
    
    matchesSearch(searchPackage){
        //match filters
        const projectFilters = [...this.tags, this.status]
        
        const filterPassed = searchPackage.tagFilters.every(filter =>
            projectFilters.includes(filter));
        
        if(!filterPassed){
            console.log(`${this.title} failed the filter match`);
            return false;
        }
        
        //match text
        //Currently the comparable text is only the title and the highlights
        const projectText = `${this.title} ${this.highlights.join(' ')}`;
        
        //Normalise the text the same way the input is done
        let processedText = projectText.toLowerCase();
        
        processedText = SearchUtil.processSpecialCharacters(
            processedText,[], PROTECTED_TERMS);
        
        const projectTokens = SearchUtil.generateTokens(processedText);
        
        
        //Finally compare under the same format
        const textMatchPassed = searchPackage.searchTokens.every(token =>
            projectTokens.includes(token));
        if(!textMatchPassed){
            console.log(`${this.title} failed the text match`);
            return false;
        }
        
        
        //Finally if no interruptions satisfy the match
        return true;
    }
}

export class ExternalLink{
    constructor({url, label, icon})
    {
        this.url = url;
        this.label = label;
        this.icon = icon;
    }
}

export class ProjectSearchPackage{
    constructor() {
        this.searchTokens = [];
        this.tagFilters = [];
    }
    
    isEmpty(){
        return (this.tagFilters.length === 0 && 
            this.searchTokens.length === 0);
    }
}
//Read only objects
export const PROJECT_TAGS = Object.freeze({
    /*Project type*/
    GAME: 'Game',
    WEB: 'Web',
    APPLICATION: 'Application',
    ASSET: 'Asset',
    TOOL: 'Tool',
    UNIVERSITY: 'University',
    
    /*Project technologies*/
    UNITY: 'Unity',
    UE: 'Unreal Engine',
    BLENDER: 'Blender',
    CSHARP: 'C#',
    CPLUSPLUS: 'C++',
})

export const PROJECT_STATUS = Object.freeze({
    COMPLETED: 'Completed',
    ONGOING: 'Ongoing',
    ONHOLD: "On hold",
    CANCELLED: 'Cancelled',
})

export const CATALOGUE_TYPE = Object.freeze({
    FEATURED: 'featured',
    ALL: 'all'
})

export const PROTECTED_TERMS = Object.freeze([
    //Ideally keep entries lowercase as text is normalised during query processing
    "c++",
    "c#",
    ".net"
])
