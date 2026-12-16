import {CatalogueConfigs} from "./catalogue-configs.js";
import {
    ScaleOverride,
    ScaleState,
    ScaleStateBroadcaster,
    ScaleStateListener
} from "../general-definitions/scale-definitions.js";

//================ Variables ================

//Elements
const catalogue = document.querySelector('[data-catalogue]');
const cardContainer = catalogue.querySelector('.card-listing');
const catalogueStyles = getComputedStyle(catalogue);

const main = document.querySelector('main');
const mainStyles = getComputedStyle(main);

//Measurements
const scaleConfig = CatalogueConfigs[catalogue.dataset.catalogue];
const containerSurplus = 
    (parseFloat(catalogueStyles.paddingInline) * 2) +
    (parseFloat(catalogueStyles.borderInlineWidth) * 2);
const screenWidthUse = parseFloat(mainStyles.maxWidth) /100;

//Services
const scaleBroadcaster = new ScaleStateBroadcaster();
const catalogueState = new ScaleStateListener();

//Dynamic
let lastScreenWidth = 1920 * screenWidthUse;
let cardsPerRow = scaleConfig.maxCardsPerRow;

    
//================ Functions ================

//Public API
export function initCatalogueScaler() {
    //Apply initial config
    catalogue.style.setProperty(
        '--card-width',
        `${scaleConfig.cardWidth}px`
    );
    catalogue.style.setProperty(
        '--card-height',
        `${scaleConfig.cardHeight}px`
    );
    catalogue.style.setProperty(
        '--card-separation',
        `${scaleConfig.cardSeparation}px`
    );
    catalogue.style.setProperty(
        '--card-border-size',
        `${scaleConfig.cardBorderSize}px`
    );
    catalogue.style.setProperty(
        '--total-list-width',
        `${scaleConfig.calculateTotalWidth()}px`
    );
    
    //Initialise services
    const catalogueOverride = new ScaleOverride({
        name: 'Catalogue Override',
        states: [ScaleState.COMPACT],
        onApply: () => {onCompact(true)},
        onRemove: () => {onCompact(false)},
    })
    
    
    catalogueState.registerOverride(catalogueOverride);
    scaleBroadcaster.registerStateListener(catalogueState);
    window.addEventListener('resize', handleResize);
    
    //Determine state at init
    handleResize();
}

//Processes
function updateScale(newCardAmount){
    if(newCardAmount  === cardsPerRow){
        console.error(`Requested card amount is already set ${newCardAmount}`);
        return;
    }
    //Apply measurements
    const totalWidth = scaleConfig.calculateTotalWidth(newCardAmount);
    catalogue.style.setProperty(
        '--total-list-width',
        `${totalWidth}px`
    );
    
    //Update state
    if(newCardAmount === 1)
        scaleBroadcaster.broadcastScaleState(ScaleState.COMPACT);
    else if(newCardAmount === 2)
        scaleBroadcaster.broadcastScaleState(ScaleState.MODERATE);
    else if(cardsPerRow <= 2 && newCardAmount > 2)
        scaleBroadcaster.broadcastScaleState(ScaleState.UNRESTRICTED);
    cardsPerRow = newCardAmount;
}
function handleResize(){
    const availableWidth = 
        document.documentElement.clientWidth * screenWidthUse;
    let targetCardsPerRow = cardsPerRow;
    
    //Growth check
    if(availableWidth > lastScreenWidth && 
        targetCardsPerRow < scaleConfig.maxCardsPerRow){
        
        while(targetCardsPerRow < scaleConfig.maxCardsPerRow &&
            availableWidth >= scaleConfig.calculateTotalWidth(targetCardsPerRow + 1) +
            containerSurplus)
        {
            targetCardsPerRow++;
        }
    }
    
    //Shrink check
    else if(availableWidth < lastScreenWidth && 
        targetCardsPerRow > 1){
        const listWidth = cardContainer.clientWidth;
        while(targetCardsPerRow > 1 &&
            listWidth < scaleConfig.calculateTotalWidth(targetCardsPerRow))
        {
            targetCardsPerRow--;
        }
    }
    //Process change
    lastScreenWidth = availableWidth;
    if(targetCardsPerRow !== cardsPerRow)
        updateScale(targetCardsPerRow);
}


function onCompact(toggle){
    if(typeof toggle !== 'boolean'){
        console.error(`Parameter introduced = ${toggle}, is not a boolean`)
        return;
    }
    catalogue.classList.toggle('compact-mode', toggle);
}

//Public API
export const registerCatalogueStateListener =
    scaleBroadcaster.registerStateListener.bind(scaleBroadcaster);