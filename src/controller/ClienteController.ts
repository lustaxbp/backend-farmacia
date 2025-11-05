import { Cliente } from "../model/Cliente.js";
import type { Request, Response } from "express";

class ClienteDTO {
    nome!: string;
    cpf!: string;
}

class ClienteController extends Cliente {

    static async todos(req: Request, res: Response): Promise<Response> {
        try {
            const listaClientes: Array<Cliente> | null = await Cliente.listarClientes();
            return res.status(200).json(listaClientes);

        } catch (error) {
            console.error(`Erro ao consultar modelo. ${error}`);
            return res.status(500).json({ mensagem: "Não foi possivel acessar a lista de clientes." });

        }
    }

    static async novo(req: Request, res: Response): Promise<Response> {
        try {
            const dadosRecebidosCliente : ClienteDTO= req.body;
            
            const novoliente = new Cliente(
                dadosRecebidosCliente.nome,
                dadosRecebidosCliente.cpf,
            );  

            const respostaModelo = await Cliente.cadastrarCliente(novoliente);

            if (respostaModelo) {
                return res.status(201).json({ mensagem: "Cliente cadastrado com sucesso." });

            } else {
                return res.status(400).json({ mensagem: "Erro ao cadastrar cliente." });
            }

        } catch (error) {
            console.error(`Erro no modelo. ${error}`);
            return res.status(500).json({ mensagem: "Não foi possível inserir o cliente" });
        }
    }
    static async atualizar(req: Request, res: Response): Promise<Response> {                                                                                                                                                                                                                                                                                                                                                                        
        try {
            const idCliente = Number(req.params.id);
            const dadosRecebidosCliente : ClienteDTO = req.body;
            const clienteAtualizado = new Cliente(
                dadosRecebidosCliente.nome,
                dadosRecebidosCliente.cpf,
            );
            const respostaModelo = await Cliente.atualizarCliente(idCliente, clienteAtualizado);            
            if (respostaModelo) {
                return res.status(200).json({ mensagem: "Cliente atualizado com sucesso." });   
            } else {
                return res.status(400).json({ mensagem: "Erro ao atualizar cliente." });
            }   
        } catch (error) {
            console.error(`Erro no modelo. ${error}`);          
            return res.status(500).json({ mensagem: "Não foi possível atualizar o cliente" });
        }                   
    }

    static async excluir(req: Request, res: Response): Promise<Response> {
        try {
            const idCliente = Number(req.params.id);
            const respostaModelo = await Cliente.removerCliente(idCliente);
            if (respostaModelo) {
                return res.status(200).json({ mensagem: "Cliente excluído com sucesso." });
            } else {
                return res.status(400).json({ mensagem: "Erro ao excluir cliente." });
            }
        } catch (error) {
            console.error(`Erro no modelo. ${error}`);
            return res.status(500).json({ mensagem: "Não foi possível excluir o cliente" });
        }
    }
}

export default ClienteController;