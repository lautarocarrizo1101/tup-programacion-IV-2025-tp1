import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

// Arreglo interno  de calculos
const calculos = [];

// Agregar la base y altura de un rectangulo
app.post("/rectangulo", (req, res) => {
    const { base, altura } = req.body;

    if(base <= 0 || altura <= 0){
        return res
        .status(400)
        .json({ error: "Base y Altura deben ser numeros positivos" });
    }
    if(!base || !altura){
        return res
        .status(400)
        .json({ error: "Por favor introduzca la Base y Altura" }); 
    }

    const perimetro = 2 * (base + altura);
    const superficie = base * altura;

    calculos.push({ base, altura, perimetro, superficie });

    res.json({ message: "Calculo guardado con exito", perimetro, superficie });
});

// Mostrar los resultados y si es Cuadrado o Rectangulo
app.get("/respuestas", (req, res) => {
    const resultado = calculos.map((c) => ({
        ...c,
        tipo: c.base === c.altura ? "Cuadrado" : "Rectangulo",
    }));

    res.json(resultado);
});

app.listen(port, () => {
    console.log("El servidor esta corriendo en 3000");
});