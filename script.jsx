const { useState } = React;

function App() {

    const [nome, setNome] = useState("");
    const [maquiagens, setMaquiagens] = useState([]);
    const [editando, setEditando] = useState(null);

    function salvar() {
        if (nome.trim() === "") {
            alert("Digite o nome da maquiagem!");
            return;
        }
        if (editando === null) {
            setMaquiagens([...maquiagens, nome]);
        } else {
            const lista = [...maquiagens];
            lista[editando] = nome;

            setMaquiagens(lista);
            setEditando(null);
        }
        setNome("");
    }
    function editar(indice) {

        setNome(maquiagens[indice]);
        setEditando(indice);
    }
    function excluir(indice) {
        const lista = maquiagens.filter((_, i) => i !== indice);
        setMaquiagens(lista);
        if (editando === indice) {
            setNome("");
            setEditando(null);
        }
    }
    
    return (
        <div>
            <h1>CRUD de Maquiagens</h1>
            <input
                type="text"
                placeholder="Nome da maquiagem"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />
            <button onClick={salvar}>
                {editando === null ? "Cadastrar" : "Atualizar"}
            </button>
            <hr />
            <table border="1">
                <thead>
                    <tr>
                        <th>Maquiagem</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {maquiagens.map((item, indice) => (
                        <tr key={indice}>
                            <td>{item}</td>
                            <td>
                                <button onClick={() => editar(indice)}>
                                    Editar
                                </button>
                                <button onClick={() => excluir(indice)}>
                                    Excluir
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);