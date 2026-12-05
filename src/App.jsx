import './App.css'
import { getRandomWord, getFarewellText } from "./utils.js"
import React from "react"
import { languages } from "./languages.js"

export default function App() {
    const [currentWord, setCurrentWord] = React.useState(() => getRandomWord())
    const [guessedLetters, setGuessedLetters] = React.useState([])

    const incorrectGuesses = guessedLetters.filter(letter => !currentWord.includes(letter)).length

    const gameLost = incorrectGuesses >= 8
    const gameWon = currentWord.split('').every(char => guessedLetters.includes(char))
    
    const language = languages[incorrectGuesses - 1]
    const showBanner = true



    function guessLetter(letter) {
        setGuessedLetters(prevGuessedLetters => [...prevGuessedLetters, letter])
        if (currentWord.includes(letter)) {
            
        } else {
            incorrectGuesses.current++
        }
    }

    const languageElements = languages.map((langObj) => {
        const styles = {
            backgroundColor: langObj.backgroundColor,
            color: langObj.color
        }

        const id = 1

        return (
            <div key={id++} style={styles} className="language-box">
                <p>{langObj.name}</p>
            </div>
        )
    })
    
    const characterElements = currentWord.split('').map((char, index) => {
        return (
            <div key={index} className="character-box">
                <p className={guessedLetters.includes(char) ? 'visible' : 'hidden'}>{char.toUpperCase()}</p>
            </div>
        )
    })

    const keyElements = [ 'a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']
                        .map((letter) => {
                            const styles = {
                                backgroundColor: guessedLetters.includes(letter) ? 
                                (currentWord.includes(letter) ? 'rgba(16, 169, 91, 1)' : 'rgba(236, 93, 73, 1)') : 
                                'rgba(252, 186, 41, 1)',
                            }

                            const id = 0

                            return (
                                <button style={styles} key={id++} onClick={() => guessLetter(letter)}>
                                    <p>{letter.toUpperCase()}</p>
                                </button>
                            )
                        })

    return (
        <main>
            <div className="title-container">
                <h1 className="title">Assembly: Endgame</h1>
                <p className="rules">Guess the word in under 8 attempts keep the programming world safe from Assembly!</p>
                {showBanner && <div className="farewell-banner">
                    <p>{getFarewellText(language)}</p>
                </div>}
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