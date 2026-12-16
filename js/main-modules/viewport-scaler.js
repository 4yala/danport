import {ScaleState,
    ScaleStateListener,
    ScaleStateBroadcaster} from "../general-definitions/scale-definitions.js";

//================ Variables ================
const scaleBroadcaster = new ScaleStateBroadcaster();

const moderateThreshold = 980;
const compactThreshold = 700;

let currentScaleState = ScaleState.UNRESTRICTED;

//================ Functions ================
export function initViewportScaler(){
    window.addEventListener('resize', handleResize);
}

function handleResize(){
    const screenWidth = document.documentElement.clientWidth;
    let newState;
    
    if(screenWidth > moderateThreshold) 
        newState = ScaleState.UNRESTRICTED;
    else if(screenWidth > compactThreshold)
        newState = ScaleState.MODERATE;
    else
        newState = ScaleState.COMPACT;
    
    if(newState !== currentScaleState){
        currentScaleState = newState;
        scaleBroadcaster.broadcastScaleState(currentScaleState);
    }
}

//Public API
export const registerViewportStateListener =
    scaleBroadcaster.registerStateListener.bind(scaleBroadcaster);