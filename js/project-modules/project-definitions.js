//Data classes
export class Project{
    constructor({
        id,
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
        this.title = title;
        this.thumbnail = thumbnail;
        this.description = description;
        this.tags = tags;
        this.status = status;
        this.uploadDate = uploadDate;
        this.highlights = highlights;
        this.links = links;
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
}
//Read only objects
export const PROJECT_TAGS = Object.freeze({
    /*Project type*/
    GAME: 'Game',
    WEB: 'Web',
    APPLICATION: 'Application',
    ASSET: 'Asset',
    TOOL: 'Tool',
    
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
