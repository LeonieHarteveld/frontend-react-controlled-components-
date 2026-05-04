import React, {useState} from 'react';
import './App.css';

function App() {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [remarks, setRemarks] = useState('');
    const [checkNewsletter, setCheckNewsletter] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();

        console.log(name);
        console.log(age);
        console.log(remarks);
        console.log(checkNewsletter);
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <h2>Gegevens</h2>
                <label htmlFor="name-field">Naam:</label>
                <input type="text" id="name-field" name="name" value={name} onChange={(e) => setName(e.target.value)} />
                <label htmlFor="age-field">Leeftijd:</label>
                <input type="number" id="age-field" name="age" min="1" max="120" value={age} onChange={(e) => setAge(e.target.value)} />

                <h2>Jouw review</h2>
                <label htmlFor="remarks">Opmerkingen:</label>
                <textarea id="remarks" name="remarks" placeholder="Wat vond je van het recept?" value={remarks} onChange={event => setRemarks (event.target.value)}></textarea>
                <input type="checkbox" id="newsletter" name="newsletter" checked={checkNewsletter} onChange={() => setCheckNewsletter(!checkNewsletter)} />
                <label htmlFor="newsletter"> Ik schrijf me in voor de nieuwsbrief</label>

                <button type="submit">Versturen</button>

            </form>
        </div>
    );
}

export default App;
