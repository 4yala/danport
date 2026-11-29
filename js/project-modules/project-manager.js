import {projects} from "./projects.js";

export function getProject(id){
    return projects.find(p => p.id === id) || null;
}

export function getProjects() {
    return projects;
}

export function getFeaturedProjects() {
    return projects.slice(0,4);
}

export function queryProjects(searchPackage){
    const results = [];
    
    console.log("Processing query:", searchPackage);
    
    for (const project of projects){
        console.log(`Comparing ${project.title} to query`);
        if(project.matchesSearch(searchPackage))
            results.push(project);
    }
    
    return results;
}