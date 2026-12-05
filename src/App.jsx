import './App.css'
import { getRandomWord, getFarwellText } from "./utils.js"
import React from "react"

function App() {
    [currentWord, setCurrentWord] = React.useState(() => getRandomWord())


    const key = [ 'a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']
                .map((letter) => (
                    <button>
                        <p><{letter}</p>
                    </button>)
                )


    return (
        <main>
            <h1>Assembly: Endgame</h1>
            <p>Guess the word in under 8 attempts keep the programming world safe from Assembly!</p>
            <div className="language-container"></div>
            <div className="word-container"></div>
            <div className="keyboard-container"></div>
        </main>
    )
}