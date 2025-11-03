-- Script simple para configurar AUTO_INCREMENT en tabla ciudad
-- Ejecutar paso a paso

-- Paso 1: Eliminar constraint si existe (ignorar error si no existe)
DROP PROCEDURE IF EXISTS DropConstraintIfExists;

DELIMITER //
CREATE PROCEDURE DropConstraintIfExists()
BEGIN
    DECLARE CONTINUE HANDLER FOR SQLEXCEPTION BEGIN END;
    ALTER TABLE bancobd.sucursal DROP FOREIGN KEY sucursal_ibfk_1;
END //
DELIMITER ;

CALL DropConstraintIfExists();
DROP PROCEDURE DropConstraintIfExists;

-- Paso 2: Modificar la columna para AUTO_INCREMENT
ALTER TABLE bancobd.ciudad MODIFY COLUMN IdCiudad INT AUTO_INCREMENT;

-- Paso 3: Restaurar constraint si la tabla sucursal existe
DROP PROCEDURE IF EXISTS AddConstraintIfTableExists;

DELIMITER //
CREATE PROCEDURE AddConstraintIfTableExists()
BEGIN
    DECLARE table_count INT DEFAULT 0;
    
    SELECT COUNT(*) INTO table_count 
    FROM INFORMATION_SCHEMA.TABLES 
    WHERE TABLE_SCHEMA = 'bancobd' AND TABLE_NAME = 'sucursal';
    
    IF table_count > 0 THEN
        ALTER TABLE bancobd.sucursal 
        ADD CONSTRAINT sucursal_ibfk_1 
        FOREIGN KEY (IdCiudad) REFERENCES bancobd.ciudad(IdCiudad);
    END IF;
END //
DELIMITER ;

CALL AddConstraintIfTableExists();
DROP PROCEDURE AddConstraintIfTableExists;

-- Verificar resultado
DESCRIBE bancobd.ciudad;