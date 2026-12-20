import { useSelector,useDispatch } from "react-redux";
import { supprimerProd } from "./actions";
import { useNavigate } from "react-router-dom";

export default function Produitslist(){
    const produits = useSelector(state=>state);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const total = produits.reduce((somme,p)=>somme+(p.prix*p.quantite),0);

    return(
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3>Liste des produits</h3>
                <button className="btn btn-primary" onClick={()=>navigate("/ajouter")}>+ Ajouter produit</button>
            </div>
            <div className="table-responsive">
                <table className="table table-bordered table-hover text-center align-middle">
                    <thead className="table-primary">
                        <tr>
                            <th>ID</th>
                            <th>Nom</th>
                            <th>Prix</th>
                            <th>Quantité</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {produits.map(p=>(
                            <tr key={p.id}>
                                <td>{p.id}</td>
                                <td>{p.nom}</td>
                                <td>{Number(p.prix).toFixed(2)} DH</td>
                                <td>{p.quantite}</td>
                                <td>
                                    <button className="btn btn-warning btn-sm me-2" onClick={()=>navigate(`/modifier/${p.id}`)}>Modifier</button>
                                    <button className="btn btn-danger btn-sm" onClick={()=>dispatch(supprimerProd(p.id))}>Supprimer</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="d-flex justify-content-between mt-3">
                <span>Nombre de produits : {produits.length}</span>
                <h5>Valeur totale : {total.toFixed(2)} DH</h5>
            </div>
        </div>
    );
}