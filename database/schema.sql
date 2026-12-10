-- =========================================================
-- Base de datos: plataforma_waterzumpango
-- Organización de huella hídrica - esquema MySQL
--
-- Esquema normalizado hasta 3FN (ver database/modelo-entidad-relacion.md
-- para el diagrama entidad-relación y la justificación completa).
-- =========================================================

CREATE DATABASE IF NOT EXISTS plataforma_waterzumpango
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE plataforma_waterzumpango;

-- ---------------------------------------------------------
-- Tabla: usuarios
-- Cuentas de personas registradas (login / registro)
-- ---------------------------------------------------------
CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  rol ENUM('usuario', 'admin') NOT NULL DEFAULT 'usuario',
  fecha_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  activo BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Tabla: articulos_blog
-- Artículos / noticias que aparecen en el carrusel de la home
-- ---------------------------------------------------------
CREATE TABLE articulos_blog (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(200) NOT NULL,
  resumen VARCHAR(500) NOT NULL,
  contenido TEXT NOT NULL,
  imagen_url VARCHAR(255),
  autor_id INT,
  fecha_publicacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  publicado BOOLEAN NOT NULL DEFAULT TRUE,
  FOREIGN KEY (autor_id) REFERENCES usuarios(id) ON DELETE SET NULL,
  INDEX idx_articulos_publicados (publicado, fecha_publicacion)
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Tabla: testimonios
-- Historias de éxito / reseñas de personas o escuelas
-- ---------------------------------------------------------
CREATE TABLE testimonios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre_autor VARCHAR(120) NOT NULL,
  institucion VARCHAR(150),
  texto VARCHAR(600) NOT NULL,
  imagen_url VARCHAR(255),
  destacado BOOLEAN NOT NULL DEFAULT FALSE,
  fecha_creacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Tabla: suscriptores_boletin
-- Formulario de suscripción al boletín semanal
-- ---------------------------------------------------------
CREATE TABLE suscriptores_boletin (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(150) NOT NULL UNIQUE,
  fecha_suscripcion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  activo BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Tabla: huella_calculos
-- Resultados guardados de las calculadoras (personal / ampliada)
-- ---------------------------------------------------------
CREATE TABLE huella_calculos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NULL,
  tipo_calculo ENUM('personal', 'ampliada', 'evaluacion') NOT NULL,
  datos_entrada JSON NOT NULL,
  litros_dia DECIMAL(10,2) NOT NULL,
  litros_anio DECIMAL(12,2) NOT NULL,
  nivel ENUM('bajo', 'moderado', 'alto', 'muy alto') NOT NULL,
  fecha_calculo DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL,
  INDEX idx_calculos_usuario (usuario_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Tabla: glosario
-- Términos de la sección "Glosario" de huella hídrica
-- ---------------------------------------------------------
CREATE TABLE glosario (
  id INT AUTO_INCREMENT PRIMARY KEY,
  termino VARCHAR(150) NOT NULL UNIQUE,
  definicion TEXT NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Tabla: preguntas_frecuentes
-- ---------------------------------------------------------
CREATE TABLE preguntas_frecuentes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pregunta VARCHAR(255) NOT NULL,
  respuesta TEXT NOT NULL,
  orden INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Datos de ejemplo (seed) opcionales
-- ---------------------------------------------------------
INSERT INTO glosario (termino, definicion) VALUES
('Huella hídrica', 'Indicador que mide el volumen total de agua dulce usado para producir los bienes y servicios que consume una persona, empresa o país.'),
('Agua virtual', 'Volumen de agua invisible, "escondida", necesaria para producir un bien o servicio.'),
('Huella hídrica azul', 'Consumo de agua superficial y subterránea a lo largo de la cadena de producción de un bien.'),
('Huella hídrica verde', 'Volumen de agua de lluvia consumida durante el proceso de producción, principalmente en agricultura.'),
('Huella hídrica gris', 'Volumen de agua dulce requerido para asimilar la carga de contaminantes dado la calidad natural del agua y los estándares de calidad ambiental.');

INSERT INTO preguntas_frecuentes (pregunta, respuesta, orden) VALUES
('¿Qué es la huella hídrica?', 'Es la cantidad total de agua dulce usada directa e indirectamente para producir los bienes y servicios que consumimos.', 1),
('¿Cómo se calcula mi huella hídrica personal?', 'Usando nuestra calculadora personal, que considera tu consumo directo en casa y tu consumo indirecto a través de alimentos, ropa y otros productos.', 2),
('¿Por qué es importante reducir mi huella hídrica?', 'Porque el agua dulce es un recurso limitado y su uso excesivo afecta la disponibilidad para comunidades y ecosistemas.', 3),
('¿Waterzumpango es una organización sin ánimo de lucro?', 'Sí, dependemos de donantes y colaboradores para sostener nuestra misión.', 4);
