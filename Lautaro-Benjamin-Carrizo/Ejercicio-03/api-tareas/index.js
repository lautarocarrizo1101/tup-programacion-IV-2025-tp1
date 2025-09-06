import express, { application } from "express";

const app = express();
const port = 3000;

app.use(express.json());

// Arreglo interno de tareas
let tareas = [];

// Agregar una tarea nueva
app.post("/tarea", (req, res) => {
    const { tarea, estado } = req.body;
    // Verificar que introduzcan los datos necesarios
    if(!tarea || !estado){
        return res
        .status(400)
        .json({ message: "Por favor introduzca el nombre de la tarea y su estado" });
    }

    // Verificar que el nombre de la tarea no se repita
    const existe = tareas.find(t => t.tarea.toLowerCase() === tarea.toLowerCase());
    if(existe){
        return res
        .status(400)
        .json({ message: "Esta tarea ya existe" });
    }

    const estadosValidos = ["completada", "incompleta"];
    if(!estadosValidos.includes(estado.toLowerCase())){
        return res
        .status(400)
        .json({ message: "El estado solo puede tener los datos 'completada' o 'incompleta'" });
    }

    const nuevaTarea =  { tarea, estado: estado.toLowerCase() };
    tareas.push(nuevaTarea);

    res.status(201).json({ message: "Tarea agregada correctamente", data: nuevaTarea });
});

app.get("/tareas", (req, res) => {
    const { estado } = req.query;

    if(estado){
        const estadosValidos = ["completada", "incompleta"];
        if(!estadosValidos.includes(estado.toLowerCase())){
            return res
            .status(400)
            .json({ message: "El filto de estado debe ser 'completada' o 'incompleta'" });
        }
        const filtradas = tareas.filter((t) => t.estado === estado.toLowerCase());
        return res.json(filtradas);
    }

    res.json(tareas);
});

app.listen(3000, () => {
    console.log("El servido esta corriendo en 3000");
});