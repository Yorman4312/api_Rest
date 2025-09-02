// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import dotenv from "dotenv";

/*
================================================================
*/

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());


// Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log(" ✅ Conexión exitosa con la BD ✅"))
.catch(err => console.error(" ❌ Error conexión a la BD ❌ ", err));

// Modelo de usuarios
const userSchema = new mongoose.Schema({
  nombre : { type:String, required:true },
  apellido : { type:String, required:true },
  email : { type:String, required:true },
  documento : { type:Number, required:true }
});

const user = mongoose.model("Usuarios", userSchema);

// ... RUTAS ...
// GET (Todos los usuarios)
app.get("/usuarios", async (req, res) => {
  const users = await user.find();
  res.json(users);
});

// GET (Usuario por ID)
app.get("/usuarios/:id", async (req, res) => {
  try {
    const userById = await user.findById(req.params.id);
    if (!userById) {
      return res.status(404).json({ mensaje: "Usuario no encontrado." });
    }
    res.json(userById);
  } catch (error) {
    res.status(500).json({ mensaje: "Error del servidor." });
  }
});

// POST (Nuevo usuario)
app.post("/usuarios", async (req, res) => {
  const newUser = new user(req.body);
  await newUser.save();
  res.json(newUser);
});

// PUT (Actualizar usuario)
app.put("/usuarios/:id", async (req, res) => {
  const updateUser = await user.findByIdAndUpdate(
    req.params.id, req.body, { new: true }
  );
  res.json(updateUser);
});

// Delete (Eliminar usuario)
app.delete("/usuarios/:id", async (req, res) => {
  await user.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Usuario eliminado." });
});

// Iniciar el servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Servidor en ejecución en el puerto: http://localhost:${PORT}`);
});