class Tarea {
  constructor(id, titulo, completada = false) {
    this.id = id;
    this.titulo = titulo;
    this.completada = completada;
  }

  toggleEstado() {
    this.completada = !this.completada;
  }
}

class GestorTareas {
  constructor() {
    this.tareas = [];
  }

  //agregue el id para que coincida con la class Tarea
  agregarTarea(id, titulo) {
    const newTarea = new Tarea(id, titulo);
    this.tareas.push(newTarea);
    // this.listarTareas();
  }

  listarTareas() {
    this.tareas.forEach((tarea) => {
      console.log(tarea);
    });
  }

  buscarPorTitulo(titulo) {
    return this.tareas.find((tarea) => tarea.titulo === titulo);
  }

  listarCompletadas() {
    return this.tareas.filter((tarea) => tarea.completada === true);
  }
}

function cargarTareas() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const nuevasTareas = [
        new Tarea("1", "curso CSS"),
        new Tarea("2", "curso Javascript"),
        new Tarea("3", "curso React"),
      ];
      resolve(nuevasTareas.slice(0, 3));
    }, 2000);
  });
}

async function Resultado() {
  const gestorTareas = new GestorTareas();
  const tareas = await cargarTareas();

  tareas.forEach((tarea) => gestorTareas.agregarTarea(tarea.id, tarea.titulo));

  console.log("Tareas cargadas correctamente");
  gestorTareas.listarTareas();
  gestorTareas.listarCompletadas();

  //extra usando Map
  const titulos = gestorTareas.tareas.map((titulo) => titulo.titulo);
  console.log("Titulos:", titulos);
}
Resultado();
