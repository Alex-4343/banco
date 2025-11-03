-- Solución: Modificar la tabla tipoDocumento para usar AUTO_INCREMENT
-- Paso 1: Eliminar la clave foránea temporalmente
ALTER TABLE bancobd.titular DROP FOREIGN KEY titular_ibfk_1;

-- Paso 2: Modificar la columna para que sea AUTO_INCREMENT
ALTER TABLE bancobd.tipoDocumento MODIFY COLUMN IdTipoDocumento INT AUTO_INCREMENT;

-- Paso 3: Restaurar la clave foránea
ALTER TABLE bancobd.titular 
ADD CONSTRAINT titular_ibfk_1 
FOREIGN KEY (IdTipoDocumento) REFERENCES bancobd.tipoDocumento(IdTipoDocumento);