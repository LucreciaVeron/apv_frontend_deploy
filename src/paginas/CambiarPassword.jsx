import AdminNav from "../components/AdminNav";
import Alerta from "../components/Alerta";
import { useState } from "react";
import useAuth from "../hooks/useAuth";

const CambiarPassword = () => {

  const { guardarPassword } = useAuth();

  const[alerta, setAlerta] = useState({});  
  const[password, setPassword] = useState({
    pwd_actual: '',
    pwd_nuevo: ''
  });  

  const handleSubmit = async e =>{
    e.preventDefault();

    if(Object.values(password).some( campo => campo === '')){
      setAlerta({msg: 'Todos los campos son obligatorios', error: true});
      return;
    }

    if(password.pwd_nuevo.length < 8){
      setAlerta({msg: 'La contraseña nueva debe tener mínimo 8 caracteres', error: true});
      return;
    }

    const respuesta = await guardarPassword(password);

    setAlerta(respuesta);
  }

  const { msg } = alerta;

  return (
    <>
      <AdminNav />
      <h2 className="font-black text-3xl text-center mt-10">Cambiar Contraseña</h2>
      <p className="text-xl mt-5 mb-10 text-center">Modifica tu {''} <span className="text-indigo-600 font-bold">Contraseña aquí</span></p>

      <div className="flex justify-center">
        <div className="w-full md:w-1/2 bg-white shadow rounded-lg p-5">
          <form onSubmit={handleSubmit}>
            {msg && <Alerta alerta={alerta} />}
            <div className="my-3">
              <label className="uppercase font-bold text-gray-600">Contraseña Actual</label>
              <input type="password" className="border w-full p-2 mt-5 bg-gray-50 rounded-lg" name="pwd_actual" placeholder="Escribe tu contraseña actual" onChange={e => setPassword({
                              ...password, 
                              [e.target.name]: e.target.value})} />
            </div>

            <div className="my-3">
              <label className="uppercase font-bold text-gray-600">Nueva Contraseña</label>
              <input type="password" className="border w-full p-2 mt-5 bg-gray-50 rounded-lg" name="pwd_nuevo" placeholder="Escribe tu nueva contraseña"
              onChange={e => setPassword({
                              ...password, 
                              [e.target.name]: e.target.value})} />
            </div>

            <input type="submit" value="Actualizar Contraseña" className="bg-indigo-700 px-10 py-3 text-white uppercase w-full rounded-lg font-bold mt-5 hover:cursor-pointer hover:bg-indigo-800 transition-colors" />

          </form>
        </div>
      </div>
    </>
  )
}

export default CambiarPassword