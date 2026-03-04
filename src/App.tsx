import Header from './components/Header';
import Welcome from './components/Welcome';

const App = () => {
    return (
        <div className='wrapper'>
            <Header />
            <main>
                <Welcome />
            </main>
        </div>
    );
};

export default App;
