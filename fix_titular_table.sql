-- Script para configurar AUTO_INCREMENT en la tabla titular
-- Solución al error: Field 'IdTitular' doesn't have a default value

-- Paso 1: Verificar si hay claves foráneas que referencian titular
-- (desde las tablas cuenta y prestamo)

-- Eliminar claves foráneas temporalmente
ALTER TABLE bancobd.cuenta DROP FOREIGN KEY cuenta_ibfk_2;

-- Paso 2: Modificar la columna IdTitular para que sea AUTO_INCREMENT
ALTER TABLE bancobd.titular MODIFY COLUMN IdTitular INT AUTO_INCREMENT;

-- Paso 3: Restaurar las claves foráneas
ALTER TABLE bancobd.cuenta 
ADD CONSTRAINT cuenta_ibfk_2 
FOREIGN KEY (IdTitular) REFERENCES bancobd.titular(IdTitular);

-- Paso 4: Insertar datos necesarios en tabla cantidadHabitante si no existen
INSERT IGNORE INTO bancobd.cantidadHabitante (IdCantidadHabitante, Descripcion) VALUES 
(1, '1-2 habitantes'),
(2, '3-4 habitantes'),
(3, '5 o más habitantes');

-- Paso 5: Insertar datos necesarios en tabla ciudad si no existen
INSERT IGNORE INTO bancobd.ciudad (IdCiudad, Nombre) VALUES 
(1, 'Bogotá'),
(2, 'Medellín'),
(3, 'Cali'),
(4, 'Barranquilla');

-- Verificar la estructura de la tabla
DESCRIBE bancobd.titular;

-- Verificar datos insertados
SELECT * FROM bancobd.cantidadHabitante;
SELECT * FROM bancobd.ciudad;