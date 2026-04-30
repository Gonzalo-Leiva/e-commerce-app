Requerimientos:
1- Registro de usuarios:
    el sitema debe permitir registrar usuarios con "email" y "password". No puede existir los "user:email" repetidos.
2- Login de usuarios:
    el sistema debe permitir ingresar a los usuarios a traves del uso de "email" y password.
3- logout de usuarios:
    El sistema debe permitir al usuario dejar la sesion.
4- Acceso a rutas protegidas:
    El sistema debe proteger los endpoint a traves de metodos de autenticacion, por lo tanto debe autenticar usuarios.


USER:
    id: int
    mail: str
    name: str
    rol: str 
    password: str(hashed)



REGISTRO DE USUARIOS:

POST user/register

{name,
email,
password}
     