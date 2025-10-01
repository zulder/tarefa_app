import { Router } from "express";
import { cadastrarTerefa } from "./tarefaController.js";

const router = Router();

router.post("/", cadastrarTerefa)

export default router;
