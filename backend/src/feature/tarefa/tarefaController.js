import { tarefaModel } from "./tarefaModel.js";

export async function cadastrarTerefa(request, response){
  const {titulo, descricao, data_prazo} =request.body

  try {
    if (!titulo) {
      const err = new Error("O campo de titulo é obrigatorio")
      err.statusCode = 400;
      throw err;
    }
    if (!descricao) {
      const err = new Error("O campo de descrição é obrigatorio")
      err.statusCode = 400;
      throw err;
    }
     if (!data_prazo) {
      const err = new Error("O campo data_prazo é obrigatorio")
      err.statusCode = 400;
      throw err;
    }

    await tarefaModel.create({titulo, descricao, data_prazo})
    response.status(201).json({
      sucess: true,
      statusCode: 201,
      message:"tarefa cadastrada!"
    })
  } catch (error) {

  }
}
