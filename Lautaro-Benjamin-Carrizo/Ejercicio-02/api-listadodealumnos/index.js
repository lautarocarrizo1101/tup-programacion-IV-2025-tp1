import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

// Arreglo interno de Alumnos
let alumnos = [];

// Funcion auxiliar para calcular promedio y estado
function InfoAlumnos(alumno){
    const promedio = (alumno.notas.reduce((a, b) => a + b, 0) / alumno.notas.length).toFixed(2);
    let estado;
    if(promedio < 6){
        estado = "Reprobado";
    }else if(promedio < 8){
        estado = "Aprobado";
    }else{
        estado = "Promocionado";
    }
    return{...alumno, promedio, estado};
}

//Crear Alumno
app.post("/alumno", (req, res) => {
    const { nombre, notas } = req.body;

    if(!nombre || !notas || notas.length !== 3){
        return res
        .status(400)
        .json({ message: "Envie el nombre y las tres notas" });
    }

    const existe = alumnos.find(a => a.nombre.toLowerCase() === nombre.toLowerCase());
    if(existe){
        return res
        .status(400)
        .json({ message: "El Alumno ya existe" });
    }
    
    alumnos.push({ nombre, notas });
    res
    .status(201)
    .json({ message: "El Alumno fue agregado correctamente" });
});

// Mostrar listado de Alumnos
app.get("/alumnos", (req, res) => {
    res.json(alumnos);
});

// Consultar un Alumno con promedio y estado
app.get("/alumno/:nombre", (req, res) => {
    const { nombre } = req.params;
    const alumno = alumnos.find(a => a.nombre.toLowerCase() === nombre.toLowerCase());

    if(!alumno){
        return res
        .status(404)
        .json({ message: "Alumno no encontrado" });
    }

    res.json(InfoAlumnos(alumno));
});

// Modificar un alumno
app.put("/alumno/:nombre", (req, res) => {
    const { nombre } = req.params;
    const { nuevoNombre, notas } = req.body;

    const alumnoIndex = alumnos.findIndex(a => a.nombre.toLowerCase() === nombre.toLowerCase());
    if(alumnoIndex === -1){
        return res
        .status(404)
        .json({ message: "Alumno no encontrado" });
    }

    if(nuevoNombre){
        const existe = alumnos.find(a => a.nombre.toLowerCase() === nuevoNombre.toLowerCase());
        if(existe && existe.nombre.toLowerCase() !== nombre.toLowerCase()){
            return res.status(400).json({ message: "Ya existe un alumno con este nombre" });
        }
        alumnos[alumnoIndex].nombre = nuevoNombre;
    }

    if(notas && notas.length === 3){
        alumnos[alumnoIndex].notas = notas;
    }

    res.json({ message: "El Alumno fue modificado correctamente" });
});

// Eliminar un Alumno
app.delete("/alumno/:nombre", (req, res) => {
    const { nombre } = req.params;
    const alumnoIndex = alumnos.findIndex(a => a.nombre.toLowerCase() === nombre.toLowerCase());

    if(alumnoIndex === -1){
        return res.status(404).json({ message: "Alumno no encontrado" });
    }

    alumnos.splice(alumnoIndex, 1);
    res.json({ message: "El Alumno fue eliminado correctamente" });
});

app.listen(port, () => {
    console.log("El servidor esta corriendo en 3000");
});