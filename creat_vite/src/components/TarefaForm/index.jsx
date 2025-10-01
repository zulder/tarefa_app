import "./styles.css"

export function TarefaForm(){
    return(
        <form>
            <h3>Cadastro de Atividade</h3>
            <label htmlFor="titulo">Títulode atividade</label>
            <input type="text"
            id="titulo"
            name="titulo"
            placeholder="EX..: EstudarjavaScprit" 
            />

            <label htmlFor="descricao">Descreva sua tarefa</label>
            <textarea name="descricao" id="descricao" placeholder="O que é preciso para realizar a tarefa">
            </textarea>

            <label htmlFor="data_prazo">Defina uma data limite</label>
            <input type="date"
            id="data_prazo"
            name="data_prazo"
             />

             <input type="submit" value="Cadastrar" />

        </form>
    )

}