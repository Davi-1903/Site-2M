import Header from './components/Header';
import Welcome from './components/Welcome';
import type { AppProps } from './interfaces/Props';

const App = ({ loadingEnd }: AppProps) => {
    return (
        <div className='wrapper'>
            <Header loadingEnd={loadingEnd} />
            <main>
                <Welcome loadingEnd={loadingEnd} />
            </main>
        </div>
    );
};

export default App;
