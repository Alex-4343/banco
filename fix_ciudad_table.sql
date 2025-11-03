-- Script para configurar AUTO_INCREMENT en la tabla ciudad
-- Solución al error: Field 'IdCiudad' doesn't have a default value

-- Paso 1: Verificar y eliminar claves foráneas que referencian ciudad
-- Primero verificamos si la constraint existe
SELECT 
    CONSTRAINT_NAME, 
    TABLE_NAME, 
    COLUMN_NAME, 
    REFERENCED_TABLE_NAME, 
    REFERENCED_COLUMN_NAME 
FROM 
    INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
WHERE 
    REFERENCED_TABLE_SCHEMA = 'bancobd' 
    AND REFERENCED_TABLE_NAME = 'ciudad';

-- Si existe sucursal_ibfk_1, la eliminamos
SET @sql = IF((SELECT COUNT(*) FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
              WHERE CONSTRAINT_NAME = 'sucursal_ibfk_1' 
              AND TABLE_SCHEMA = 'bancobd') > 0,
              'ALTER TABLE bancobd.sucursal DROP FOREIGN KEY sucursal_ibfk_1',
              'SELECT "No existe sucursal_ibfk_1" as mensaje');

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Paso 2: Modificar la columna IdCiudad para que sea AUTO_INCREMENT
ALTER TABLE bancobd.ciudad MODIFY COLUMN IdCiudad INT AUTO_INCREMENT;

-- Paso 3: Restaurar las claves foráneas si la tabla sucursal existe
SET @sql = IF((SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLES 
              WHERE TABLE_SCHEMA = 'bancobd' 
              AND TABLE_NAME = 'sucursal') > 0,
              'ALTER TABLE bancobd.sucursal ADD CONSTRAINT sucursal_ibfk_1 FOREIGN KEY (IdCiudad) REFERENCES bancobd.ciudad(IdCiudad)',
              'SELECT "Tabla sucursal no existe" as mensaje');

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Verificar la estructura de la tabla
DESCRIBE bancobd.ciudad;

-- Verificar datos existentes
SELECT * FROM bancobd.ciudad;