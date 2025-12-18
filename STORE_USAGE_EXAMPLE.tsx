import { useStore } from '@/store'

export default function ExampleUsage() {
  const { auth, user } = useStore()

  const handleLogin = async () => {
    try {
      const response = await auth.login({
        email: 'test@example.com',
        password: 'password123'
      })
      
      console.log('Response:', response)
      console.log('Usuario actual:', user.currentUser)
      console.log('Token:', auth.accessToken)
      console.log('¿Autenticado?:', auth.isAuthenticated)
    } catch (error) {
      console.error('Error en login:', auth.authError)
    }
  }

  const handleLogout = async () => {
    await auth.logout()
  }

  const handleCheckToken = async () => {
    const isValid = await auth.checkToken()
    console.log('Token válido:', isValid)
  }

  const handleFetchUsers = async () => {
    try {
      await user.fetchUsers({
        limit: 10,
        offset: 0,
        order: 'ASC'
      })
      
      console.log('Usuarios:', user.users)
      console.log('Total:', user.totalCount)
    } catch (error) {
      console.error('Error al obtener usuarios:', user.error)
    }
  }

  const handleCreateUser = async () => {
    try {
      await user.createUser({
        nombre: 'Juan',
        apellido: 'Pérez',
        email: 'juan@example.com',
        password: 'password123',
        role: 'basic',
        gender: 'masculino'
      })
    } catch (error) {
      console.error('Error al crear usuario:', user.error)
    }
  }

  return (
    <div>
      <h1>Ejemplo de uso del Store con Zustand</h1>
      
      <div>
        <h2>Auth</h2>
        <button onClick={handleLogin}>Login</button>
        <button onClick={handleLogout}>Logout</button>
        <button onClick={handleCheckToken}>Check Token</button>
        <p>Autenticado: {auth.isAuthenticated ? 'Sí' : 'No'}</p>
        <p>Cargando: {auth.isLoading ? 'Sí' : 'No'}</p>
        <p>Error: {auth.authError}</p>
        <p>Mensaje: {auth.authMessage}</p>
      </div>

      <div>
        <h2>User</h2>
        <p>Usuario actual: {user.currentUser?.nombre} {user.currentUser?.apellido}</p>
        <p>Email: {user.currentUser?.email}</p>
        <p>Rol: {user.currentUser?.role}</p>
        <button onClick={handleFetchUsers}>Obtener Usuarios</button>
        <button onClick={handleCreateUser}>Crear Usuario</button>
        <p>Total usuarios: {user.totalCount}</p>
        <p>Usuarios cargados: {user.users.length}</p>
      </div>
    </div>
  )
}
