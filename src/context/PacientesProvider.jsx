import {useState, useEffect, createContext} from 'react';
import clienteAxios from '../config/axios';
import useAuth from '../hooks/useAuth';

const PacientesContext = createContext();

const PacientesProvider = ({children}) => {

  const [pacientes, setPacientes] = useState([]);
  const [paciente, setPaciente] = useState({});
  
  //Cuando inicie sesión otra persona *
  const { auth } = useAuth();

  useEffect(() =>{
    const obtenerPacientes = async () =>{
      try {
        
        const token = localStorage.getItem('token');
        if(!token) return;

        const config = {
          headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`
            }
        }

        const {data} = await clienteAxios('/pacientes', config);
        setPacientes(data);

      } catch (error) {
        console.log(error);
      }
    }

    obtenerPacientes();

    // * Carga de inmediato los pacientes de la persona que inicio sesión y no el de que inicio sesión anteriormente
  }, [auth]);

  const guardarPaciente = async (paciente) =>{

     const token = localStorage.getItem('token');
        const config = {
          headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`
            }
        }

    //Si estamos editando el paciente
    if(paciente.id){
      try {
        const {data} = await clienteAxios.put(`/pacientes/${paciente.id}`, paciente, config);

        const pacientesActualizado = pacientes.map( pacienteState => pacienteState._id === data._id ? data : pacienteState);
        setPacientes(pacientesActualizado);

      } catch (error) {
        console.log(error);
      }
    }
    else{

      //Nuevo registro
      try {

        const {data} = await clienteAxios.post('/pacientes', paciente, config);
        const{createdAt, updatedAt, __v, ...pacienteAlmacenado} = data;
        setPacientes([pacienteAlmacenado, ...pacientes]);

      } catch (error) {
        console.log(error.response.data.msg);
      }
    }
  }

  //Editar pacientes
  const setEdicion = paciente =>{
    setPaciente(paciente);
  }

  //Eliminar pacientes
  const eliminarPaciente = async id =>{
    const confirmar = confirm('¿Deseas eliminar este paciente?');
    if(confirmar){
      try {
        const token = localStorage.getItem('token');
            const config = {
              headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`
                }
            }
        const {data} = await clienteAxios.delete(`/pacientes/${id}`, config);

        const pacientesActualizado = pacientes.filter(pacientesState => pacientesState._id !== id );

        setPacientes(pacientesActualizado);
        
      } catch (error) {
        console.log(error);
      }
    }
  }


  return (
    <PacientesContext.Provider
    value = {{
      pacientes,
      guardarPaciente,
      setEdicion,
      paciente,
      eliminarPaciente
    }}>
        {children};
    </PacientesContext.Provider>
  )
}

export {
    PacientesProvider
}

export default PacientesContext;