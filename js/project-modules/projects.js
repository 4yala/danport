import {Project, PROJECT_TAGS, PROJECT_STATUS, ExternalLink} from "./project-definitions.js";

export const projects = [
    new Project({
        id: "crystal-chaos",
        colour:"124 24 136",
        title: "Crystal Chaos",
        thumbnail: "./images/projects/crystal-chaos-thumbnail.webp",
        description: "Play as a young adventurer, trapped within an expansive " +
            "cave system of a lost civilization in search of the Infamous Power Crystal. " +
            "Featuring 5 zones each with their own ecosystem, filled with a host of deadly enemy types. " +
            "Collect experience points to level up your characters stats and collect unique power ups to assist " +
            "you in your journey and unlock new weapons to utilize in your survival!\n" +
            "\n" +
            "Who knows what you'll find lurking in the depths...",
        tags: [
            PROJECT_TAGS.GAME,
            PROJECT_TAGS.APPLICATION,
            PROJECT_TAGS.UE
        ],
        status: PROJECT_STATUS.COMPLETED,
        uploadDate: "30/04/2025",
        highlights:[
            'One of my final projects in my undergrad at ARU',
            'A collaborative project developed by 24 students',
            'Developed weapon, power-up, and resource systems',
            'Developed through UE5 blueprints',
        ],
        links:[
            new ExternalLink({
                url: "https://clever-critter-games.itch.io/crystal-chaos",
                label: "Download at ich.io",
                icon: 'images/svgs/icons.svg#itchio'
                }
            )
        ]
    }),
    new Project({
        id: "portfolio-website",
        colour:"87 149 200",
        title: "danport",
        thumbnail: "./images/projects/website-thumbnail.webp",
        description: "A hub for all of my published work, also the website you are currently on!\n" +
            "\nThis was a personal development project I took on after concluding my postgraduate studies at " +
            "Kingston University. In this project I learned the fundamentals of web development for the first time " +
            "as well as the languages JavaScript, HTML, and CSS. \n" +
            "Although completed, I will keep updating the website with new content and possible maintenance and further polishing.\n" +
            "\nThank you for visiting!",
        tags: [
            PROJECT_TAGS.WEB,
            PROJECT_TAGS.APPLICATION,
        ],
        status: PROJECT_STATUS.COMPLETED,
        uploadDate: "15/12/2026",
        highlights:[
            'Developed through HTML, CSS and JavaScript',
            'Hosted on GitHub Pages'
        ],
        links:[
            new ExternalLink({
                url: "https://github.com/4yala/danport",
                label: "View the website repo",
                icon: 'images/svgs/icons.svg#github'
            })
        ]
    })
    
]