# Ejercicio Práctico – API básica con Node.js, Express y PostgreSQL

Se practicó backend, creando una API REST que consulte conductores y automóviles desde una base de datos PostgreSQL. 

Se aprendió cómo conectar Node con una base de datos y crear endpoints.



## Crear el proyecto

Primero abrí la carpeta en VSCode y en la terminal ejecuté:

npm init -y

![creacion](img/00.creacion-pack.png)



## Instalar librerías

Luego instalé las dependencias necesarias:

npm install express pg cors

![librerias](img/01.librerias-del-proyecto.png)



## Estructura del proyecto

Creé la carpeta `src` y dentro `routes`, además de los archivos principales.

![estructura](img/02.estructura-vsc.png)



## Levantar el servidor

Creé `index.js` con Express y probé que funcionara.

node src/index.js

![levantar1](img/03.1.levantar-servidor.png)
![levantar2](img/03.2.levantar-servidor.png)

Si todo sale bien aparece el mensaje en consola y el navegador muestra que la API funciona.



## Crear la base de datos

Abrí pgAdmin y creé la base de datos `conductores_db`.

![db](img/04.creacion-base-de-datos.png)



## Importar el archivo SQL

Luego ejecuté el script SQL para crear las tablas y datos.

![sql](img/05.importar-archivo-sql.png)



## Configurar la conexión

En `db.js` configuré la conexión con PostgreSQL (usuario, contraseña, puerto y base de datos).

![conexion](img/06.configurar-conexiones-datos.png)



## Primer endpoint obligatorio

Endpoint para obtener todos los conductores.

`GET /conductores`

![ep1](img/07.1.primer-endpoint-obligatorio.png)
![ep2](img/07.2.primer-endpoint-obligatorio.png)



## Segundo endpoint

Conductores menores a cierta edad sin automóvil.

`GET /conductoressinauto?edad=30`

![ep3](img/08.1.segundo-endpoint.png)
![ep4](img/08.2.segundo-endpoint.png)



## Probar conductores en navegador

![get1](img/09.1.get-conductores.png)
![get2](img/09.2.get-conductores.png)



## Endpoint combinado

Autos con su conductor según patente.

`GET /auto?patente=HXJH55`

![ep5](img/10.1.endpoint.png)
![ep6](img/10.2.endpoint.png)



## Auto con su patente y conductor

![auto1](img/11.1.auto-patente-conductor.png)
![auto2](img/11.2.auto-patente-conductor.png)



## Autos que comienzan con una letra

Buscar autos cuya patente empieza con una letra:

`GET /autos?iniciopatente=H`

![letra](img/12.1.auto-patente-letra.png)



## Endpoints disponibles

### Conductores

* `GET /conductores`
* `GET /conductoressinauto?edad=30`
* `GET /solitos`

### Automóviles

* `GET /auto?patente=HXJH55`
* `GET /autos?iniciopatente=H`



## Cómo ejecutar el proyecto

1. Instalar dependencias

npm install


2. Ejecutar servidor

node src/index.js


3. Abrir en navegador:

http://localhost:3000



## Archivos 

## Archivos

- `img/`: Carpeta donde guardé todas las capturas de pantalla del desarrollo y pruebas de la API para que se vean en este README.
- `src/`: Aquí está todo el código principal del backend.

    - `index.js`: Archivo principal, levanta el servidor Express y conecta las rutas.
    - `db.js`: Configuración de la conexión a la base de datos PostgreSQL.
    - `routes/`: Contiene las rutas de la API.
        - `conductores.routes.js`: Endpoints relacionados con los conductores.
        - `automoviles.routes.js`: Endpoints relacionados con los automóviles.

- `.gitignore`: Archivo para que GitHub no suba la carpeta `node_modules` ni archivos innecesarios.
- `package.json`: Contiene la información del proyecto y las dependencias usadas (express, pg, cors).
- `package-lock.json`: Archivo que se genera automáticamente al instalar las dependencias.
- `README.md`: Documento donde explico paso a paso cómo hice el proyecto y cómo probar la API.



## Autor

Patricio Valenzuela


## Repositorio GitHub

https://github.com/PATRICIORVH/modulo-06-02
