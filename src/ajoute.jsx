
import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ajouProd } from "./actions";

export default function Ajouter(){
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const produits=useSelector(state=>state);
    const [nom,setnom]=useState("");
    const [prix,setprix]=useState("");
    const [quantite,setquantite]=useState("");

    function produitAjouter(e){
        e.preventDefault();
        const nouveauId=produits.length>0?Math.max(...produits.map(p=>p.id))+1:1;
        const nouveauProduit={id:nouveauId,nom:nom.trim(),prix:Number(prix),quantite:Number(quantite)};
        dispatch(ajouProd(nouveauProduit));
        navigate("/");
    }

    return(
        <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
                <h5 className="mb-0">Nouveau produit</h5>
            </div>
            <form onSubmit={produitAjouter} className="card-body">
                <div className="mb-3">
                    <label className="form-label">Nom</label>
                    <input type="text" className="form-control" value={nom} onChange={e=>setnom(e.target.value)} placeholder="Nom du produit" required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Prix</label>
                    <input type="number" min="0" step="0.01" className="form-control" value={prix} onChange={e=>setprix(e.target.value)} placeholder="Prix en DH" required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Quantité</label>
                    <input type="number" min="0" className="form-control" value={quantite} onChange={e=>setquantite(e.target.value)} placeholder="Quantité" required />
                </div>
                <button type="submit" className="btn btn-primary">Ajouter</button>
                <button type="button" className="btn btn-secondary ms-2" onClick={()=>navigate("/")}>Annuler</button>
            </form>
        </div>
    );
}
