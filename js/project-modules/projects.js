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
            PROJECT_TAGS.UE,
            PROJECT_TAGS.UNIVERSITY
        ],
        status: PROJECT_STATUS.COMPLETED,
        uploadDate: "30/04/2025",
        highlights:[
            "A collaborative project between 24 students for a university module.",
            "Developed through UE5 blueprints.",
            "Responsible for combat, weapon, power-up, and resource systems."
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
        description: "A hub for all of my published work, also the website you are currently visiting!\n" +
            "\nThis was a personal development project I undertook following the completion of my Master's studies." +
            "It was also my first opportunity to get acquainted with the fundamentals of web development." +
            "\nAlthough initial development is complete, I'll continue updating the website with new content, maintenance and further refinements.\n" +
            "\nThank you for visiting!",
        tags: [
            PROJECT_TAGS.WEB,
            PROJECT_TAGS.APPLICATION,
        ],
        status: PROJECT_STATUS.COMPLETED,
        uploadDate: "15/12/2026",
        highlights:[
            "A personal development project, the goal was to learn the fundamentals of web development, as well as develop proficiency in markup and style sheet languages.",
            "Developed exclusively through HTML, CSS, and JavaScript.",
            "Established a modular data-driven content management architecture, allowing new project entries to be introduced and dynamically presented throughout the website.",
            "Published and hosted through GitHub Pages."
        ],
        links:[
            new ExternalLink({
                url: "https://github.com/4yala/danport",
                label: "View the website repo",
                icon: 'images/svgs/icons.svg#github'
            })
        ]
    }),
    new Project({
        id: "grav-playground",
        colour:"196 201 242",
        title: "Gravity Playground",
        thumbnail: "./images/projects/gravity-playground-thumbnail.webp",
        description: "A playable prototype of a platformer-type character controller incorporating gravity bending mechanics.\n" +
            "Includes two playable scenes:\n" +
            "The bird cage - Explore, break, solve, and manoeuvre your way through the gigantic bird cage trapping you.\n" +
            "The test room - Observe the composition of object data and experiment the available interactions in an enclosed room.\n\n"+
            "Made as my 2nd year undergraduate project.",
        tags:[
            PROJECT_TAGS.GAME,
            PROJECT_TAGS.APPLICATION,
            PROJECT_TAGS.WEB,
            PROJECT_TAGS.UNITY,
            PROJECT_TAGS.TOOL,
            PROJECT_TAGS.UNIVERSITY
        ],
        status: PROJECT_STATUS.COMPLETED,
        uploadDate: "16/12/2024",
        highlights:[
            "A self-directed university personal development project, the goal was to develop an independent player feature that enabled unconventional interaction with the surrounding environment.",
            "The player controller incorporates a hybrid system wrapped around Unity's rigidbodies, using engine-defined gravity as well as dynamically generated force towards user-input directions.",
            "Player orientation dynamically adapts, maintaining consistent player controls while allowing traversal through any surface.",
            "Gravity system extended onto interactive objects, enabling manipulation in a similar manner to the player.",
            "Published as a browser-playable WebGL build."
        ],
        links:[
            new ExternalLink({
                url: "https://github.com/4yala/GravityPlayground",
                label: "View the project repo",
                icon: 'images/svgs/icons.svg#github'
            }),
            new ExternalLink({
                url:"https://ayeala.itch.io/gravity-playground",
                label: "Play on itch.io",
                icon: 'images/svgs/icons.svg#itchio'
            })
        ]
    })
    
]