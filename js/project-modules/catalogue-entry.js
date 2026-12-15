import {initRenderer} from "./project-renderer.js";
import {initScaler} from "./catalogue-scaler.js";
import {initBrowser} from "./project-browser.js";

initBrowser();
initRenderer();

//Scaler always last after all has subscribed to it pls pls
initScaler();
