//================ Character filtering ================
const PRESERVATION_CHAR = '§';
export function processSpecialCharacters(string, protectedChars = [], protectedTerms = []) {
    //Initialise variables
    let processedText = string;

    //Character rules may be dynamic introduced into the function
    //however for the time being this is a static rule
    const separatorChars = new CharacterRule({
        characters: ['/', '-', '_', '.'],
        format: ' ',
        protectedLabel: 'SEPARATORCHAR'
    });

    //Protect exceptional character structures in order of priority

    //Protect terms
    for (let i = 0; i < protectedTerms.length; i++){
        const term = protectedTerms[i];
        const escapedTerm = escapeRegExp(term);
        const termRegExp = new RegExp(escapedTerm,"gi");

        processedText = processedText.replace(
            termRegExp,
            `${PRESERVATION_CHAR}` +
            `PROTECTEDTERM${i}` +
            `${PRESERVATION_CHAR}`
        );
    }

    //Protect characters
    for (let i = 0; i< protectedChars.length; i++){
        const char = protectedChars[i];
        const escapedChar = escapeRegExp(char);
        const charRegExp = new RegExp(escapedChar, 'g');

        processedText = processedText.replace(
            charRegExp,
            `${PRESERVATION_CHAR}` +
            `PROTECTEDCHAR${i}` +
            `${PRESERVATION_CHAR}`
        );
    }

    //Protect custom rules
    processedText = separatorChars.protectCharacters(processedText);

    //Filter out characters that aren't letters or numbers, OR the special preservation
    //character
    const escapedPreserveChar = escapeRegExp(PRESERVATION_CHAR);
    const excludeRegExp = new RegExp(
        `[^a-zA-Z0-9\\s${escapedPreserveChar}]`,
        'g'
    );

    processedText = processedText.replace(excludeRegExp, "");

    //Restore protected structures, this time starting from last to first

    //Custom rules
    processedText = separatorChars.formatCharacters(processedText);

    //Protected characters
    for (let i = 0; i < protectedChars.length; i++){
        const charLabel = `${PRESERVATION_CHAR}` +
            `PROTECTEDCHAR${i}` +
            `${PRESERVATION_CHAR}`;
        const escapedCharLabel = escapeRegExp(charLabel);
        const charLabelRegExp = new RegExp(escapedCharLabel, 'g');

        processedText = processedText.replace(
            charLabelRegExp,
            () => protectedChars[i]
        );
    }

    //Protected terms
    for (let i = 0; i < protectedTerms.length; i++){
        const termLabel = `${PRESERVATION_CHAR}` +
            `PROTECTEDTERM${i}` +
            `${PRESERVATION_CHAR}`;
        const escapedTermLabel = escapeRegExp(termLabel);
        const termLabelRegExp = new RegExp(escapedTermLabel, 'g');

        processedText = processedText.replace(
            termLabelRegExp,
            () => protectedTerms[i]
        );
    }

    //Finalise
    return processedText;
}

export class CharacterRule{
    constructor({characters = [], format, protectedLabel}) {
        this.characters = characters;
        this.format = format;
        this.protectedLabel = protectedLabel;
    }

    protectCharacters(textQuery){
        let processedText = textQuery;

        for (let i = 0; i < this.characters.length; i++){
            const char = this.characters[i];
            const escapedChar = escapeRegExp(char);
            const charRegExp = new RegExp(escapedChar, 'g');

            processedText = processedText.replace(
                charRegExp,
                `${PRESERVATION_CHAR}` +
                `${this.protectedLabel}${i}` +
                `${PRESERVATION_CHAR}`
            )
        }

        return processedText;
    }

    formatCharacters(textQuery){
        let processedText = textQuery;

        for (let i = 0; i < this.characters.length; i++){
            const label = `${PRESERVATION_CHAR}` +
                `${this.protectedLabel}${i}` +
                `${PRESERVATION_CHAR}`;
            const escapedLabel = escapeRegExp(label);
            const labelRegExp =  new RegExp(escapedLabel, 'g');

            processedText = processedText.replace(
                labelRegExp,
                () => this.format
            );
        }

        return processedText;
    }
}

//================ Token generation ================
export function generateTokens(string){
    const tokens = string.split(/\s+/);
    
    return [...new Set(tokens)];
}

//================ Compatibility functions ================
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}