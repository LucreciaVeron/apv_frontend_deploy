import usePacientes from "../hooks/usePacientes";

const Paciente = ({paciente}) => {

    const {setEdicion, eliminarPaciente} = usePacientes();

    const{nombre, propietario, email, fecha, sintomas, _id} = paciente;

    const formatearFecha = fecha => {
        const nuevaFecha = new Date(fecha);
        return new Intl.DateTimeFormat('es-AR', {dateStyle: 'long'}).format(nuevaFecha);
    }

  return (
    <div className="mx-5 my-10 bg-white shadow-md px-5 py-10 rounded-xl">

        <p className="font-bold uppercase text-indigo-700 my-2">Nombre: {''}
            <span className="font-normal normal-case text-black">{nombre}</span>
        </p>

        <p className="font-bold uppercase text-indigo-700 my-2">Propietario: {''}
            <span className="font-normal normal-case text-black">{propietario}</span>
        </p>

        <p className="font-bold uppercase text-indigo-700 my-2">Email de Contacto: {''}
            <span className="font-normal normal-case text-black">{email}</span>
        </p>

        <p className="font-bold uppercase text-indigo-700 my-2">Fecha de Alta: {''}
            <span className="font-normal normal-case text-black">{formatearFecha(fecha)}</span>
        </p>

        <p className="font-bold uppercase text-indigo-700 my-2">Síntomas: {''}
            <span className="font-normal normal-case text-black">{sintomas}</span>
        </p>

        <div className="flex justify-between my-5">
            <button type="button" className="bg-indigo-700 py-3 px-10 text-white uppercase font-bold rounded-lg hover:cursor-pointer hover:bg-indigo-800 transition-colors"
            onClick={() =>{ setEdicion(paciente) }}>
                Editar
            </button>

            <button type="button" className="bg-red-600 py-3 px-10 text-white uppercase font-bold rounded-lg hover:cursor-pointer hover:bg-red-700 transition-colors"
            onClick={() => {eliminarPaciente(_id)}}>
                Eliminar
            </button>
        </div>

    </div>
  )
}

export default Paciente