
import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate,useParams } from "react-router-dom";
import { modifierProd } from "./actions";

export default function Modifier(){
    const {id}=useParams();
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const produits=useSelector(state=>state);
    const produit=produits.find(p=>p.id===Number(id));

    const [nom,setnom]=useState(produit?.nom ?? "");
    const [prix,setprix]=useState(produit?.prix ?? "");
    const [quantite,setquantite]=useState(produit?.quantite ?? "");

    function produitModifier(e){
        e.preventDefault();
        dispatch(modifierProd({
            id:Number(id),
            nom:nom.trim(),
            prix:Number(prix),
            quantite:Number(quantite)
        }));
        navigate("/");
    }

    if(!produit){
        return <p className="alert alert-danger">Produit introuvable</p>;
    }

    return(
        <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
                <h5 className="mb-0">Modifier le produit</h5>
            </div>
            <form onSubmit={produitModifier} className="card-body">
                <div className="mb-3">
                    <label className="form-label">Nom</label>
                    <input type="text" className="form-control" value={nom} onChange={e=>setnom(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Prix</label>
                    <input type="number" min="0" step="0.01" className="form-control" value={prix} onChange={e=>setprix(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Quantité</label>
                    <input type="number" min="0" className="form-control" value={quantite} onChange={e=>setquantite(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-primary">Enregistrer</button>
                <button type="button" className="btn btn-secondary ms-2" onClick={()=>navigate("/")}>Annuler</button>
            </form>
        </div>
    );
}
