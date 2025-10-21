
import React from 'react';
import Header from './components/Header';
import Philosophy from './components/Philosophy';
import Diet from './components/Diet';
import SuperShake from './components/SuperShake';
import Workout from './components/Workout';
import Calculator from './components/Calculator';
import Recovery from './components/Recovery';
import Footer from './components/Footer';

const App: React.FC = () => {
    return (
        <>
            <Header />
            <main>
                <Philosophy />
                <Diet />
                <SuperShake />
                <Workout />
                <Calculator />
                <Recovery />
            </main>
            <Footer />
        </>
    );
};

export default App;
