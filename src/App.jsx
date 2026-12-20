
import { BrowserRouter,Route,Routes,Link } from "react-router-dom";
import Ajouter from "./ajoute";
import Modifier from "./modifier";
import Produitslist from "./produitslist";

function App(){
    return(
        <BrowserRouter>
            <nav className="navbar navbar-expand bg-primary mb-4">
                <div className="container">
                    <Link className="navbar-brand text-white fw-bold" to="/">Gestion Inventaire</Link>
                    <div className="navbar-nav">
                        <Link className="nav-link text-white" to="/">Accueil</Link>
                        <Link className="nav-link text-white" to="/ajouter">Nouveau produit</Link>
                    </div>
                </div>
            </nav>
            <div className="container">
                <Routes>
                    <Route path="/" element={<Produitslist />} />
                    <Route path="/ajouter" element={<Ajouter />} />
                    <Route path="/modifier/:id" element={<Modifier />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}
export default App;
