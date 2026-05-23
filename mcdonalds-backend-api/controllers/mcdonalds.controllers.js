import Producto from '../models/mcdonalds.model.js';

// 1. OBTENER TODOS LOS PRODUCTOS (GET)
export const obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.find();
    res.status(200).json({ success: true, datos: productos });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al obtener productos', error: error.message });
  }
};

// 2. OBTENER UN PRODUCTO POR ID (GET)
export const obtenerProductoPorId = async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);
    if (!producto) {
      return res.status(404).json({ success: false, mensaje: 'Producto no encontrado' });
    }
    res.status(200).json({ success: true, datos: producto });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al buscar el producto', error: error.message });
  }
};

// 3. CREAR UN NUEVO PRODUCTO (POST)
export const crearProducto = async (req, res) => {
  try {
    const nuevoProducto = new Producto(req.body);
    await nuevoProducto.save();
    res.status(201).json({ success: true, mensaje: 'Producto creado con éxito', datos: nuevoProducto });
  } catch (error) {
    res.status(400).json({ success: false, mensaje: 'Error al crear producto', error: error.message });
  }
};

// 4. ACTUALIZAR UN PRODUCTO (PUT)
export const actualizarProducto = async (req, res) => {
  try {
    const productoActualizado = await Producto.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    if (!productoActualizado) {
      return res.status(404).json({ success: false, mensaje: 'Producto no encontrado para actualizar' });
    }
    res.status(200).json({ success: true, mensaje: 'Producto actualizado con éxito', datos: productoActualizado });
  } catch (error) {
    res.status(400).json({ success: false, mensaje: 'Error al actualizar producto', error: error.message });
  }
};

// 5. ELIMINAR UN PRODUCTO (DELETE)
export const eliminarProducto = async (req, res) => {
  try {
    const productoEliminado = await Producto.findByIdAndDelete(req.params.id);
    if (!productoEliminado) {
      return res.status(404).json({ success: false, mensaje: 'Producto no encontrado para eliminar' });
    }
    res.status(200).json({ success: true, mensaje: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al eliminar producto', error: error.message });
  }
};