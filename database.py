"""
Configuración de Base de Datos MySQL para Technology Adaptep
Este archivo maneja la conexión con MySQL y operaciones CRUD
"""

import mysql.connector
from mysql.connector import Error
from datetime import datetime
import json

class BaseDatosTienda:
    def __init__(self, host='localhost', usuario='root', contrasena='', base_datos='technology_adaptep'):
        """
        Inicializar conexión a la base de datos
        """
        self.host = host
        self.usuario = usuario
        self.contrasena = contrasena
        self.base_datos = base_datos
        self.conexion = None
    
    def conectar(self):
        """
        Establecer conexión con la base de datos
        """
        try:
            self.conexion = mysql.connector.connect(
                host=self.host,
                user=self.usuario,
                password=self.contrasena,
                database=self.base_datos
            )
            
            if self.conexion.is_connected():
                print("✓ Conexión exitosa a MySQL")
                return True
                
        except Error as e:
            print(f"✗ Error al conectar a MySQL: {e}")
            return False
    
    def desconectar(self):
        """
        Cerrar conexión con la base de datos
        """
        if self.conexion and self.conexion.is_connected():
            self.conexion.close()
            print("✓ Conexión cerrada")
    
    def crear_tablas(self):
        """
        Crear las tablas necesarias en la base de datos
        """
        cursor = self.conexion.cursor()
        
        try:
            # Tabla de usuarios
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS usuarios (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    nombre_usuario VARCHAR(50) UNIQUE NOT NULL,
                    correo VARCHAR(100) UNIQUE NOT NULL,
                    contrasena VARCHAR(255) NOT NULL,
                    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            
            # Tabla de productos
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS productos (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    nombre VARCHAR(200) NOT NULL,
                    categoria VARCHAR(50) NOT NULL,
                    precio DECIMAL(10, 2) NOT NULL,
                    descripcion TEXT,
                    icono VARCHAR(10),
                    usuario_id INT,
                    fecha_agregado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
                )
            """)
            
            # Tabla de carrito
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS carrito (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    usuario_id INT NOT NULL,
                    producto_id INT NOT NULL,
                    fecha_agregado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
                    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE,
                    UNIQUE KEY carrito_unico (usuario_id, producto_id)
                )
            """)
            
            # Tabla de comentarios
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS comentarios (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    producto_id INT NOT NULL,
                    usuario_id INT NOT NULL,
                    texto TEXT NOT NULL,
                    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE,
                    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
                )
            """)
            
            # Tabla de pedidos
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS pedidos (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    usuario_id INT NOT NULL,
                    total DECIMAL(10, 2) NOT NULL,
                    estado VARCHAR(50) DEFAULT 'pendiente',
                    fecha_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
                )
            """)
            
            # Tabla de detalles de pedido
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS detalles_pedido (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    pedido_id INT NOT NULL,
                    producto_id INT NOT NULL,
                    cantidad INT DEFAULT 1,
                    precio_unitario DECIMAL(10, 2) NOT NULL,
                    FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
                    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE
                )
            """)
            
            self.conexion.commit()
            print("✓ Tablas creadas exitosamente")
            
        except Error as e:
            print(f"✗ Error al crear tablas: {e}")
        finally:
            cursor.close()
    
    def registrar_usuario(self, nombre_usuario, correo, contrasena):
        """
        Registrar un nuevo usuario
        """
        cursor = self.conexion.cursor()
        
        try:
            consulta = """
                INSERT INTO usuarios (nombre_usuario, correo, contrasena)
                VALUES (%s, %s, %s)
            """
            cursor.execute(consulta, (nombre_usuario, correo, contrasena))
            self.conexion.commit()
            
            return {
                'exito': True,
                'mensaje': 'Usuario registrado exitosamente',
                'id_usuario': cursor.lastrowid
            }
            
        except Error as e:
            return {
                'exito': False,
                'mensaje': f'Error al registrar usuario: {e}'
            }
        finally:
            cursor.close()
    
    def autenticar_usuario(self, correo, contrasena):
        """
        Autenticar usuario
        """
        cursor = self.conexion.cursor(dictionary=True)
        
        try:
            consulta = """
                SELECT id, nombre_usuario, correo
                FROM usuarios
                WHERE correo = %s AND contrasena = %s
            """
            cursor.execute(consulta, (correo, contrasena))
            usuario = cursor.fetchone()
            
            if usuario:
                return {
                    'exito': True,
                    'mensaje': 'Autenticación exitosa',
                    'usuario': usuario
                }
            else:
                return {
                    'exito': False,
                    'mensaje': 'Credenciales incorrectas'
                }
                
        except Error as e:
            return {
                'exito': False,
                'mensaje': f'Error en autenticación: {e}'
            }
        finally:
            cursor.close()
    
    def agregar_producto(self, nombre, categoria, precio, descripcion, icono, usuario_id):
        """
        Agregar un nuevo producto
        """
        cursor = self.conexion.cursor()
        
        try:
            consulta = """
                INSERT INTO productos (nombre, categoria, precio, descripcion, icono, usuario_id)
                VALUES (%s, %s, %s, %s, %s, %s)
            """
            cursor.execute(consulta, (nombre, categoria, precio, descripcion, icono, usuario_id))
            self.conexion.commit()
            
            return {
                'exito': True,
                'mensaje': 'Producto agregado exitosamente',
                'id_producto': cursor.lastrowid
            }
            
        except Error as e:
            return {
                'exito': False,
                'mensaje': f'Error al agregar producto: {e}'
            }
        finally:
            cursor.close()
    
    def obtener_productos(self, categoria=None):
        """
        Obtener productos, opcionalmente filtrados por categoría
        """
        cursor = self.conexion.cursor(dictionary=True)
        
        try:
            if categoria:
                consulta = "SELECT * FROM productos WHERE categoria = %s ORDER BY fecha_agregado DESC"
                cursor.execute(consulta, (categoria,))
            else:
                consulta = "SELECT * FROM productos ORDER BY fecha_agregado DESC"
                cursor.execute(consulta)
            
            productos = cursor.fetchall()
            return {
                'exito': True,
                'productos': productos
            }
            
        except Error as e:
            return {
                'exito': False,
                'mensaje': f'Error al obtener productos: {e}'
            }
        finally:
            cursor.close()
    
    def obtener_producto_por_id(self, id_producto):
        """
        Obtener un producto específico por ID
        """
        cursor = self.conexion.cursor(dictionary=True)
        
        try:
            consulta = "SELECT * FROM productos WHERE id = %s"
            cursor.execute(consulta, (id_producto,))
            producto = cursor.fetchone()
            
            if producto:
                return {
                    'exito': True,
                    'producto': producto
                }
            else:
                return {
                    'exito': False,
                    'mensaje': 'Producto no encontrado'
                }
                
        except Error as e:
            return {
                'exito': False,
                'mensaje': f'Error al obtener producto: {e}'
            }
        finally:
            cursor.close()
    
    def agregar_al_carrito(self, usuario_id, producto_id):
        """
        Agregar producto al carrito del usuario
        """
        cursor = self.conexion.cursor()
        
        try:
            consulta = """
                INSERT INTO carrito (usuario_id, producto_id)
                VALUES (%s, %s)
            """
            cursor.execute(consulta, (usuario_id, producto_id))
            self.conexion.commit()
            
            return {
                'exito': True,
                'mensaje': 'Producto agregado al carrito'
            }
            
        except Error as e:
            if 'Duplicate entry' in str(e):
                return {
                    'exito': False,
                    'mensaje': 'El producto ya está en el carrito'
                }
            return {
                'exito': False,
                'mensaje': f'Error al agregar al carrito: {e}'
            }
        finally:
            cursor.close()
    
    def obtener_carrito(self, usuario_id):
        """
        Obtener el carrito de compras del usuario
        """
        cursor = self.conexion.cursor(dictionary=True)
        
        try:
            consulta = """
                SELECT p.*, c.fecha_agregado as fecha_carrito
                FROM carrito c
                INNER JOIN productos p ON c.producto_id = p.id
                WHERE c.usuario_id = %s
                ORDER BY c.fecha_agregado DESC
            """
            cursor.execute(consulta, (usuario_id,))
            productos_carrito = cursor.fetchall()
            
            return {
                'exito': True,
                'productos': productos_carrito
            }
            
        except Error as e:
            return {
                'exito': False,
                'mensaje': f'Error al obtener carrito: {e}'
            }
        finally:
            cursor.close()
    
    def eliminar_del_carrito(self, usuario_id, producto_id):
        """
        Eliminar producto del carrito
        """
        cursor = self.conexion.cursor()
        
        try:
            consulta = """
                DELETE FROM carrito
                WHERE usuario_id = %s AND producto_id = %s
            """
            cursor.execute(consulta, (usuario_id, producto_id))
            self.conexion.commit()
            
            return {
                'exito': True,
                'mensaje': 'Producto eliminado del carrito'
            }
            
        except Error as e:
            return {
                'exito': False,
                'mensaje': f'Error al eliminar del carrito: {e}'
            }
        finally:
            cursor.close()
    
    def agregar_comentario(self, producto_id, usuario_id, texto):
        """
        Agregar comentario a un producto
        """
        cursor = self.conexion.cursor()
        
        try:
            consulta = """
                INSERT INTO comentarios (producto_id, usuario_id, texto)
                VALUES (%s, %s, %s)
            """
            cursor.execute(consulta, (producto_id, usuario_id, texto))
            self.conexion.commit()
            
            return {
                'exito': True,
                'mensaje': 'Comentario agregado exitosamente'
            }
            
        except Error as e:
            return {
                'exito': False,
                'mensaje': f'Error al agregar comentario: {e}'
            }
        finally:
            cursor.close()
    
    def obtener_comentarios(self, producto_id):
        """
        Obtener comentarios de un producto
        """
        cursor = self.conexion.cursor(dictionary=True)
        
        try:
            consulta = """
                SELECT c.*, u.nombre_usuario
                FROM comentarios c
                INNER JOIN usuarios u ON c.usuario_id = u.id
                WHERE c.producto_id = %s
                ORDER BY c.fecha DESC
            """
            cursor.execute(consulta, (producto_id,))
            comentarios = cursor.fetchall()
            
            return {
                'exito': True,
                'comentarios': comentarios
            }
            
        except Error as e:
            return {
                'exito': False,
                'mensaje': f'Error al obtener comentarios: {e}'
            }
        finally:
            cursor.close()


# Ejemplo de uso
if __name__ == "__main__":
    # Crear instancia de la base de datos
    bd = BaseDatosTienda(
        host='localhost',
        usuario='root',
        contrasena='tu_contraseña',
        base_datos='technology_adaptep'
    )
    
    # Conectar a la base de datos
    if bd.conectar():
        # Crear las tablas
        bd.crear_tablas()
        
        print("\n✓ Base de datos configurada correctamente")
        print("Ahora puedes usar las funciones para:")
        print("  - Registrar usuarios")
        print("  - Agregar productos")
        print("  - Gestionar carritos")
        print("  - Agregar comentarios")
        
        # Desconectar
        bd.desconectar()
    else:
        print("\n✗ No se pudo conectar a la base de datos")
        print("Verifica que MySQL esté corriendo y las credenciales sean correctas")