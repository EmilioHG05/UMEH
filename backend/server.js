const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/test-conexion", async (req, res) => {
  try {
    const resultado = await pool.query("SELECT NOW()");
    res.json({
      mensaje: "¡Conexión con PostgreSQL exitosa!",
      hora_de_la_db: resultado.rows[0].now,
    });
  } catch (error) {
    console.error("¡Error al intentar conectar con la base de datos!", error);
    res
      .status(500)
      .json({ mensaje: "Error al conectar con la base de datos." });
  }
});


/*-----------Paciente---------------*/ 
//registrar paciente
app.post("/api/pacientes", async (req, res) => {
  try {
    const {
      nombre,
      apellidos,
      telefono,
      correo,
      sexo,
      fecha_nacimiento,
      codigo_postal,
      calle,
      num,
      colonia,
      ciudad,
    } = req.body;

    const query = `
      INSERT INTO paciente (
        nombre, apellidos, telefono, correo, sexo, fecha_nacimiento, 
        codigo_postal, calle, num, colonia, ciudad
      ) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) 
      RETURNING *`;

    const values = [
      nombre,
      apellidos,
      telefono,
      correo,
      sexo,
      fecha_nacimiento,
      codigo_postal,
      calle,
      num,
      colonia,
      ciudad,
    ];
    const result = await pool.query(query, values);
    res
      .status(201)
      .json({
        message: "Paciente registrado con éxito",
        paciente: result.rows[0],
      });
  } catch (err) {
    console.error("Error al registrar el paciente", err);
    res.status(500).json({ error: "Error interno al registrar el paciente" });
  }
});

//consultar paciente
app.get("/api/pacientes", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const pacientesResult = await pool.query(
      "SELECT * FROM paciente ORDER BY id_paciente ASC LIMIT $1 OFFSET $2",
      [limit, offset]
    );

    const totalResult = await pool.query("SELECT COUNT(*) FROM paciente");
    const totalPacientes = parseInt(totalResult.rows[0].count);

    res.json({
      total: totalPacientes,
      pacientes: pacientesResult.rows,
    });
  } catch (err) {
    console.error("Error al obtener los pacientes:", err);
    res.status(500).json({ error: "Error interno al obtener los pacientes" });
  }
});

//Borrar paciente
app.delete("/api/pacientes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const query = "DELETE FROM paciente WHERE id_paciente = $1";

    const result = await pool.query(query, [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Paciente no encontrado" });
    }
    res.json({ message: "Paciente eliminado con éxito" });
  } catch (err) {
    console.error("Error al eliminar el paciente:", err);
    res.status(500).json({ error: "Error interno al eliminar el paciente" });
  }
});

//actulizar datos del paciente 
app.put("/api/pacientes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const {
      nombre,
      apellidos,
      telefono,
      correo,
      codigo_postal,
      calle,
      colonia,
      ciudad,
    } = req.body;

    const query = `
                UPDATE paciente 
                SET nombre = $1, apellidos = $2, telefono = $3, correo = $4, codigo_postal = $5, calle = $6, colonia = $7, ciudad = $8
                WHERE id_paciente = $9
                RETURNING *`;

    const values = [
      nombre,
      apellidos,
      telefono,
      correo,
      codigo_postal,
      calle,
      colonia,
      ciudad,
      id,
    ];
    const result = await pool.query(query, values);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Paciente no encontrado" });
    }

    res.json({
      message: "Paciente actualizado con éxito",
      paciente: result.rows[0],
    });
  } catch (err) {
    console.error("Error al actualizar el paciente:", err);
    res.status(500).json({ error: "Error interno al actualizar el paciente" });
  }
});



/*-----------Medico---------------*/ 
//Registrar medico
app.post("/api/doctores", async (req, res) => {
  try {
    const { nombre, apellidos, cedula_prof, telefono, correo, especialidad } =
      req.body;

    const query = `
      INSERT INTO medico (
        nombre, apellidos, cedula_prof, telefono, correo, especialidad
      ) 
      VALUES ($1, $2, $3, $4, $5, $6) 
      RETURNING *`;

    const values = [
      nombre,
      apellidos,
      cedula_prof,
      telefono,
      correo,
      especialidad,
    ];

    const result = await pool.query(query, values);
    res
      .status(201)
      .json({ message: "Médico registrado con éxito", doctor: result.rows[0] });
  } catch (err) {
    console.error("Error al registrar el médico", err);
    res.status(500).json({ error: "Error interno al registrar al médico" });
  }
});

//consultar medico
app.get("/api/doctores", async (req, res) => {
  try {
    const query = "SELECT * FROM medico ORDER BY id_medico ASC";
    const result = await pool.query(query);

    res.json(result.rows);
  } catch (err) {
    console.error("Error al obtener los médicos:", err);
    res.status(500).json({ error: "Error interno al obtener los médicos" });
  }
});

//Borrar medico
app.delete("/api/doctores/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const query = "DELETE FROM medico WHERE id_medico = $1";

    const result = await pool.query(query, [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Medico no encontrado" });
    }
    res.json({ message: "Médico eliminado con éxito" });
  } catch (err) {
    console.error("Error al eliminar al médico:", err);
    res.status(500).json({ error: "Error interno al eliminar al médico" });
  }
});

// actualizar datos  del medico
app.put("/api/doctores/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, apellidos, telefono, correo, especialidad } = req.body;
    const query = `
      UPDATE medico 
      SET nombre = $1, apellidos = $2, telefono = $3, correo = $4, especialidad = $5
      WHERE id_medico = $6
      RETURNING *`;
    const values = [nombre, apellidos, telefono, correo, especialidad, id];
    const result = await pool.query(query, values);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Médico no encontrado" });
    }

    res.json({
      message: "Médico actualizado con éxito",
      medico: result.rows[0],
    });
  } catch (err) {
    console.error("Error al actualizar el médico:", err);
    res.status(500).json({ error: "Error interno al actualizar el médico" });
  }
});


/*-----------Citas---------------*/ 
//agendacion de citas
app.get("/api/agenda", async (req, res) => {
  try {
    const { fecha, especialidad } = req.query;
    if (!fecha || !especialidad) {
      return res
        .status(400)
        .json({ error: "Se requiere el parámetro de fecha y especialidad" });
    }

    const doctoresQuery = `
    SELECT id_medico, nombre, apellidos, especialidad
    FROM medico
    WHERE UPPER(especialidad) = UPPER($1)`;

    const doctoresResult = await pool.query(doctoresQuery, [especialidad]);
    const doctoresFiltrados = doctoresResult.rows;

    const citasResult = await pool.query(
      "SELECT * FROM citas WHERE fecha = $1",
      [fecha]
    );
    const citasDelDia = citasResult.rows;

    const agenda = doctoresFiltrados.map((doctor) => {
      const susCitas = citasDelDia.filter(
        (cita) => cita.id_medico === doctor.id_medico
      );
      return {
        ...doctor,
        citas: susCitas,
      };
    });

    res.json(agenda);
  } catch (err) {
    console.error("Error al obtener la agenda:", err);
    res.status(500).json({ error: "Error interno al obtener la agenda" });
  }
});

//Crear una nueva cita
app.post("/api/citas", async (req, res) => {
  try {
    // Recibe todos los datos necesarios del frontend
    const { id_paciente, id_medico, fecha, hora, consultorio } = req.body;

    const query = `
      INSERT INTO citas (id_paciente, id_medico, fecha, hora, consultorio)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *`;

    const values = [id_paciente, id_medico, fecha, hora, consultorio];

    const result = await pool.query(query, values);

    res
      .status(201)
      .json({ message: "Cita registrada con éxito", cita: result.rows[0] });
  } catch (err) {
    console.error("Error al registrar la cita:", err);
    res.status(500).json({ error: "Error interno al registrar la cita" });
  }
});


//Encontrar consultorios libres
app.get("/api/consultorios-disponibles", async (req, res) => {
  try {
    const { fecha, hora } = req.query;
    if (!fecha || !hora) {
      return res.status(400).json({ error: "Se requieren fecha y hora" });
    }

    const todosLosConsultorios = [
      "Consultorio 1",
      "Consultorio 2",
      "Consultorio 3",
      "Consultorio 4",
    ];

    const query = `
      SELECT consultorio FROM citas 
      WHERE fecha = $1 AND hora = $2 AND estado NOT IN ('Finalizada', 'Cancelada')`;

    const result = await pool.query(query, [fecha, hora]);

    // Extrae los nombres de los consultorios ocupados en un array simple.
    const consultoriosOcupados = result.rows.map((row) => row.consultorio);
    // Filtra la lista total, quedándose solo con los que NO están en la lista de ocupados.
    const consultoriosLibres = todosLosConsultorios.filter(
      (consultorio) => !consultoriosOcupados.includes(consultorio)
    );

    res.json(consultoriosLibres);
  } catch (err) {
    console.error("Error al buscar consultorios disponibles:", err);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});


//Buscar pacientes por nombre
app.get("/api/pacientes/buscar", async (req, res) => {
  try {
    const { nombre } = req.query;
    if (!nombre) {
      return res
        .status(400)
        .json({ error: "Se requiere un término de búsqueda" });
    }
    const searchTerm = `%${nombre}%`;

    const query = `
      SELECT id_paciente, nombre, apellidos FROM paciente 
      WHERE nombre ILIKE $1 OR apellidos ILIKE $1 
      LIMIT 10`; 

    const result = await pool.query(query, [searchTerm]);

    res.json(result.rows);
  } catch (err) {
    console.error("Error al buscar pacientes:", err);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

app.listen(3000, () => {
  console.log("Servidor listo en el puerto 3000.");
});
