import './App.css'
import { getRandomWord, getFarewellText } from "./utils.js"
import React from "react"
import { languages } from "./languages.js"

export default function App() {
    const [currentWord, setCurrentWord] = React.useState(() => getRandomWord())

    
    const languageElements = languages.map((langObj) => {
        const styles = {
            backgroundColor: langObj.backgroundColor,
            color: langObj.color
        }

        return (
            <div style={styles} className="language-box">
                <p>{langObj.name}</p>
            </div>
        )
    })
    
    const characterElements = currentWord.split('').map((char) => {
        return (
            <div className="character-box">
                <p>{char.toUpperCase()}</p>
            </div>
        )
    })

    const keyElements = [ 'a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']
                        .map((letter) => {
                            return (
                                <button>
                                    <p>{letter.toUpperCase()}</p>
                                </button>
                            )
                        })

    return (
        <main>
            <div className="title-container">
                <h1 className="title">Assembly: Endgame</h1>
                <p className="rules">Guess the word in under 8 attempts keep the programming world safe from Assembly!</p>
            </div>
            
            
            <div className="language-container">
                {languageElements}
            </div>
            <div className="word-container">
                {characterElements}
            </div>
            <div className="keyboard-container">
                {keyElements}
            </div>
        </main>
    )
}