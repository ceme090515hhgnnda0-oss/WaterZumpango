# Modelado de datos — Plataforma Waterzumpango

## Diagrama entidad-relación (notación Mermaid)

Este bloque se puede pegar en [mermaid.live](https://mermaid.live) o verse directamente en GitHub/VS Code (con la extensión "Markdown Preview Mermaid Support") para visualizar el diagrama.

```mermaid
erDiagram
    USUARIOS ||--o{ ARTICULOS_BLOG : "publica (autor_id)"
    USUARIOS ||--o{ HUELLA_CALCULOS : "genera"

    USUARIOS {
        int id PK
        varchar nombre
        varchar email UK
        varchar password_hash
        enum rol
        datetime fecha_registro
        boolean activo
    }

    ARTICULOS_BLOG {
        int id PK
        varchar titulo
        varchar resumen
        text contenido
        varchar imagen_url
        int autor_id FK
        datetime fecha_publicacion
        boolean publicado
    }

    TESTIMONIOS {
        int id PK
        varchar nombre_autor
        varchar institucion
        varchar texto
        varchar imagen_url
        boolean destacado
        datetime fecha_creacion
    }

    SUSCRIPTORES_BOLETIN {
        int id PK
        varchar email UK
        datetime fecha_suscripcion
        boolean activo
    }

    HUELLA_CALCULOS {
        int id PK
        int usuario_id FK
        enum tipo_calculo
        json datos_entrada
        decimal litros_dia
        decimal litros_anio
        enum nivel
        datetime fecha_calculo
    }

    GLOSARIO {
        int id PK
        varchar termino UK
        text definicion
    }

    PREGUNTAS_FRECUENTES {
        int id PK
        varchar pregunta
        text respuesta
        int orden
    }
```

## Justificación de la normalización (hasta 3FN)

| Forma normal | Cómo se cumple en este esquema |
|---|---|
| **1FN** (valores atómicos, sin grupos repetidos) | Cada columna guarda un único valor atómico (ej. `email` es un solo correo, no una lista). El único campo "compuesto" es `datos_entrada` en `huella_calculos`, y se guarda deliberadamente como `JSON` tipado de MySQL (no texto libre) porque es un **registro histórico de auditoría** de lo que el usuario respondió en ese cálculo puntual, no un dato operacional que deba consultarse por partes. |
| **2FN** (sin dependencias parciales; aplica a tablas con clave compuesta) | Ninguna tabla usa clave primaria compuesta: todas usan `id` autoincremental como PK, por lo que no puede existir dependencia parcial. |
| **3FN** (sin dependencias transitivas) | Ningún atributo no clave depende de otro atributo no clave. Ejemplo: en `articulos_blog`, el nombre del autor **no** se repite en cada artículo; en vez de eso, `autor_id` referencia a `usuarios.id` (clave foránea), evitando redundancia y anomalías de actualización (si el autor cambia su nombre, se actualiza en un solo lugar). |

## Relaciones y llaves foráneas

- `articulos_blog.autor_id` → `usuarios.id` (`ON DELETE SET NULL`): si se borra la cuenta del autor, el artículo se conserva pero queda sin autor asociado, en vez de perder el contenido.
- `huella_calculos.usuario_id` → `usuarios.id` (`ON DELETE SET NULL`): permite que cualquier visitante use las calculadoras sin cuenta (campo `NULL`), y conserva el historial aunque el usuario borre su cuenta después.
- `usuarios.email` y `suscriptores_boletin.email` tienen restricción `UNIQUE`: evita cuentas o suscripciones duplicadas a nivel de base de datos (no solo a nivel de aplicación), como última barrera de integridad.

## Índices relevantes para seguridad y rendimiento

- `usuarios.email` (único): acelera la búsqueda en login y evita colisiones.
- `articulos_blog(publicado, fecha_publicacion)`: acelera el listado público ordenado que alimenta el carrusel de la home.
- `huella_calculos.usuario_id`: acelera la consulta de historial por usuario.

(Ver `schema.sql` para la sintaxis exacta de cada índice.)
