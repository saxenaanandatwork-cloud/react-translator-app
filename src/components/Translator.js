import {useState} from 'react';
import languages from "../languages";

export default function Translator() {
    const [fromText, setFromText] = useState('');
    const [toText, setToText] = useState('');
    const [fromLanguage, setFromLanguage] = useState('en-GB');
    const [toLanguage, setToLanguage] = useState('hi-IN');
    const [loading, setLoading] = useState(false);

    const copyContent = (text) => {
        navigator.clipboard.writeText(text);
    };

    const speakText = (text, language) => {
        const synth = window.speechSynthesis;
        const speaking = new SpeechSynthesisUtterance(text);
        speaking.lang = language;
        synth.speak(speaking);
    };

    const handleExchange = () => {
        let tempText = fromText;
        setFromText(toText);
        setToText(tempText);

        let tempLanguage = fromLanguage;
        setFromLanguage(toLanguage);
        setToLanguage(tempLanguage);
    };

    const handleTranslate = () => {
        setLoading(true);
        let url = `https://api.mymemory.translated.net/get?q=${fromText}!&langpair=${fromLanguage}|${toLanguage}`;
        
        fetch(url)
        .then((res) => res.json())
        .then((data) => {
            setToText(data.responseData.translatedText);
            setLoading(false);
        });
    };

    const handleIconClick = (target, id) => {
        if(!fromText || !toText) return;

        if(target.classList.contains('fa-copy')) {
            if(id === 'from') {
                copyContent(fromText);
            }
            else {
                copyContent(toText);
            }
        }
        else {
            if(id === 'from') {
                speakText(fromText, fromLanguage);
            }
            else {
                speakText(toText, toLanguage);
            }
        }
    };

    return (
        <>
            <div className="wrapper">

                <div className="text-input">
                    <textarea className="from-text" name="from" id="from" placeholder="Enter Text" 
                        value={fromText} 
                        onChange={(event) => setFromText(event.target.value)}>
                    </textarea>
                    <textarea className="to-text" name="to" id="to" 
                        value={toText} 
                        readOnly>
                    </textarea>
                </div>

                <ul className="controls">

                    <li className="row from">
                        <div className="icons">
                            <i id="from" class="fa-solid fa-volume-high"
                                onClick={(event) => handleIconClick(event.target, 'from')}>                
                            </i>
                            <i id="from" class="fa-solid fa-copy"
                                onClick={(event) => handleIconClick(event.target, 'from')}>
                            </i>
                        </div>

                        <select value={fromLanguage} 
                            onChange={(event) => setFromLanguage(event.target.value)}>
                            {
                                Object.entries(languages).map(([code, name]) => (
                                    <option key={code} value={code}>
                                        {name}
                                    </option>
                                ))
                            }
                        </select>
                    </li>

                    <li className="exchange" onClick={handleExchange}>
                    <i class="fa-solid fa-arrow-right-arrow-left"></i>
                    </li>

                    <li className="row to">
                        <select value={toLanguage} 
                            onChange={(event) => setToLanguage(event.target.value)}>
                            {
                                Object.entries(languages).map(([code, name]) => (
                                    <option key={code} value={code}>
                                        {name}
                                    </option>
                                ))
                            }
                        </select>

                        <div className="icons">
                            <i id="to" class="fa-solid fa-copy"
                                onClick={(event) => handleIconClick(event.target, 'to')}>                                
                            </i>
                            <i id="to" class="fa-solid fa-volume-high"
                                onClick={(event) => handleIconClick(event.target, 'to')}>                                
                            </i>
                        </div>
                    </li>
                </ul>
            </div>

            <button onClick={handleTranslate} disabled={loading}>
                {loading ? 'Translating...' : 'Translate Text'}
            </button>

        </>
    );
}